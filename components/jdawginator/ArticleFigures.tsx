"use client"

import { useState } from "react"

export function V6ArchitectureDiagram() {
  return (
    <figure className="my-10">
      <div className="overflow-x-auto border border-white/15 bg-black/50 p-4 sm:p-6" tabIndex={0}>
        <svg
          viewBox="0 0 740 310"
          className="block h-auto w-full min-w-[600px]"
          role="img"
          aria-label="v6 full-song audio-native architecture separating deterministic CDJ-3000 hardware from learned human DJ taste"
        >
          <defs>
            <marker id="v6-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="rgba(255,255,255,0.55)" />
            </marker>
            <marker id="v6-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#4ade80" />
            </marker>
            <marker id="v6-arr-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#c084fc" />
            </marker>
          </defs>

          {/* Column Headers */}
          <text x="16" y="20" fill="rgba(255,255,255,0.45)" fontSize="9.5" letterSpacing="1.4" fontFamily="monospace">
            1. FULL-SONG INPUTS
          </text>
          <text x="242" y="20" fill="#c084fc" fontSize="9.5" letterSpacing="1.4" fontFamily="monospace">
            2. LEARNED TASTE (POLICY)
          </text>
          <text x="488" y="20" fill="#4ade80" fontSize="9.5" letterSpacing="1.4" fontFamily="monospace">
            3. DETERMINISTIC HARDWARE
          </text>

          {/* Left column: Inputs */}
          <rect x="16" y="34" width="194" height="72" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.22)" />
          <text x="28" y="54" fill="#ffffff" fontSize="11" fontWeight="600" fontFamily="system-ui, sans-serif">
            Full-Song Audio (~20 tok/s)
          </text>
          <text x="28" y="71" fill="rgba(255,255,255,0.58)" fontSize="9.5" fontFamily="monospace">
            Deck A + 4 full candidates
          </text>
          <text x="28" y="86" fill="rgba(255,255,255,0.58)" fontSize="9.5" fontFamily="monospace">
            ~18-32k tok (&lt;12% of 262k)
          </text>
          <text x="28" y="99" fill="rgba(255,255,255,0.42)" fontSize="8.8" fontFamily="monospace">
            hears full arcs, drops, vocals
          </text>

          <rect x="16" y="120" width="194" height="66" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.22)" />
          <text x="28" y="140" fill="#ffffff" fontSize="11" fontWeight="600" fontFamily="system-ui, sans-serif">
            Objective Rekordbox Meta
          </text>
          <text x="28" y="157" fill="rgba(255,255,255,0.58)" fontSize="9.5" fontFamily="monospace">
            BPM · Camelot · duration · beats
          </text>
          <text x="28" y="173" fill="#f59e0b" fontSize="9" fontFamily="monospace">
            0 MIR labels · 0 cue overrides
          </text>

          {/* Arrows left -> center */}
          <line x1="210" y1="70" x2="238" y2="95" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" markerEnd="url(#v6-arr)" />
          <line x1="210" y1="152" x2="238" y2="128" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" markerEnd="url(#v6-arr)" />

          {/* Center column: Learned Taste Policy */}
          <rect x="242" y="34" width="212" height="152" fill="rgba(168,85,247,0.07)" stroke="#c084fc" strokeWidth="1.2" />
          <text x="254" y="54" fill="#ffffff" fontSize="11.5" fontWeight="600" fontFamily="system-ui, sans-serif">
            Inkling-Small + Tinker LoRA
          </text>
          <text x="254" y="69" fill="#d8b4fe" fontSize="9.2" fontFamily="monospace">
            rank 32 · 262k audio-native ctx
          </text>

          <rect x="254" y="80" width="188" height="44" fill="rgba(0,0,0,0.45)" stroke="rgba(192,132,252,0.45)" />
          <text x="263" y="96" fill="#e9d5ff" fontSize="9.8" fontWeight="600" fontFamily="monospace">
            Stage A: Real-DJ SFT
          </text>
          <text x="263" y="112" fill="rgba(255,255,255,0.62)" fontSize="8.8" fontFamily="monospace">
            7-key JSON (track, cues, style)
          </text>

          <rect x="254" y="132" width="188" height="44" fill="rgba(0,0,0,0.45)" stroke="rgba(74,222,128,0.45)" />
          <text x="263" y="148" fill="#bbf7d0" fontSize="9.8" fontWeight="600" fontFamily="monospace">
            Stage B: Physics GRPO
          </text>
          <text x="263" y="164" fill="rgba(255,255,255,0.62)" fontSize="8.8" fontFamily="monospace">
            RenderSpec (stems, loops, FX)
          </text>

          {/* Arrow center -> right */}
          <line x1="454" y1="110" x2="484" y2="110" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" markerEnd="url(#v6-arr)" />
          <text x="469" y="102" fill="rgba(255,255,255,0.5)" fontSize="8.5" textAnchor="middle" fontFamily="monospace">
            JSON
          </text>

          {/* Right column: Deterministic CDJ Hardware */}
          <rect x="488" y="34" width="236" height="152" fill="rgba(74,222,128,0.06)" stroke="#4ade80" strokeWidth="1.2" />
          <text x="500" y="54" fill="#ffffff" fontSize="11.5" fontWeight="600" fontFamily="system-ui, sans-serif">
            CDJ-3000 DSP Harness
          </text>
          <text x="500" y="69" fill="#86efac" fontSize="9.2" fontFamily="monospace">
            zero hallucination · sub-15 ms lock
          </text>

          <rect x="500" y="80" width="212" height="44" fill="rgba(0,0,0,0.45)" stroke="rgba(74,222,128,0.4)" />
          <text x="510" y="96" fill="#dcfce7" fontSize="9.8" fontWeight="600" fontFamily="monospace">
            Beat Sync (model toggle)
          </text>
          <text x="510" y="112" fill="rgba(255,255,255,0.62)" fontSize="8.8" fontFamily="monospace">
            &lt;160 Hz kick phase · BPM guard
          </text>

          <rect x="500" y="132" width="212" height="44" fill="rgba(0,0,0,0.45)" stroke="rgba(255,255,255,0.22)" />
          <text x="510" y="148" fill="#ffffff" fontSize="9.8" fontWeight="600" fontFamily="monospace">
            4-Stem + 3-Band Drum DSP
          </text>
          <text x="510" y="164" fill="rgba(255,255,255,0.62)" fontSize="8.8" fontFamily="monospace">
            htdemucs · WSOLA · LUFS · FX
          </text>

          {/* Bottom row: Supervision sources */}
          <rect x="16" y="226" width="286" height="62" fill="rgba(168,85,247,0.06)" stroke="rgba(192,132,252,0.5)" strokeDasharray="4 3" />
          <text x="28" y="246" fill="#d8b4fe" fontSize="10.2" fontWeight="600" fontFamily="monospace">
            STAGE A TARGET: 200 MINED PRO TRANSITIONS
          </text>
          <text x="28" y="263" fill="rgba(255,255,255,0.62)" fontSize="9.2" fontFamily="monospace">
            36 line-in DJ sets · 465 studio tracks · 0 synthetic
          </text>
          <text x="28" y="278" fill="rgba(255,255,255,0.46)" fontSize="8.8" fontFamily="monospace">
            assistant-only CE loss on ~77 JSON tokens
          </text>

          <rect x="330" y="226" width="394" height="62" fill="rgba(74,222,128,0.06)" stroke="#4ade80" />
          <text x="342" y="246" fill="#86efac" fontSize="10.2" fontWeight="600" fontFamily="monospace">
            STAGE B VERIFIER: PHYSICS-ONLY AUDIO QA (R ∈ [0, 1])
          </text>
          <text x="342" y="263" fill="rgba(255,255,255,0.65)" fontSize="9.2" fontFamily="monospace">
            beat drift · vocal/bass/drum clash · clipping · LUFS · RMS
          </text>
          <text x="342" y="278" fill="rgba(255,255,255,0.46)" fontSize="8.8" fontFamily="monospace">
            off_beat bypassed when beat_sync=false (acapella/vocal drops)
          </text>

          {/* Supervision arrows */}
          <path d="M 278 226 L 278 190" fill="none" stroke="#c084fc" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#v6-arr-v)" />
          <path d="M 606 186 L 606 222" fill="none" stroke="#4ade80" strokeWidth="1.2" markerEnd="url(#v6-arr-g)" />
          <text x="615" y="209" fill="#86efac" fontSize="8.8" fontFamily="monospace">
            stereo mix
          </text>
          <path d="M 384 226 L 384 190" fill="none" stroke="#4ade80" strokeWidth="1.2" markerEnd="url(#v6-arr-g)" />
          <text x="392" y="209" fill="#86efac" fontSize="8.8" fontFamily="monospace">
            GRPO A_i
          </text>
        </svg>
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-white/50">
        <strong className="font-medium text-white/75">Figure 1.</strong> The{" "}
        <code className="text-white/75">v6</code> hardware vs. taste split. Full-song audio and
        objective Rekordbox metadata feed <code className="text-white/75">Inkling-Small</code>{" "}
        directly with zero MIR section labels and zero post-hoc cue overrides. Deterministic DSP
        owns sub-15 ms Beat Sync and 6-stem rendering; Stage A learns human DJ phrasing from 200
        mined mixes, and Stage B refines CDJ execution tools against physics-only audio QA.
      </figcaption>
    </figure>
  )
}

const VERIFIED_V6_TARGET = `{
  "next_track_id": "iB2AgLdgqE8",
  "cue_out_sec_a": 146.3,
  "cue_in_sec_b": 4.1,
  "overlap_beats": 24,
  "transition_style": "bass_swap",
  "bass_swap_beat_frac": 0.5,
  "beat_sync": true
}`

export function MiningPipelineDiagram() {
  const [tab, setTab] = useState<"nnls" | "json">("nnls")

  return (
    <figure className="my-10">
      <div className="border border-white/15 bg-black/50 p-4 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/55">
            mix4369 · Hardwell On Air 388 · corr_a=0.983 · corr_b=0.847 · R²=0.743
          </div>
          <div className="flex gap-1 text-[11px] uppercase tracking-[0.12em]">
            <button
              type="button"
              aria-pressed={tab === "nnls"}
              onClick={() => setTab("nnls")}
              className={`cursor-pointer border px-2.5 py-1 transition-colors ${
                tab === "nnls"
                  ? "border-white/50 bg-white/10 text-white"
                  : "border-white/15 text-white/50 hover:text-white/80"
              }`}
            >
              NNLS extraction
            </button>
            <button
              type="button"
              aria-pressed={tab === "json"}
              onClick={() => setTab("json")}
              className={`cursor-pointer border px-2.5 py-1 transition-colors ${
                tab === "json"
                  ? "border-white/50 bg-white/10 text-white"
                  : "border-white/15 text-white/50 hover:text-white/80"
              }`}
            >
              Mined JSON target
            </button>
          </div>
        </div>

        {tab === "nnls" ? (
          <div className="overflow-x-auto" tabIndex={0}>
            <svg
              viewBox="0 0 740 315"
              className="block h-auto w-full min-w-[600px]"
            role="img"
            aria-label="Real-mix mining pipeline and dual-band NNLS spectral boundary regression recovering cue_out_sec_a, cue_in_sec_b, overlap_beats, and bass_swap_beat_frac"
          >
            <defs>
              <marker id="mine-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="rgba(255,255,255,0.5)" />
              </marker>
            </defs>

            {/* Top alignment strip */}
            <rect x="14" y="8" width="160" height="44" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.2)" />
            <text x="24" y="26" fill="#ffffff" fontSize="9.8" fontWeight="600" fontFamily="monospace">
              1. Line-in + Studio
            </text>
            <text x="24" y="42" fill="rgba(255,255,255,0.52)" fontSize="8.6" fontFamily="monospace">
              Archive.org / Mixcloud
            </text>

            <line x1="174" y1="30" x2="194" y2="30" stroke="rgba(255,255,255,0.45)" strokeWidth="1.1" markerEnd="url(#mine-arr)" />

            <rect x="198" y="8" width="170" height="44" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.2)" />
            <text x="208" y="26" fill="#ffffff" fontSize="9.8" fontWeight="600" fontFamily="monospace">
              2. 48-d Fingerprint
            </text>
            <text x="208" y="42" fill="rgba(255,255,255,0.52)" fontSize="8.6" fontFamily="monospace">
              24 log-mel + 24 Δ-mel @ 10Hz
            </text>

            <line x1="368" y1="30" x2="388" y2="30" stroke="rgba(255,255,255,0.45)" strokeWidth="1.1" markerEnd="url(#mine-arr)" />

            <rect x="392" y="8" width="166" height="44" fill="rgba(255,255,255,0.03)" stroke="rgba(192,132,252,0.45)" />
            <text x="402" y="26" fill="#e9d5ff" fontSize="9.8" fontWeight="600" fontFamily="monospace">
              3. FFT + MAD-PSR
            </text>
            <text x="402" y="42" fill="rgba(255,255,255,0.52)" fontSize="8.6" fontFamily="monospace">
              PSR ≥ 4.8 · chained rate
            </text>

            <line x1="558" y1="30" x2="578" y2="30" stroke="rgba(255,255,255,0.45)" strokeWidth="1.1" markerEnd="url(#mine-arr)" />

            <rect x="582" y="8" width="144" height="44" fill="rgba(74,222,128,0.06)" stroke="#4ade80" />
            <text x="592" y="26" fill="#bbf7d0" fontSize="9.8" fontWeight="600" fontFamily="monospace">
              4. Dual-Band NNLS
            </text>
            <text x="592" y="42" fill="rgba(255,255,255,0.55)" fontSize="8.6" fontFamily="monospace">
              ±45s window · 0.5s blocks
            </text>

            {/* Panel A: Full-band NNLS presence curves (60-8000 Hz) */}
            <text x="16" y="80" fill="rgba(255,255,255,0.72)" fontSize="9.5" fontFamily="monospace" letterSpacing="1.2">
              FULL-BAND NNLS PRESENCE (60–8000 Hz) → CUES &amp; OVERLAP
            </text>
            <text x="724" y="80" fill="rgba(255,255,255,0.45)" fontSize="9" textAnchor="end" fontFamily="monospace">
              Deck A (white) vs. Deck B (green)
            </text>

            {/* Plot frame A */}
            <rect x="56" y="90" width="668" height="96" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.12)" />

            {/* Overlap shaded region (x=270 to x=510 => 24 beats) */}
            <rect x="270" y="90" width="240" height="96" fill="rgba(168,85,247,0.09)" />
            <line x1="270" y1="90" x2="270" y2="186" stroke="#c084fc" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="510" y1="90" x2="510" y2="186" stroke="#c084fc" strokeWidth="1" strokeDasharray="3 3" />

            {/* 0.22 threshold line (y = 186 - 0.22*80 = 168) */}
            <line x1="56" y1="168" x2="724" y2="168" stroke="rgba(255,255,255,0.28)" strokeWidth="1" strokeDasharray="4 4" />
            <text x="50" y="171" fill="rgba(255,255,255,0.5)" fontSize="8.5" textAnchor="end" fontFamily="monospace">
              0.22
            </text>
            <text x="50" y="106" fill="rgba(255,255,255,0.5)" fontSize="8.5" textAnchor="end" fontFamily="monospace">
              1.0
            </text>

            {/* Deck A full-band presence curve */}
            <path
              d="M 56 102 L 245 103 C 280 104 335 108 390 138 C 445 162 480 167 510 168 L 560 182 L 724 184"
              fill="none"
              stroke="rgba(255,255,255,0.88)"
              strokeWidth="2"
            />
            {/* Deck B full-band presence curve */}
            <path
              d="M 56 184 L 220 183 C 248 180 262 172 270 168 C 315 152 355 148 390 138 C 445 118 490 105 540 102 L 724 102"
              fill="none"
              stroke="#4ade80"
              strokeWidth="2"
            />

            {/* Crossover dot */}
            <circle cx="390" cy="138" r="3.5" fill="#ffffff" />
            <text x="390" y="103" fill="#e9d5ff" fontSize="9" textAnchor="middle" fontFamily="monospace">
              overlap = 24 beats
            </text>
            <text x="266" y="103" fill="rgba(255,255,255,0.65)" fontSize="8.5" textAnchor="end" fontFamily="monospace">
              ov_start (146.3s / 4.1s)
            </text>
            <text x="516" y="103" fill="rgba(255,255,255,0.65)" fontSize="8.5" fontFamily="monospace">
              ov_end
            </text>

            {/* Panel B: Low-band NNLS (35-200 Hz) */}
            <text x="16" y="210" fill="rgba(255,255,255,0.72)" fontSize="9.5" fontFamily="monospace" letterSpacing="1.2">
              LOW-BAND NNLS (35–200 Hz) → BASS SWAP FRACTION
            </text>

            <rect x="56" y="220" width="668" height="68" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.12)" />
            <rect x="270" y="220" width="240" height="68" fill="rgba(168,85,247,0.07)" />

            {/* Bass swap vertical line at 0.50 (x = 390) */}
            <line x1="390" y1="220" x2="390" y2="288" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="396" y="233" fill="#fcd34d" fontSize="9" fontFamily="monospace">
              bass_swap_beat_frac = 0.50
            </text>

            {/* Deck A low band */}
            <path
              d="M 56 232 L 368 233 C 382 234 386 254 390 256 C 396 266 404 282 426 284 L 724 285"
              fill="none"
              stroke="rgba(255,255,255,0.82)"
              strokeWidth="1.8"
            />
            {/* Deck B low band */}
            <path
              d="M 56 285 L 364 284 C 380 282 386 262 390 256 C 396 244 406 234 426 232 L 724 232"
              fill="none"
              stroke="#4ade80"
              strokeWidth="1.8"
            />
            <circle cx="390" cy="256" r="3.5" fill="#f59e0b" />

            {/* X-axis labels */}
            <text x="56" y="304" fill="rgba(255,255,255,0.42)" fontSize="8.8" fontFamily="monospace">
              -45 s
            </text>
            <text x="270" y="304" fill="#c084fc" fontSize="8.8" textAnchor="middle" fontFamily="monospace">
              cue_out_a / cue_in_b
            </text>
            <text x="390" y="304" fill="#fcd34d" fontSize="8.8" textAnchor="middle" fontFamily="monospace">
              crossover (0.50)
            </text>
            <text x="510" y="304" fill="#c084fc" fontSize="8.8" textAnchor="middle" fontFamily="monospace">
              mix_t_ov_end
            </text>
            <text x="724" y="304" fill="rgba(255,255,255,0.42)" fontSize="8.8" textAnchor="end" fontFamily="monospace">
              +45 s
            </text>
          </svg>
          </div>
        ) : (
          <pre className="overflow-x-auto bg-black/60 p-4 font-mono text-[12.5px] leading-relaxed text-emerald-300/90">
            {VERIFIED_V6_TARGET}
          </pre>
        )}
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-white/50">
        <strong className="font-medium text-white/75">Figure 2.</strong> Mining ground-truth human
        transitions without synthetic labels. After 48-dim log-mel + delta-mel FFT alignment
        (MAD-PSR &ge; 4.8), dual-band NNLS over 0.5 s blocks recovers full-band presence curves
        (walking outward from crossover to 0.22 for <code className="text-white/75">cue_out_sec_a</code>,{" "}
        <code className="text-white/75">cue_in_sec_b</code>, and <code className="text-white/75">overlap_beats</code>)
        and the low-band (35–200 Hz) <code className="text-white/75">bass_swap_beat_frac</code>.
        Toggle to inspect the verified 7-key SFT target from <code className="text-white/75">mix4369</code>.
      </figcaption>
    </figure>
  )
}

export function BeatSyncResultsTable() {
  const rows = [
    { id: "T1", pair: "Rush → What A Life", before: "90.0 ms", after: "0.0 ms", note: "True house" },
    { id: "T2", pair: "What A Life → Break Free", before: "90.0 ms", after: "5.8 ms", note: "True house" },
    { id: "T3", pair: "Break Free → DON'T BELIEVE IT", before: "0.0 ms", after: "0.0 ms", note: "True house" },
    { id: "T4", pair: "DON'T BELIEVE IT → Pressure", before: "0.0 ms", after: "0.0 ms", note: "True house" },
    { id: "T5", pair: "Pressure → Nanana", before: "104.5 ms", after: "5.8 ms", note: "True house" },
    { id: "T6", pair: "Nanana → Let Me Love You*", before: "182.9 ms", after: "0.0 ms", note: "100.17 BPM mis-tagged 131.88" },
    { id: "T7", pair: "Let Me Love You* → Miracle Maker", before: "116.1 ms", after: "69.7 ms", note: "off_beat, vocal_clash*" },
  ]

  return (
    <figure className="my-10">
      <div className="overflow-x-auto border border-white/15 bg-black/40" tabIndex={0}>
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-white/15 bg-white/[0.03] text-[11px] uppercase tracking-[0.12em] text-white/55">
              <th className="px-4 py-3 font-medium">Step</th>
              <th className="px-4 py-3 font-medium">Transition</th>
              <th className="px-4 py-3 font-medium">Before Sync</th>
              <th className="px-4 py-3 font-medium">After Sync</th>
              <th className="px-4 py-3 font-medium">Note</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 font-mono text-[12.5px]">
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="px-4 py-2.5 text-white/75">{r.id}</td>
                <td className="px-4 py-2.5 font-sans text-[13px] text-white/90">{r.pair}</td>
                <td className="px-4 py-2.5 text-white/60">{r.before}</td>
                <td className={`px-4 py-2.5 ${r.id === "T7" ? "text-amber-300" : "text-emerald-400"}`}>
                  {r.after}
                </td>
                <td className="px-4 py-2.5 font-sans text-[12.5px] text-white/55">{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-white/50">
        <strong className="font-medium text-white/75">Table 1.</strong> Zero-shot full-song set
        re-rendered with CDJ Beat Sync (19.14 min @ 128.00 BPM). All 5/5 true house transitions
        dropped from 90–183 ms down to 0.0–5.8 ms kick drift. *<em>Let Me Love You</em> is actually
        100.17 BPM but had been mis-tagged in cached crate metadata at 131.88 BPM (4/3 harmonic),
        which motivated adding the kick-flux BPM harmonic guard in the analyzer.
      </figcaption>
    </figure>
  )
}

export function ZeroShotBaselineTable() {
  const rows = [
    {
      split: "Friend Live Set (n = 7)",
      valid: "100%",
      track: "0.0%",
      style: "0.0%",
      cueOut: "33.8 s (15.7%)",
      cueIn: "17.0 s",
      overlap: "29.1 b",
      collapse: "cue_out_a = 168 s, 32b bass_swap (7/7)",
    },
    {
      split: "Held-Out Pro Val (n = 13, 5 unseen sets)",
      valid: "100%",
      track: "23.1%",
      style: "15.4%",
      cueOut: "36.5 s (17.0%)",
      cueIn: "19.6 s",
      overlap: "30.5 b",
      collapse: "32b (13/13), bass_swap (12/13)",
    },
  ]

  return (
    <figure className="my-10">
      <div className="overflow-x-auto border border-white/15 bg-black/40" tabIndex={0}>
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-white/15 bg-white/[0.03] text-[11px] uppercase tracking-[0.12em] text-white/55">
              <th className="px-4 py-3 font-medium">Eval Split</th>
              <th className="px-4 py-3 font-medium">Valid JSON</th>
              <th className="px-4 py-3 font-medium">Next-Track</th>
              <th className="px-4 py-3 font-medium">Style</th>
              <th className="px-4 py-3 font-medium">cue_out_a MAE</th>
              <th className="px-4 py-3 font-medium">cue_in_b MAE</th>
              <th className="px-4 py-3 font-medium">Overlap MAE</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 font-mono text-[12.5px]">
            {rows.map((r) => (
              <tr key={r.split}>
                <td className="px-4 py-3 font-sans text-[13px] text-white/90">
                  <div>{r.split}</div>
                  <div className="mt-0.5 font-mono text-[11px] text-white/45">{r.collapse}</div>
                </td>
                <td className="px-4 py-3 text-emerald-400">{r.valid}</td>
                <td className="px-4 py-3 text-amber-300">{r.track}</td>
                <td className="px-4 py-3 text-amber-300">{r.style}</td>
                <td className="px-4 py-3 text-white/75">{r.cueOut}</td>
                <td className="px-4 py-3 text-white/75">{r.cueIn}</td>
                <td className="px-4 py-3 text-white/75">{r.overlap}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-white/50">
        <strong className="font-medium text-white/75">Table 2.</strong> Zero-shot quantitative
        baseline of base <code className="text-white/75">Inkling-Small</code> (temp = 0.0, fixed
        prompt enum) evaluated against real human DJ ground truth before Stage A SFT. Next-track
        accuracy on held-out pro val (23.1%) was below 25% random chance, and the base policy
        collapsed onto a single 32-beat <code className="text-white/75">bass_swap</code> template.
      </figcaption>
    </figure>
  )
}

export function ExternalBenchmarkTable() {
  const rows = [
    {
      system: "My AI DJ (v6)",
      overall: "TBD",
      beat: "TBD",
      vocal: "TBD",
      bass: "TBD",
      lufs: "TBD",
      dip: "TBD",
      highlight: true,
    },
    {
      system: "Apple Music AutoMix",
      overall: "TBD",
      beat: "TBD",
      vocal: "TBD",
      bass: "TBD",
      lufs: "TBD",
      dip: "TBD",
      highlight: false,
    },
    {
      system: "Spotify",
      overall: "TBD",
      beat: "TBD",
      vocal: "TBD",
      bass: "TBD",
      lufs: "TBD",
      dip: "TBD",
      highlight: false,
    },
  ]

  return (
    <figure className="my-10">
      <div className="overflow-x-auto border border-white/15 bg-black/40" tabIndex={0}>
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-white/15 bg-white/[0.03] text-[11px] uppercase tracking-[0.12em] text-white/55">
              <th className="px-4 py-3 font-medium">System</th>
              <th className="px-4 py-3 font-medium">Overall QA</th>
              <th className="px-4 py-3 font-medium">Beat Lock</th>
              <th className="px-4 py-3 font-medium">Vocal Clash</th>
              <th className="px-4 py-3 font-medium">Bass Clash</th>
              <th className="px-4 py-3 font-medium">LUFS Jump</th>
              <th className="px-4 py-3 font-medium">Energy Dip</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 font-mono text-[12.5px]">
            {rows.map((r) => (
              <tr key={r.system} className={r.highlight ? "bg-emerald-500/[0.06]" : ""}>
                <td className="px-4 py-3 font-sans text-[13px] font-medium text-white">
                  {r.system}
                </td>
                <td className="px-4 py-3 text-white/55">{r.overall}</td>
                <td className="px-4 py-3 text-white/55">{r.beat}</td>
                <td className="px-4 py-3 text-white/55">{r.vocal}</td>
                <td className="px-4 py-3 text-white/55">{r.bass}</td>
                <td className="px-4 py-3 text-white/55">{r.lufs}</td>
                <td className="px-4 py-3 text-white/55">{r.dip}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-white/50">
        <strong className="font-medium text-white/75">Table 3.</strong> Head-to-head comparison: My
        AI DJ vs. Apple Music AutoMix vs. Spotify. All systems are evaluated through the exact same
        single-mix DSP and psychoacoustic scorer on final stereo output.
      </figcaption>
    </figure>
  )
}
