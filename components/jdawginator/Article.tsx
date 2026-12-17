import {
  ActionSpaceTable,
  BeatSyncResultsTable,
  EnergyContinuityDiagram,
  ExternalBenchmarkTable,
  MiningPipelineDiagram,
  StageATrainingCurveDiagram,
  StageBVerifierTable,
  V6ArchitectureDiagram,
  ZeroShotBaselineTable,
} from "./ArticleFigures"
import "katex/dist/katex.min.css"
import ArticleContents from "./ArticleContents"
import M from "./Math"

export const ARTICLE = {
  date: "21 Dec 2026",
  readTime: "14 min read",
}

const SECTIONS = [
  { id: "architecture", label: "Hardware vs. Taste" },
  { id: "physics-sync", label: "50 ms Limit & Sync" },
  { id: "mining", label: "Mining 200 Mixes" },
  { id: "post-training", label: "Two-Stage Training" },
  { id: "benchmarks", label: "Benchmarks" },
  { id: "v1-v5-learnings", label: "v1–v6 Learnings" },
  { id: "conclusion", label: "Conclusion" },
]

export default function Article() {
  return (
    <main className="mx-auto max-w-6xl px-5 pb-40 pt-6 md:px-8 md:pt-8">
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
            I recently got into DJing, and the more time I spent behind the decks, the more it
            looked like an ideal post-training playground. Some of a good club transition is
            mechanical: beatmatching, phrase grids, EQ crossovers, and beat-exact loops. The harder
            part is taste: choosing compatible songs, listening to two tracks, hearing where a vocal
            clears, and deciding when to strip stems or ride a loop into the drop.
          </p>

          <p>
            This split is the exact pattern that makes post-training a model with RL and verifiable
            rewards work here. Instead of asking a model to generate raw audio end-to-end, I
            isolated the perceptual decisions into a compact action space, handed the signal
            processing to a deterministic harness I built modeled on a pair of{" "}
            <a
              href="https://www.pioneerdj.com/en/product/player/cdj-3000/black/overview/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Pioneer CDJ-3000s
            </a>
            , and built a two-stage audio-native LoRA post-training pipeline on{" "}
            <a
              href="https://thinkingmachines.ai/tinker/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Tinker
            </a>{" "}
            against real human DJ transitions and a deterministic audio verifier. For the entire set
            playing on this page, every transition you are hearing was made one-shot by the model.
          </p>

          <p>
            This post walks through how I built the system from first principles: separating
            deterministic CDJ hardware from learned human DJ taste using full-song audio and zero
            MIR heuristics, why a 50 ms/token physics limit puts beat syncing in hardware, how the
            data-mining pipeline and two-stage post-training loop work, and the hard lessons from
            every iteration that led here. I report the verified DSP, data-mining, and zero-shot
            results, the first 20 steps of Stage A SFT, the audited Stage B GRPO setup queued to
            run next, and how I benchmark the system against consumer streaming DJs like Apple
            Music AutoMix and Spotify.
          </p>

          <h2 id="architecture">Separating CDJ Hardware from Human DJ Taste</h2>

          <p>
            The most important decision in any RL project (or any applied AI system) happens before
            even the first gradient step: drawing the boundary between the learned policy and the
            deterministic harness around it. Asking a neural network to synthesize raw audio samples
            for a transition just invites stochasticity into operations that a deterministic DSP
            already solves with zero hallucination:{" "}
            <a
              href="https://www.practicesession.app/blog/wsola-deep-dive/"
              target="_blank"
              rel="noopener noreferrer"
            >
              WSOLA
            </a>{" "}
            time-stretching, sub-160 Hz kick phase-locking,{" "}
            <a
              href="https://github.com/facebookresearch/demucs"
              target="_blank"
              rel="noopener noreferrer"
            >
              <code>htdemucs</code>
            </a>{" "}
            4-stem separation with a 3-band drum split (below-180 Hz kicks, 180 Hz–4 kHz
            claps/snares, above-4 kHz hats), and loudness matching.
          </p>

          <p>My core thesis was simple: Decisions = model, execution = harness.</p>

          <p>When mixing two songs, the decisions (in the simplest form) are:</p>

          <ol className="my-5 list-decimal space-y-2 pl-5 text-white/80">
            <li>
              What timestamp of the outgoing song to start mixing with what timestamp of the
              incoming song
            </li>
            <li>
              After separating the parts of the songs (vocals, drums, etc.) with the harness, what
              parts to mix and how (crossfades, dynamic loops, etc.)?
            </li>
            <li>How long the mix period should be</li>
          </ol>

          <p>
            Together with understanding a song&apos;s phrases and &ldquo;vibe,&rdquo; those
            decisions define &ldquo;taste&rdquo; for the model to learn. In practice, training for
            taste means imitating real human decisions rather than hand-coding heuristics for what
            good taste should look like.
          </p>

          <p>
            Instead of hand-coding &ldquo;good DJing&rdquo; with MIR section heuristics or post-hoc
            cue locks, I gave the model only objective Rekordbox metadata (BPM, Camelot key,
            duration, beat count, with zero MIR section labels and zero post-hoc cue overrides) plus
            full-song audio via{" "}
            <a
              href="https://tinker-docs.thinkingmachines.ai/tinker/api-reference/types/dmelchunk/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <code>DmelChunk</code>
            </a>{" "}
            spans, and train it directly on real human DJ transitions.
          </p>

          <p>
            An entire song&apos;s audio already very comfortably fits natively inside{" "}
            <code>thinkingmachines/Inkling-Small</code>&apos;s 262k context window at roughly 20
            tokens per second:
          </p>

          <ul>
            <li>
              <strong>1 full song</strong> (<em>Under Control</em>, 210.4 s): 4,283 tokens, 2.71 s
              inference.
            </li>
            <li>
              <strong>2 full songs</strong> (374.7 s): 7,581 tokens, 2.65 s inference.
            </li>
            <li>
              <strong>5 full songs</strong> (Deck A + 4 candidate tracks): ~18–32k tokens (under 12%
              of context), 4–5 s inference.
            </li>
          </ul>

          <V6ArchitectureDiagram />

          <p>
            Instead of compressing tracks into lossy text summaries or short cue windows, the policy
            listens to the entire outgoing track alongside every full candidate track and outputs a
            compact JSON transition plan in seconds. To keep learning clean, the action space is
            split into two tiers: Stage A outputs a minimal 7-key transition plan covering track
            selection and human phrasing, and Stage B maps those cues onto the beat grid to unlock
            the full <code>RenderSpec</code> CDJ execution toolset:
          </p>

          <ActionSpaceTable />

          <h2 id="physics-sync">The 50 ms/Token Physics Limit &amp; CDJ Beat Sync</h2>

          <p>
            Before touching a single training weight, I ran a zero-shot full-song qualitative test
            (19.15 min @ 128 BPM) where base <code>Inkling-Small</code> listened to 4 full songs per
            step with zero MIR labels and zero cue overrides. Even un-tuned, the model heard exact
            lyrics and song structure (&ldquo;I feel the rush&rdquo; at 119.5 s, &ldquo;this is the
            part when I say I don&apos;t want&rdquo; at 163.2 s, &ldquo;nanana&rdquo; at 131.5 s),
            played drops naturally, and kept 6/7 transitions under 1.2 dB LUFS jump.
          </p>

          <p>
            That single listen exposed two clean, orthogonal bottlenecks: 5/7 transitions drifted
            90–183 ms off-beat, and the base model played tracks too long (2–4 minutes) while
            repeating a 48-beat <code>long_blend</code> on 6/7 steps (the qualitative set prompt
            restricted <code>overlap_beats</code> to 32/48/64 and hinted at smooth blends at{" "}
            <M>{"T = 0.3"}</M>).
          </p>

          <h3>Why Beat Syncing Belongs in Hardware</h3>

          <p>
            The 90–183 ms beat drift was not a model-intelligence bug; it was a physics limit. At
            ~20 tokens/sec, each audio token spans 50 ms, so the tokenizer physically cannot resolve
            sub-15 ms kick transient phase. Human ears hear double-kick flamming past 15–20 ms.
          </p>

          <p>
            Real Pioneer CDJ-3000s solve this in hardware with Beat Sync rather than asking the DJ
            to act as a human oscilloscope. I mirrored that boundary in <code>RenderSpec</code> with
            a model-controlled boolean toggle (<code>beat_sync: bool = True</code>): deterministic
            hardware executes sub-160 Hz kick phase-locking when enabled, while the model can still
            disable it for freeform vocal or acapella drops without being penalized for{" "}
            <code>off_beat</code> drift scores. Fixing phase-lock in the renderer dropped all 5/5
            true house transitions from 90–183 ms down to 0.0–5.8 ms kick drift on the exact same
            zero-shot plans (and surfaced a 4/3 harmonic BPM mis-tag on T6 and T7 that motivated
            adding a kick-flux BPM harmonic guard in the analyzer):
          </p>

          <BeatSyncResultsTable />

          <h3>Vocal-Aware Energy Continuity</h3>

          <p>
            Listening closely to transition <code>T3</code> (and inspecting the earlier{" "}
            <code>v5.2</code> 8 s-clip GRPO set in Figure 2) also surfaced a subtle verifier
            insight: raw broadband RMS (<code>mid_transition_dip_db</code>) drops 6–10 dB during an
            intentional vocal spotlight or acapella bridge. On a real dancefloor, stripping the beat
            to let a vocal hang builds tension rather than feeling like a crossfade hole. What
            actually hurts is mushy instrumental limbo, where neither a driving kick nor an upfront
            vocal carries the floor. Upgrading the energy-dip check to be vocal-aware is a concrete
            Stage B verifier refinement motivated directly by listening to full-song rollouts.
          </p>

          <EnergyContinuityDiagram />

          <h2 id="mining">Mining 200 Real Human DJ Transitions</h2>

          <p>
            With Beat Sync solving sub-15 ms hardware lock, the remaining gap in the zero-shot set
            was pure DJ taste: which track comes next, when to mix out, how long to overlap, and
            when to cut versus blend. Rather than inventing synthetic transition rules, I mined
            ground-truth transitions directly from real line-in pro DJ sets (5,040 sets, filtered to
            non-SoundCloud <code>archive.org</code> and Mixcloud recordings) aligned against clean
            individual studio tracks, plus recordings of my friends&apos; live sets.
          </p>

          <h3>Solving the Chroma False-Positive Trap</h3>

          <p>
            Naive chroma fingerprinting broke immediately on house and techno music: unrelated
            4-on-the-floor grooves routinely scored 0.95+ cosine similarity. To get reliable
            alignment, I replaced chroma with a 48-dimensional audio fingerprint at 10 Hz (
            <code>n_fft=2048</code>, <code>hop=2205</code> at 22.05 kHz): a 24-band log-mel
            spectrogram across 60–8000 Hz, time-centered per band for EQ and gain invariance,
            stacked with its 24-band temporal first difference (spectral flux) and L2-normalized per
            frame.
          </p>

          <p>
            For each track against the full mix, vectorized multi-channel FFT cross-correlation
            scores every lag simultaneously, and a robust Median Absolute Deviation (MAD)
            Peak-to-Sidelobe Ratio rejects spurious matches below 4.8:
          </p>

          <M display>
            {
              "\\text{PSR} = \\frac{\\max(\\text{cc}) - \\text{median}(\\text{cc})}{1.4826 \\cdot \\text{median}\\left(|\\text{cc} - \\text{median}(\\text{cc})|\\right) + \\varepsilon} \\ge 4.8"
            }
          </M>

          <p>
            Top-3 peaks are verified with a 15-second moving-average diagonal cosine similarity
            across coarse (0.94–1.06 in 0.02 steps) and fine (±0.012 in 0.003 steps) playback speed
            ratios <code>rate</code>, and sequential chained alignment anchors each track&apos;s
            search window to the previous track&apos;s matched end time so drifted or missing
            tracklist timestamps never break the chain.
          </p>

          <h3>Per-Band NNLS Spectral Boundary Regression</h3>

          <p>
            Once tracks A and B are time-aligned to the mix via{" "}
            <M>{"t_{\\text{trk}} = (t_{\\text{mix}} - t_0)\\cdot r"}</M>, I estimate the human
            transition boundaries over a ±45 s window around the handoff by averaging magnitude STFT
            frames into 0.5 s blocks and solving two non-negative least-squares (NNLS) regressions
            per block <M>{"k"}</M>:
          </p>

          <M display>
            {
              "\\min_{g_a,\\, g_b \\ge 0} \\left\\|\\, [\\mathbf{x}_a(k),\\; \\mathbf{x}_b(k)] \\begin{bmatrix} g_a \\\\ g_b \\end{bmatrix} - \\mathbf{y}_m(k) \\,\\right\\|_2^2"
            }
          </M>

          <p>
            The full-band regression (60–8000 Hz) yields smooth presence curves (normalized to each
            deck&apos;s 90th-percentile solo level) and a per-transition fit score{" "}
            <code>boundary_r2</code>. Magnitude-STFT NNLS is a linear approximation (it ignores
            stereo phase cancellation and per-band EQ attenuation during filter sweeps), which is
            why I track <code>boundary_r2</code> per transition as a fit filter. Walking outward
            from the crossover where Deck B overtakes Deck A until each deck drops below 0.22
            recovers <code>cue_out_sec_a</code>, <code>cue_in_sec_b</code>, and{" "}
            <code>overlap_beats</code> (snapped to the nearest canonical phrase bucket in 4–96
            beats). Running the same NNLS regression on the low band (35–200 Hz) locates{" "}
            <code>bass_swap_beat_frac</code> where Deck B&apos;s bass overtakes Deck A&apos;s.
            Combining <code>overlap_beats</code> with <code>bass_swap_beat_frac</code> classifies
            each transition cleanly: up to 8 beats maps to <code>quick_cut</code>, 48 beats or more
            to <code>long_blend</code>, a mid-overlap low-band crossover (0.35–0.65) to{" "}
            <code>bass_swap</code>, and everything else to <code>filter_sweep</code>.
          </p>

          <MiningPipelineDiagram />

          <h3>Pre-Training Domain-Shift Audit &amp; Fix</h3>

          <p>
            Before spending a dollar on training, I audited the first 37 mined{" "}
            <code>archive.org</code> transitions and caught a severe domain shift: 89% came from
            German <em>Clubnight</em> minimal and tech-house sets (415 s median track length, 68%{" "}
            <code>long_blend</code>, 47% 96-beat overlaps), compared to my target vocal EDM and
            pop-house crate (217 s median length, 128 BPM). Training on that skew would have baked
            in vocal clashes and 96-beat <code>long_blend</code> mode collapse from step one.
          </p>

          <p>
            Expanding the miner yielded 200 gold transitions (199 built into SFT examples after
            filtering 1 invalid pair) across 36 pro DJ sets and 465 studio tracks with tight domain
            alignment and zero leakage:
          </p>

          <ul>
            <li>
              <strong>Genre &amp; duration match:</strong> 82% mainstream house, tech-house, vocal
              EDM, and festival radio sets (<em>Hardwell On Air</em>, <em>Heldeep Radio</em>,{" "}
              <em>Tiësto Club Life</em>, <em>Hexagon Radio</em>, <em>Sander van Doorn</em>,{" "}
              <em>David Guetta</em>, <em>Dimitri Vegas &amp; Like Mike</em>, <em>Housesession</em>,{" "}
              <em>Armin van Buuren</em>, <em>Moguai</em>) plus 18% Clubnight; 247 s median track
              duration (231 s mainstream vs. 217 s target crate and 214 s friend set), 128.0 median
              BPM, and 86.0% median <code>cue_out_a</code> (vs. 85% my friend&apos;s set).
            </li>
            <li>
              <strong>Balanced styles &amp; overlaps (n = 199 built):</strong> 70{" "}
              <code>quick_cut</code> (35%), 62 <code>long_blend</code> (31%), 49{" "}
              <code>filter_sweep</code> (25%), and 18 <code>bass_swap</code> (9%), with all 8
              overlap buckets from 4b to 96b populated (96b cut from 47% down to 13.5%).
            </li>
            <li>
              <strong>Alignment quality &amp; zero-leakage splits:</strong> Median{" "}
              <code>min_corr = 0.84</code> and median <code>boundary_r2 = 0.74</code> (p25 = 0.59,
              min = 0.36), partitioned strictly by <code>mix_id</code> into 186 train (31 sets), 13
              val (5 unseen mainstream sets), and 7 friend-live eval transitions.
            </li>
          </ul>

          <h2 id="post-training">Two-Stage Post-Training &amp; Token Economics</h2>

          <p>
            I evaluated base <code>Inkling-Small</code> at <M>{"T = 0"}</M> with a neutral 7-key
            prompt (all 8 overlap buckets from 4 to 96 beats) against both human benchmarks to
            establish a clean quantitative baseline. Even with full-song audio and 100% JSON
            validity, the un-tuned zero-shot policy collapsed onto whichever canonical move the
            prompt subtly anchored: 48-beat <code>long_blend</code> in the qualitative run above,
            and deterministic 32-beat <code>bass_swap</code> (7/7 friend, 12/13 pro val) on the
            neutral eval prompt, missing human cue timing by over 33 seconds on average:
          </p>

          <ZeroShotBaselineTable />

          <h3>Stage A: Full-Song Real-DJ SFT &amp; Token Economics</h3>

          <p>
            Stage A trains a fresh Tinker LoRA (rank 32, learning rate <M>{"10^{-4}"}</M> cosine,
            batch size 8) on <code>thinkingmachines/Inkling-Small</code> with assistant-only
            cross-entropy loss on the ~77 JSON output tokens (<code>effort=0.0</code>, no reasoning
            tokens) so every gradient step teaches track selection, cue timing, overlap length, and
            transition style directly from full-song audio. Early training dynamics moved fast:
            train CE dropped from 0.6557 at step 1 to 0.2998 at step 20 (against a 0.6792 epoch-0
            held-out val baseline).
          </p>

          <p>
            Running full-song multimodal SFT also forced sharp token-economics tradeoffs. At 5 full
            songs per example (Deck A plus 4 candidates), each training example is ~32k tokens
            (~255k tokens/step, ~5.1–5.5M tokens over 20 steps, roughly $10 at ~$1.80/1M tokens),
            which is where the initial run paused on Tinker billing at step 20/72 before Epoch 1
            saved a checkpoint.
            Switching to 2-song pair mode (~11k tokens/example, ~$3.60/epoch) cuts cost 3× for
            training cue timing, overlap length, and transition style (at the tradeoff of dropping
            candidate distractors for <code>next_track_id</code> selection), while 3-song
            2-candidate mode (~16k tokens/example, ~$5.40/epoch) preserves track-selection
            supervision at 2× lower cost. Pairing 2-song cue-timing epochs with 3-song selection
            epochs makes full-song SFT cheap enough to iterate on without a heavily funded neo lab{" "}
            <span
              className="group relative inline-block cursor-default border-b border-dotted border-white/35 font-mono text-[0.9em] text-white/70"
              tabIndex={0}
              aria-label="sadge"
            >
              :sadge:
              <span
                role="tooltip"
                className="pointer-events-none invisible absolute bottom-full left-1/2 z-20 mb-1.5 -translate-x-1/2 rounded border border-white/15 bg-neutral-950/95 px-2 py-1 text-lg leading-none opacity-0 shadow-lg transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus-visible:visible group-focus-visible:opacity-100"
              >
                😔
              </span>
            </span>
          </p>

          <StageATrainingCurveDiagram />

          <h3>Stage B: Physics-Only Full-Song GRPO for CDJ Tools</h3>

          <p>
            Stage A teaches human taste (what track to play and where to phrase it in seconds), while
            the planned Stage B run maps those cues onto the nearest 4-beat bar and runs on-policy{" "}
            <a
              href="https://cameronrwolfe.substack.com/p/grpo"
              target="_blank"
              rel="noopener noreferrer"
            >
              GRPO
            </a>{" "}
            over the expanded <code>RenderSpec</code> CDJ toolset. Because on-policy RL cannot
            reliably explore brand-new JSON fields that have near-zero probability under Stage
            A&apos;s 7-key prior, bridging Stage A to Stage B requires a small curated SFT warmup
            (~25–30 DSP-verified creative-tool demos) or prompt-conditioned schema expansion before
            RL rollouts start.
          </p>

          <p>
            I formulate each transition as a 1-step contextual decision conditioned on Deck A and
            the candidate pool rather than a full-set multi-step MDP, avoiding noisy long-horizon
            credit assignment once per-transition energy, key, and tempo continuity are enforced.
            The Tinker GRPO loop uses <code>importance_sampling</code> loss (LoRA rank 32,{" "}
            <M>{"\\text{lr} = 2\\times 10^{-5}"}</M>, <M>{"T = 0.85"}</M>, group size{" "}
            <M>{"G = 4"}</M>, 4 prompts/step across 20 steps = 320 rollouts, no explicit KL{" "}
            <M>{"\\beta"}</M> term), applying uniform per-group advantage across completion tokens
            and skipping zero-variance groups (<M>{"\\sigma_g < 10^{-6}"}</M>):
          </p>

          <M display>
            {"A_i = \\frac{r_i - \\mu_g}{\\sigma_g + 10^{-6}}, \\quad i \\in \\{1, \\dots, G\\}"}
          </M>

          <p>
            In my opinion, the verifier is the most important step in any RL project. Beyond
            listening to a mix and reacting with &ldquo;this is a banger&rdquo; vs &ldquo;meh could
            be better,&rdquo; how do you actually mathematically score a DJ without introducing
            reward hacks? Stage B keeps the reward strictly deterministic and physics-only (Table 4),
            and auditing the verifier before launching RL surfaced two textbook reward-hack risks
            to close first:
          </p>

          <ul>
            <li>
              <strong>The <code>beat_sync=false</code> dodge:</strong> Bypassing{" "}
              <code>off_beat</code> (−0.35) unconditionally when <code>beat_sync=false</code> lets
              GRPO flip sync off on kick-heavy house tracks to evade drift penalties. The Stage B
              fix gates that exemption on low-band (&lt;160 Hz) kick-flux presence, allowing{" "}
              <code>beat_sync=false</code> only on beatless/vocal drops or <code>quick_cut</code>{" "}
              transitions.
            </li>
            <li>
              <strong>Penalty-only conservatism collapse:</strong> Starting at 1.0 and only
              deducting audio defects teaches defect-fixing tools (<code>stem_strip_blend</code>,{" "}
              <code>trim_b_db</code>, <code>hpf_sweep</code>) cleanly, but gives zero positive
              gradient to use creative moves (<code>loop_a_tighten</code>, <code>tease_b</code>,{" "}
              <code>hold_a_stem</code>). Pairing the physics verifier with the small curated SFT
              tool-demo warmup (or an explicit exploration term) keeps RL from collapsing into
              safe, tool-free blends.
            </li>
          </ul>

          <StageBVerifierTable />

          <h2 id="benchmarks">Benchmarking Against Apple Music AutoMix &amp; Spotify</h2>

          <p>
            Beyond offline metrics against pro DJ sets, the cleanest consumer comparison is running
            the exact same crate through Apple Music AutoMix, Spotify DJ / Automix, and my trained
            model, then scoring every recorded transition under the same deterministic DSP verifier.
            The structural gap shows up before a single spectrogram is even plotted: neither Apple
            Music AutoMix nor Spotify does real phrase matching. Both play tracks almost all the way
            through and only overlap the tail of the outro with the intro of the next track, rather
            than listening to song structure and cueing out after a drop or breakdown on an exact
            phrase boundary.
          </p>

          <p>
            A fair head-to-head benchmark therefore evaluates five concrete dimensions of mix
            quality on identical track pairs: phrase matching and cue placement, tempo matching and
            sub-15 ms kick phase lock, stem separation and vocal/bass/drum clash avoidance,
            transition style diversity, and loudness/energy continuity across the overlap.
            Quantitative line-in captures for Apple Music AutoMix and Spotify on the same test crate
            are queued alongside the completed Stage A/B checkpoint so every <code>TBD</code> cell
            below is measured under the exact same verifier:
          </p>

          <ExternalBenchmarkTable />

          <h2 id="v1-v5-learnings">Learnings from the first 6 architecture/model iterations</h2>

          <p>
            The current full-song architecture (<code>v6</code>) looks clean in hindsight, but it
            only exists because five earlier versions broke in very specific ways.
          </p>

          <h3>v1–v4: Text/MIR Planners, Deterministic DSP &amp; Defect Gym</h3>

          <p>
            The first four versions built the deterministic foundation that <code>v6</code> still
            runs on: <code>SetBrief</code> conditioning and a BPM curriculum over 5,040 sets in{" "}
            <code>djmix-dataset.json</code> plus an ~86-track Creative Commons Jamendo pool, an MIR
            analyzer, <code>htdemucs</code> 4-stem + 3-band drum separation, a beat-indexed CDJ DSL,
            the objective DSP QA verifier, and a synthetic Defect Gym to unit-test verifier
            thresholds before running Tinker LoRA SFT, DPO, and GRPO.
          </p>

          <p>
            The deterministic DSP and objective QA verifier worked reliably, but text/MIR-only
            models were deaf to lyrics, hooks, and groove. Worse, heuristic MIR section labels (
            <code>intro</code>, <code>buildup</code>, <code>drop</code>, <code>breakdown</code>,{" "}
            <code>outro</code>) were actively misleading: threshold heuristics mislabeled{" "}
            <em>Under Control</em>&apos;s vocal pre-chorus (<code>b129–161</code>) as a{" "}
            <code>drop</code> instead of the real <code>b193</code> drop, and the mid-band spectral
            vocal proxy (<code>V</code>) flagged bright synths as <code>V=1.00</code>.
          </p>

          <h3>v5: Audio-Native 8-Second Clips &amp; Synthetic Blends</h3>

          <p>
            Switching to audio-native <code>Inkling-Small</code> with 16 kHz WAV{" "}
            <code>DmelChunk</code> cue snippets and DSP-verified GRPO proved the model could hear
            raw audio natively and emit valid CDJ JSON on every rollout, but listening closely to
            full rendered sets exposed three ceilings that forced the <code>v6</code> reset:
          </p>

          <ul>
            <li>
              <strong>8-second clips hid full song arcs:</strong> Short cue snippets showed whether
              a vocal sat on a candidate beat, not where the real drop, breakdown, or vocal phrase
              lived inside the whole track.
            </li>
            <li>
              <strong>Synthetic 32-beat targets taught template blends:</strong> Training on
              synthetic transitions rewarded repetitive 32-beat blends instead of varied human DJ
              phrasing.
            </li>
            <li>
              <strong>Post-hoc cue overrides fought the model&apos;s own ears:</strong> Guardrails
              like <code>enforce_song_arc_cue_*</code> silently snapped model cues onto the exact
              heuristic MIR boundaries that were already mislabeling drops.
            </li>
          </ul>

          <h3>Key Post-Training Takeaways</h3>

          <ul>
            <li>
              <strong>Separate physics from taste.</strong> Asking a 20 tok/s audio model to eyeball
              sub-15 ms kick phase fights physics. Putting Beat Sync in deterministic hardware as a
              model-controlled toggle solved kick drift in one shot.
            </li>
            <li>
              <strong>Remove bad heuristics before scaling RL.</strong> Removing MIR section labels
              and post-hoc cue overrides unlocked better phrasing zero-shot than five versions of
              hand-crafted guardrails.
            </li>
            <li>
              <strong>Audit your training distribution before step zero.</strong> Catching the 89%
              minimal tech-house skew in the first 37 mined mixes saved a full training run from
              collapsing into 96-beat blends on vocal pop-house.
            </li>
            <li>
              <strong>Iterate on the verifiers by testing your own rollouts.</strong> Listening to
              full sets caught raw-RMS penalties firing on intentional vocal spotlights and harmonic
              BPM mis-tags that aggregate metrics hid.
            </li>
            <li>
              <strong>
                <a
                  href="https://thinkingmachines.ai/tinker/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Tinker
                </a>{" "}
                is awesome.
              </strong>{" "}
              Going from SFT and DPO to full-song audio-native LoRA training with custom{" "}
              <code>DmelChunk</code> spans and a local verifier took a clean Python loop instead of
              a distributed RL cluster. Tinker makes all the infrastructure so easy and ready to use.
            </li>
          </ul>

          <h2 id="conclusion">Conclusion</h2>

          <p>
            Building this AI DJ made me even more bullish on a future where everyone owns their own
            intelligence. Why pay for a giant generalist model that knows a little (or even a lot)
            about everything when you can use a small, specialized model that is strictly better at
            the one task you care about at a tenth, even hundredth, of the cost?
          </p>

          <p>
            I think this applies even more to robotics than to software. While LLMs like 6.3 Astra
            already handle most well-scoped software tasks and post-training is more of a last mile
            + cost reducing step, even the more general models in physical environments will have a
            much harder time zero-shot, and/or be much more expensive without intelligence deployment
            infrastructure. Hence the real bottleneck is shrinking the time between when a robot
            hits an environment for the first time and when it can operate reliably without human
            oversight. That is the problem I want to work on next.
          </p>

          <p>
            Whether the environment is a pair of CDJ-3000s or a real-world deployment floor, the
            pattern is the same. Give a small model clean primitives, a tight feedback loop, and the
            right post-training environment, and it can cross from brittle prototype to autonomous
            execution surprisingly fast.
          </p>

          <div className="mt-10 border-t border-white/10 pt-5 text-[14px] text-white/55">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/40">
              Acknowledgements
            </span>
            <p className="mt-2 !text-[14px] !text-white/55">
              Shoutout to{" "}
              <a
                href="https://www.linkedin.com/in/davidhanusc/"
                target="_blank"
                rel="noopener noreferrer"
              >
                David
              </a>{" "}
              and{" "}
              <a
                href="https://www.linkedin.com/in/justinnguyen04/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Justin
              </a>{" "}
              for being awesome DJs at every function and making me fascinated by the art.
            </p>
          </div>
        </article>
      </div>
    </main>
  )
}
