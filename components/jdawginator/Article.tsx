import {
  ArchitectureDiagram,
  ExternalBenchmarkTable,
  HeldOutResultsTable,
  PostTrainingAblationTable,
  StemAutomationDiagram,
} from "./ArticleFigures"
import "katex/dist/katex.min.css"
import ArticleContents from "./ArticleContents"
import M from "./Math"

export const ARTICLE = {
  date: "27 Nov 2026",
  readTime: "12 min read",
}

const SECTIONS = [
  { id: "action-space", label: "RL Formulation" },
  { id: "environment", label: "The RL Environment" },
  { id: "scoring", label: "Scoring the Mixes" },
  { id: "post-training", label: "SFT → DPO → GRPO" },
  { id: "ablations", label: "Ablations & Results" },
  { id: "benchmarks", label: "Benchmarks" },
  { id: "failures", label: "Failure Modes" },
  { id: "learnings", label: "Learnings" },
  { id: "conclusion", label: "Conclusion" },
]

export default function Article() {
  return (
    <main className="mx-auto max-w-6xl px-5 pb-40 pt-14 md:px-8">
      <div className="grid gap-10 md:grid-cols-[180px_1fr]">
        <aside className="space-y-6 border-t border-white/15 pt-4 text-[13px] text-white/55 md:sticky md:top-24 md:self-start">
          <div className="space-y-4">
            <div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-white/40">Published</div>
              <div className="mt-1 text-white/80">{ARTICLE.date}</div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-white/40">Reading time</div>
              <div className="mt-1 text-white/80">{ARTICLE.readTime}</div>
            </div>
          </div>

          <ArticleContents sections={SECTIONS} />
        </aside>

        <article className="jd-prose min-w-0 max-w-[700px] border-t border-white/15 pt-4">
          <p>
            In AI right now, raw model intelligence is rarely the bottleneck anymore. The remaining
            gap in almost every domain is post-training: designing the right action space, building
            a deterministic environment, and closing the loop with a verifier cheap enough to run RL
            against. I recently got into DJing, and it turned out to be the cleanest research
            testbed I could find for that thesis.
          </p>

          <p>
            Over the last two years, post-training with verifiable rewards took frontier models from
            acing math competitions to shipping production software. Every domain that actually
            unlocked followed the same recipe: stop asking the model to brute-force raw outputs,
            isolate the irreducibly perceptual or judgment-heavy decision into a compact action
            space, wrap it in a deterministic execution harness, and let on-policy RL hill-climb
            against real rollouts.
          </p>

          <p>
            Learning to DJ made that split click immediately. A club transition isn&apos;t waveform
            synthesis, and it isn&apos;t a static volume crossfade. It&apos;s mechanical execution
            (beatmatching, phrase grids, EQ crossovers, beat-exact loops) stacked underneath musical
            taste (hearing where a vocal clears, when to hold a hook, and where the drop should
            land). Hit play above and the set keeps running while you read. This project is my
            end-to-end post-training pipeline built around that exact split: an audio-native LoRA
            policy that hears raw cue audio, outputs a structured transition plan one-shot at
            temperature 0, and hands it to a deterministic harness modeled on a pair of{" "}
            <a
              href="https://www.pioneerdj.com/en/product/player/cdj-3000/black/overview/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Pioneer CDJ-3000s
            </a>
            .
          </p>

          <p>
            The rest of this post covers the post-training design from first principles: how I
            formulated DJing as an RL problem, why the action space and deterministic CDJ harness
            had to co-evolve, how I engineered a verifiable DSP and psychoacoustic reward to kill
            reward hacking, how SFT → DPO → audio-native GRPO on Tinker unlocked behaviors text-only
            models missed, where pure GRPO still mode-collapses, and how the model scores against
            Apple Music AutoMix and Spotify.
          </p>

          <h2 id="action-space">Post-Training Formulation: State, Action Space &amp; Policy Split</h2>

          <p>
            The highest-leverage decision in any RL project happens before the first gradient step:
            choosing the boundary between the learned policy and the deterministic environment.
            Asking a neural network to predict raw audio samples for a DJ transition is paying
            probabilistic error for operations (WSOLA time-stretching, sub-160 Hz kick
            phase-locking, Demucs stem crossovers, loudness matching) that deterministic DSP already
            solves with zero hallucination.
          </p>

          <p>
            Instead, I formulated each transition as a single-step contextual bandit over a
            structured, verifiable control language:
          </p>

          <ul>
            <li>
              <strong>Observation (State):</strong> An <code>AudioTrackCard</code> for Deck A and
              Deck B (or an 8-track candidate crate) containing tempo, Camelot key, timbre
              embeddings, vocal activity, and a bar-1 phrase-aligned <code>TrackSection</code>{" "}
              timeline, paired with raw 16 kHz mono WAV cue snippets injected directly into the
              prompt as <code>DmelChunk</code> audio spans.
            </li>
            <li>
              <strong>Action Space (<code>CDJProgram</code>):</strong> A compact JSON plan
              specifying track choice, transition style, phrase overlap length, Deck A/B cue beats,
              parametric 6-stem crossfade fractions, beat-exact loops (<code>loop_a_beats</code>,{" "}
              <code>loop_a_tighten</code>), stem holds (<code>hold_a_stem</code>), and beat-windowed
              exit FX (<code>hpf_sweep</code>, <code>echo_out</code>, <code>hpf_echo_out</code>).
            </li>
            <li>
              <strong>Environment &amp; Reward (<code>TransitionQAReport</code>):</strong> A
              deterministic CDJ compiler renders the JSON action into real audio on every rollout
              and returns a bounded verifiable reward <M>{"R \\in [0, 1]"}</M>.
            </li>
          </ul>

          <ArchitectureDiagram />

          <h2 id="environment">The RL Environment: Why the Harness Had to Co-Evolve</h2>

          <p>
            A policy can only get as good as the action space it controls. Every major jump in
            post-training quality came from diagnosing a ceiling in the rendered audio and upgrading
            the deterministic environment so RL had a cleaner physical abstraction to explore:
          </p>

          <ul>
            <li>
              <strong>Bar-1 novelty phrase grids:</strong> Early runs sliced tracks on naive
              64-beat multiples from beat 0, forcing the policy to cue mid-phrase on records with
              pickup bars or silent lead-ins. Computing a 16-beat bidirectional novelty filter (
              <M>{"d_{\\text{rms}} + 1.5\\, d_{\\text{low}}"}</M>) and locking to the
              highest-scoring 32-beat phase offset <M>{"p \\in [0, 31]"}</M> gave the policy real
              musical landmarks (<code>intro</code>, <code>groove</code>, <code>buildup</code>,{" "}
              <code>drop</code>, <code>breakdown</code>, <code>outro</code>).
            </li>
            <li>
              <strong>Sub-160 Hz kick phase lock (and fixing loop-roll bias):</strong> Matching BPM
              via WSOLA still leaves audible double-kick flamming from beat-tracker jitter, so the
              harness low-passes both decks at 160 Hz and cross-correlates onset envelopes over{" "}
              <M>{"\\pm 0.5"}</M> beats. When I added 16 → 8 → 4 loop tightening on Deck A,
              correlation initially locked onto the accelerated roll and pulled the whole mix
              off-beat. Fixing it required phase-locking against an un-tightened copy of the looped
              Deck A stem.
            </li>
            <li>
              <strong>4-stem Demucs + 3-band progressive drum morphing:</strong> Overlapping two
              full drum kits causes transient mud even at 0 ms drift. Splitting{" "}
              <code>htdemucs</code> drums into below-180 Hz kicks, 180 Hz–4 kHz claps/snares, and
              above-4 kHz hats lets the compiled <code>CDJProgram</code> glide hats in first, morph
              claps mid-overlap, and swap kick + bass instantaneously on the quantized downbeat via
              cosine-eased keyframes.
            </li>
          </ul>

          <StemAutomationDiagram />

          <h2 id="scoring">Scoring the Mixes: Verifiable Reward &amp; Defect Gym</h2>

          <p>
            In post-training, the scorer is the real specification. Building a reliable RL pipeline
            meant turning subjective &ldquo;does this transition sound clean?&rdquo; into a fast,
            deterministic reward <M>{"R \\in [0, 1]"}</M> computed directly on rendered audio, and
            verifying the scorer itself before trusting it to drive gradient updates.
          </p>

          <h3>Three-Part Reward Decomposition</h3>

          <p>
            Every rollout is scored across three orthogonal terms so the policy can&apos;t trade
            away audio quality for metadata fit or vice versa:
          </p>

          <ul>
            <li>
              <strong>0.50 × Verifiable DSP &amp; Psychoacoustic QA:</strong> Starts at 1.0 on the
              rendered waveform and subtracts hard defect penalties: −0.35 for beat drift above 45
              ms, −0.25 for vocal-on-vocal clash (above 0.25 at 0.5 s frames) or clipping (above
              −0.15 dBFS or 8+ clipped samples), −0.20 each for sub-250 Hz bass clash (above 1.6
              dB), LUFS jump (above 3.5 dB), sudden 0.5 s RMS step (above 4.5 dB), excessive stretch
              (above 8%), harmonic clash, or dual-drum overlap, −0.15 for onset-flux drum clash
              (above 1.38×), and −0.10 for phrase misalignment. On top of raw DSP gates, a
              psychoacoustic critic adds vectorized Sethares / Plomp-Levelt sensory roughness (60
              Hz–6 kHz), a 12 × 12 semitone cross-chroma dissonance matrix, and Bark-band masking.
            </li>
            <li>
              <strong>0.30 × MIR Compatibility:</strong> Weighted blend of Camelot harmonic distance
              (0.40), tempo stretch tolerance (0.40, full credit within 4%, decaying to 0 past 8%),
              and timbre cosine similarity (0.20).
            </li>
            <li>
              <strong>0.20 × Audio-Aware Phrase Craft:</strong> Scores valid phrase overlap lengths,
              cue bounds, bar-1 phrase landing, section handoff quality, and audio-conditioned CDJ
              moves (rewarding loops, stem holds, and exit FX when they fit the audio context rather
              than blindly rewarding them on every pair).
            </li>
          </ul>

          <h3>Calibrating the Verifier (Defect Gym) &amp; Proxy Parity</h3>

          <p>
            Before running a single RL step, I built <code>defect_gym.py</code>, a synthetic
            electronic-track generator that injects controlled defects (beat drift, vocal clash,
            sub-bass excess, clipping, LUFS jumps, phrase misalignment) to unit-test verifier
            sensitivity and threshold calibration. Separately, running full Demucs 4-stem separation
            on every online GRPO rollout is too slow, so training scores rollouts rendered through a
            fast 22.05 kHz HPSS proxy across 6 parallel workers while final evaluation renders at
            44.1 kHz stereo with <code>htdemucs</code>. Maintaining strict feature parity (
            <code>hold_a_stem</code>, <code>exit_fx</code>, loop boundaries) between the HPSS proxy
            and Demucs target was essential so reward gains transferred zero-shot to full-quality
            renders.
          </p>

          <h3>Reward Hacks &amp; Verifier Bugs Patched During Training</h3>

          <p>
            Inspecting high-reward rollouts in <code>raw_traces.jsonl</code> caught five concrete
            loopholes that I patched directly in the scorer:
          </p>

          <ul>
            <li>
              <strong>The 4-beat fade-out hack:</strong> Left unconstrained, the policy minimized
              vocal and drum clash by collapsing overlaps to 4–8 beats. Patch: hard-gated club
              blends to 24–64 beat phrase multiples, reserving 4–16 beats strictly for{" "}
              <code>quick_cut</code>.
            </li>
            <li>
              <strong>The <code>quick_cut</code> DSL-override loophole:</strong> The policy could
              label a transition <code>quick_cut</code> to trigger verifier exemptions while still
              emitting a full <code>dsl_program</code>. Patch: disabled <code>quick_cut</code>{" "}
              exemptions whenever a custom DSL program overrides the style.
            </li>
            <li>
              <strong>Midpoint-lock drift &amp; half-beat false positives:</strong> Global onset
              cross-correlation hid linear edge drift and occasionally flagged offbeat subdivisions
              as drift. Patch: switched to{" "}
              <M>{"\\max(\\text{global lag},\\, p_{75}\\text{ over }2.5\\text{ s sliding windows})"}</M>{" "}
              with half-beat lag folding.
            </li>
            <li>
              <strong>End-of-track cueing:</strong> Policies occasionally cued near the end of Deck
              A so the overlap ran into silence to dodge clash penalties. Patch: enforced{" "}
              <M>{"\\text{cue\\_out} + \\text{overlap} \\le N_{\\text{beats}} - 4"}</M> in the craft
              score.
            </li>
          </ul>

          <h2 id="post-training">Multimodal Post-Training: SFT → DPO → Audio-Native GRPO</h2>

          <p>
            Jumping straight to RL on a base model wastes rollouts on broken JSON and random track
            choices. I staged post-training into three phases on Tinker LoRA (rank 32) with strict
            split hygiene so no DJ or track ever leaked between train and eval:
          </p>

          <h3>Stage 1 &amp; 2: Data Hygiene, SFT Cold-Start &amp; DPO Taste Alignment</h3>

          <p>
            For track-selection priors and schema discipline, I mined 4,611 train / 560 val / 744
            test DJ-disjoint house transitions from MixesDB alongside 121 Archive.org house sets
            (1,532 transitions), conditioned on a structured <code>SetBrief</code> with DJ-identity
            dropout so the policy learned general mixing structure instead of memorizing specific
            DJs. Stage 1 SFT (learning rate <M>{"2 \\times 10^{-4}"}</M>, 5% linear warmup with
            cosine decay to 0.1×, batch size 32, 2 epochs) locked in strict JSON formatting and
            basic BPM/Camelot transitions. Stage 2 DPO (<M>{"\\beta = 0.1"}</M>, learning rate{" "}
            <M>{"10^{-5}"}</M>) trained on mined hard negatives with explicit preference margins{" "}
            <M>
              {
                "\\beta\\big[(\\log \\pi(y_w\\mid x) - \\log \\pi_{\\text{ref}}(y_w\\mid x)) - (\\log \\pi(y_l\\mid x) - \\log \\pi_{\\text{ref}}(y_l\\mid x))\\big]"
              }
            </M>{" "}
            to push the policy away from harmonic clashes and bad phrasing before entering online
            audio RL.
          </p>

          <h3>Stage 3: Audio-Native Multimodal GRPO on Tinker</h3>

          <p>
            For live audio RL, I curated a separate Creative Commons Stage 1 audio pool of 83
            verified electronic/house tracks from MTG-Jamendo (69 train / 14 val, 118–135 BPM, zero
            track overlap), curriculum-sampling pair tasks within 5% BPM stretch (falling back to
            8%) so early rollouts focused on learnable blends rather than impossible tempo gaps.
            Text-only track cards got surprisingly far on BPM and key math, but a blind model is
            still guessing when it chooses where a vocal clears or how hard a kick hits.
          </p>

          <p>
            In Phase 5, I moved to audio-native multimodal GRPO on{" "}
            <code>thinkingmachines/Inkling-Small</code>. For each prompt, the harness extracts
            compact 16 kHz mono WAV snippets at candidate Deck A exit and Deck B entry sections and
            attaches them as <code>DmelChunk</code> audio spans alongside full-song section
            timelines. Each GRPO step samples <M>{"G = 4"}</M> rollouts per prompt at temperature
            0.85, renders every candidate in parallel across a 6-worker thread pool at 22.05 kHz
            (fast enough for online RL; final eval renders at 44.1 kHz stereo with Demucs), scores
            the actual audio, and computes zero-mean, unit-std group-relative advantages{" "}
            <M>{"A_i = (r_i - \\mu_g) / (\\sigma_g + \\varepsilon)"}</M>, dropping zero-variance
            groups so flat batches don&apos;t inject gradient noise.
          </p>

          <p>
            One non-obvious systems detail made multimodal RL work cleanly: flattening a prompt into
            integer token IDs when building <code>importance_sampling</code> datums strips out the
            raw <code>DmelChunk</code> audio spans. Instead, I preserve{" "}
            <code>prompt_mi.chunks</code> verbatim, append{" "}
            <code>EncodedTextChunk(tokens=c_toks[:-1])</code>, and zero-mask the exact prompt span
            length (<M>{"\\sum \\text{len}(\\text{chunk}) - 1"}</M>) in both the logprob and
            advantage vectors so policy gradients update only the audio-conditioned completion
            tokens. Every rollout (prompt, audio clip metadata, raw completion, parsed plan, reward
            breakdown, QA flags, and advantage) is logged to <code>raw_traces.jsonl</code> for
            post-mortem inspection.
          </p>

          <h2 id="ablations">Training Dynamics &amp; Text-Only vs. Audio-Native Ablations</h2>

          <p>
            Running controlled ablations between text-only GRPO (<code>Inkling-2-Mini</code> with
            structural sections) and audio-native GRPO (<code>Inkling-Small</code> +{" "}
            <code>DmelChunk</code>) answered the core research question: does letting the policy
            actually hear raw audio change its decisions?
          </p>

          <PostTrainingAblationTable />

          <p>
            The clearest qualitative proof came on unseen validation pair{" "}
            <code>1003417 → 1003517</code>. Both <code>SFT-v2</code> and text-only GRPO (Step A)
            selected the vocal <code>groove</code> cue at beat <code>b160</code> because it looked
            fine on paper. Audio-native GRPO (Step B) heard the vocal density in the cue clip and
            shifted to a mid-song instrumental <code>buildup</code> cue at <code>b448</code>{" "}
            (195.5 s), scoring 0.978 total reward with 0.0 ms beat drift and zero vocal clash.
          </p>

          <p>
            When I opened up the full composable CDJ DSL in <code>base-dj-v4</code> (16 audio-native
            GRPO steps), JSON validity held at 100%, mean reward climbed from 0.665 to 0.779, and
            DSP QA jumped from 0.547 to 0.775. Without hard-coding a single rule for loops or FX,
            the policy autonomously learned to emit bar-1 phrase cues (<code>b33</code>,{" "}
            <code>b481</code>), engage 8-beat Deck A loops with <code>loop_a_tighten=true</code>,
            hold <code>loop_all</code> until Deck B&apos;s downbeat, and exit through{" "}
            <code>hpf_echo_out</code>. That policy generalized zero-shot from CC Jamendo training
            audio to unseen commercial club masters:
          </p>

          <HeldOutResultsTable />

          <h2 id="benchmarks">Benchmarks: AI DJ vs. Apple Music AutoMix vs. Spotify</h2>

          <p>
            Training reward proves a policy fits its verifier; it doesn&apos;t prove it beats
            production auto-mixers. To benchmark my model objectively, I score it alongside Apple
            Music AutoMix and Spotify through the exact same single-mix DSP and psychoacoustic
            evaluator on final stereo output, with no internal-stem privilege for my own renderer.
          </p>

          <ExternalBenchmarkTable />

          <h2 id="failures">Post-Training Failure Modes (and What I&apos;m Fixing for v5)</h2>

          <p>
            The most instructive parts of any RL run are the failure modes the verifier didn&apos;t
            prevent. Three concrete issues stand out in <code>base-dj-v4</code>:
          </p>

          <ol>
            <li>
              <strong>GRPO mode collapse (reward exploitation vs. entropy):</strong> Optimizing a
              single scalar reward without a diversity prior caused <code>base-dj-v4</code> to
              converge on a single high-reward attractor: <code>loop_a_beats=8</code> +{" "}
              <code>hpf_echo_out</code> on nearly every pair. It scores well on the verifier, but a
              real DJ varies their palette across drop swaps, 64-beat hypnotic blends, acapella
              bridges, and filter sweeps. For v5, I&apos;m adding a balanced multi-technique DSL SFT
              warm-start prior to audio-conditional GRPO and widening the <code>DmelChunk</code>{" "}
              listening window from 3 s to 8 s (a full 4-bar phrase) so the policy has enough
              temporal context to condition style on the actual phrasing.
            </li>
            <li>
              <strong>Reward misspecification on large BPM gaps:</strong> On the 128 → 142 BPM
              stress test (<em>My Place → I Need You</em>), the beat-drift weight was strong enough
              that pure RL hit 0.0 ms drift by stretching Track B down by −10%, which is technically
              beat-locked but musically sluggish. Past ±6% tempo delta, the verifier should reward
              tempo-jump primitives (<code>vinyl_brake</code>, <code>echo_out</code> cold drop)
              instead of continuous beatmatching.
            </li>
            <li>
              <strong>Supervised data bottleneck on live club sets:</strong> My first attempt to
              collect human DJ demonstrations by linearly inverting recorded tech-house sets against
              studio masters broke on modern sets, where half the tracklist consists of unreleased
              IDs, private edits, and live mashups with no studio reference. Moving forward,
              set-only style calibration avoids needing exact track-level inversion.
            </li>
          </ol>

          <h2 id="learnings">Post-Training Learnings</h2>

          <ul>
            <li>
              <strong>Action-space design is half of RL.</strong> You can&apos;t prompt-engineer
              or RL-train your way out of an under-expressive action space. Upgrading from a flat
              crossfader to a composable 6-stem <code>CDJProgram</code> DSL unlocked more quality
              than any hyperparameter sweep.
            </li>
            <li>
              <strong>Verifiers must be hardened iteratively against your own policy.</strong>{" "}
              Logging full <code>raw_traces.jsonl</code> rollouts and listening to high-reward
              outliers immediately exposed short-cut fades, midpoint-only kick locks, and excessive
              time-stretching before they poisoned later checkpoints.
            </li>
            <li>
              <strong>Multimodal grounding beats hand-engineered text summaries.</strong> Even
              compact 16 kHz <code>DmelChunk</code> cue snippets let <code>Inkling-Small</code> make
              vocal-avoidance and phrasing decisions that richer text-only metadata cards missed.
            </li>
            <li>
              <strong>Scalar RL rewards trade diversity for reliability.</strong> Without a diverse
              SFT prior or conditional style regularization, GRPO will happily collapse onto the
              safest high-reward move in the action space.
            </li>
          </ul>

          <h2 id="conclusion">Conclusion</h2>

          <p>
            Building an AI DJ ended up teaching me far more about post-training than about audio
            DSP. Once the deterministic CDJ environment, calibrated verifier, and audio-native{" "}
            <code>DmelChunk</code> prompt pipeline were in place, a small LoRA policy learned real
            club craft in a handful of GRPO steps and transferred zero-shot to commercial tracks it
            had never heard.
          </p>

          <p>
            The remaining gap from a reliable single-transition policy to a genuinely expressive DJ
            is the same frontier facing RL across other creative and agentic domains: keeping
            behavioral diversity alive under scalar rewards, catching subtle reward misspecification
            before it hardens into policy habits, and scaling verification to longer horizons. Those
            are the exact problems I am targeting next in v5.
          </p>
        </article>
      </div>
    </main>
  )
}
