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
          aria-label="Full-song audio-native architecture separating deterministic CDJ-3000 hardware from learned human DJ taste"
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
            off_beat exempted on beat_sync=false only when kick-flux is absent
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
        <strong className="font-medium text-white/75">Figure 1.</strong> The full-song
        policy&apos;s hardware vs. taste split. Full-song audio and objective Rekordbox metadata
        feed{" "}
        <code className="text-white/75">Inkling-Small</code> directly with zero MIR section labels
        and zero post-hoc cue overrides. Deterministic DSP owns sub-15 ms Beat Sync and 6-stem
        rendering; Stage A learns human DJ phrasing from 200 mined mixes, and Stage B refines CDJ
        execution tools against physics-only audio QA.
      </figcaption>
    </figure>
  )
}

export function ActionSpaceTable() {
  const rows = [
    {
      stage: "Stage A · Taste",
      group: "Track & Cues",
      params: "next_track_id, cue_out_sec_a, cue_in_sec_b",
      role: "Selects the next track and exact mix-out / mix-in timestamps in seconds.",
      accent: "text-purple-300",
    },
    {
      stage: "Stage A · Taste",
      group: "Phrasing & Style",
      params: "overlap_beats (4–96), transition_style, bass_swap_beat_frac (0.1–0.9)",
      role: "Sets overlap length, style (quick_cut, bass_swap, filter_sweep, long_blend), and bass handoff.",
      accent: "text-purple-300",
    },
    {
      stage: "Stage A · Taste",
      group: "Hardware Lock",
      params: "beat_sync (bool)",
      role: "Engages sub-15 ms kick phase-locking or disables it for freeform vocal drops.",
      accent: "text-purple-300",
    },
    {
      stage: "Stage B · CDJ Tools",
      group: "6-Stem Crossfades",
      params: "hat_morph_end_frac, clap_morph_*, harmony_*, vocal_entry_b_start_frac",
      role: "Parametric stem entry/exit curves for stem_strip_blend and standard_blend.",
      accent: "text-emerald-300",
    },
    {
      stage: "Stage B · CDJ Tools",
      group: "Loops & Teases",
      params: "loop_a_beats (0–32), loop_a_tighten, tease_b_beats (0–16), hold_a_stem",
      role: "Beat-exact loops, tightening buildups, incoming teases, and held vocal/harmony stems.",
      accent: "text-emerald-300",
    },
    {
      stage: "Stage B · CDJ Tools",
      group: "Mix & Exit FX",
      params: "exit_fx (hpf_sweep, echo_out, hpf_echo_out), trim_b_db (-3..+4 dB), blend_curve",
      role: "Beat-windowed filter/echo exits, deck trim matching, and transition energy contour.",
      accent: "text-emerald-300",
    },
  ]

  return (
    <figure className="my-10">
      <div className="overflow-x-auto border border-white/15 bg-black/40" tabIndex={0}>
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-white/15 bg-white/[0.03] text-[11px] uppercase tracking-[0.12em] text-white/55">
              <th className="px-4 py-3 font-medium">Stage</th>
              <th className="px-4 py-3 font-medium">Group</th>
              <th className="px-4 py-3 font-medium">Parameters</th>
              <th className="px-4 py-3 font-medium">Role</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-[12.5px]">
            {rows.map((r) => (
              <tr key={r.group}>
                <td className={`whitespace-nowrap px-4 py-3 font-mono text-[11.5px] ${r.accent}`}>
                  {r.stage}
                </td>
                <td className="whitespace-nowrap px-4 py-3 font-medium text-white/90">{r.group}</td>
                <td className="px-4 py-3 font-mono text-[11.5px] leading-relaxed text-white/75">
                  {r.params}
                </td>
                <td className="px-4 py-3 leading-relaxed text-white/60">{r.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-white/50">
        <strong className="font-medium text-white/75">Table 1.</strong> Two-tier action space of
        the two-stage policy. Stage A stays compact (7 keys in seconds) to isolate track selection
        and human phrasing; Stage B maps cues onto the beat grid and unlocks the full{" "}
        <code className="text-white/75">RenderSpec</code> CDJ toolset.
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
        <strong className="font-medium text-white/75">Figure 3.</strong> Mining ground-truth human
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

const RMS_PANELS = [
  {
    id: "T1",
    title: "Rush → What A Life",
    stats: "pre -18.7 dB · min -18.6 dB (vs floor +0.0 dB) · post -13.5 dB",
    pre: -18.7,
    post: -13.5,
    highlight: false,
    pts: [
      [-7.8, -16.0], [-6.5, -19.5], [-5.0, -20.0], [-3.0, -17.5], [-1.0, -18.8], [-0.4, -21.2],
      [0.0, -19.0], [0.8, -15.0], [3.0, -15.3], [6.0, -15.1], [9.5, -15.2], [13.2, -14.8],
      [14.5, -18.6], [15.3, -14.8], [16.5, -13.4], [19.5, -13.6], [23.0, -13.9],
    ],
  },
  {
    id: "T2",
    title: "What A Life → Break Free",
    stats: "pre -16.1 dB · min -17.5 dB (vs floor -0.9 dB) · post -16.6 dB",
    pre: -16.1,
    post: -16.6,
    highlight: false,
    pts: [
      [-7.8, -16.2], [-6.5, -14.3], [-3.0, -14.5], [-1.8, -21.5], [-1.0, -25.8], [-0.2, -18.2],
      [0.5, -13.6], [3.5, -13.2], [7.0, -13.7], [8.0, -17.0], [10.5, -17.4], [13.5, -16.4],
      [15.5, -16.3], [18.5, -15.2], [20.5, -22.8], [21.2, -25.2], [23.0, -22.4],
    ],
  },
  {
    id: "T3",
    title: "Break Free → DON'T BELIEVE IT",
    stats: "pre -16.1 dB · min -26.3 dB (vs floor -4.6 dB) · post -21.8 dB",
    pre: -16.1,
    post: -21.8,
    highlight: true,
    pts: [
      [-7.8, -14.0], [-3.3, -14.1], [-2.0, -21.5], [-1.3, -24.4], [-0.4, -20.5], [1.0, -21.0],
      [1.8, -25.8], [2.6, -25.8], [3.6, -20.2], [4.8, -21.3], [5.7, -25.2], [6.6, -23.0],
      [7.6, -15.2], [10.5, -13.7], [13.0, -14.8], [14.8, -16.8], [15.8, -22.6], [18.2, -21.3],
      [19.8, -23.4], [21.5, -21.0], [23.0, -20.8],
    ],
  },
  {
    id: "T4",
    title: "DON'T BELIEVE IT → Nanana",
    stats: "pre -14.0 dB · min -18.0 dB (vs floor -1.7 dB) · post -16.4 dB",
    pre: -14.0,
    post: -16.4,
    highlight: false,
    pts: [
      [-7.8, -14.2], [-3.0, -13.9], [-0.5, -14.7], [0.2, -15.6], [2.5, -14.2], [5.0, -15.7],
      [7.2, -14.3], [8.3, -17.0], [11.5, -17.2], [14.0, -17.8], [16.5, -17.5], [19.5, -16.1],
      [23.0, -15.2],
    ],
  },
  {
    id: "T5",
    title: "Nanana → Pressure",
    stats: "pre -15.3 dB · min -30.7 dB (vs floor -15.5 dB) · post -14.0 dB",
    pre: -15.3,
    post: -14.0,
    highlight: true,
    pts: [
      [-7.8, -15.0], [-4.5, -14.8], [-1.3, -14.4], [-0.3, -23.8], [2.5, -24.5], [5.0, -25.4],
      [6.8, -24.2], [8.0, -25.8], [10.8, -22.1], [13.4, -23.4], [14.2, -16.2], [15.2, -14.0],
      [19.0, -14.2], [23.0, -14.3],
    ],
  },
  {
    id: "T6",
    title: "Pressure → Under Control",
    stats: "pre -15.3 dB · min -30.8 dB (vs floor -0.5 dB) · post -30.2 dB",
    pre: -15.3,
    post: -30.2,
    highlight: false,
    pts: [
      [-7.8, -15.3], [-4.5, -15.0], [-1.0, -16.3], [0.8, -14.9], [5.0, -15.1], [10.5, -15.5],
      [13.0, -15.7], [13.8, -20.5], [14.3, -30.8], [16.5, -30.2], [20.0, -30.2], [23.0, -30.2],
    ],
  },
  {
    id: "T7",
    title: "Under Control → Clarity",
    stats: "pre -16.9 dB · min -27.1 dB (vs floor -5.5 dB) · post -21.7 dB",
    pre: -16.9,
    post: -21.7,
    highlight: false,
    pts: [
      [-7.8, -17.8], [-5.0, -16.8], [-1.0, -16.6], [1.2, -19.8], [3.0, -22.6], [4.2, -18.2],
      [6.8, -25.0], [8.0, -19.5], [9.8, -26.0], [11.6, -18.5], [14.4, -24.8], [17.5, -21.1],
      [21.6, -24.2], [23.0, -17.0],
    ],
  },
] as const

export function EnergyContinuityDiagram() {
  const left = 48
  const right = 720
  const plotW = right - left
  const panelH = 74
  const gap = 22
  const topPad = 36
  const totalH = topPad + RMS_PANELS.length * (panelH + gap) + 18

  const xOf = (s: number) => left + ((s + 8) / 31) * plotW
  const yOf = (db: number, y0: number) => {
    const clamped = Math.max(-32, Math.min(-8, db))
    return y0 + ((-8 - clamped) / 24) * panelH
  }

  return (
    <figure className="my-10">
      <div className="overflow-x-auto border border-white/15 bg-black/50 p-4 sm:p-6" tabIndex={0}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5 font-mono text-[11px] text-white/55">
          <span className="uppercase tracking-[0.14em]">
            7-Transition Broadband RMS Profiles · v5.2 GRPO Set (dBFS)
          </span>
          <div className="flex flex-wrap items-center gap-4 text-[10.5px]">
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-0.5 w-3 bg-sky-400" />
              RMS dBFS
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-3 bg-amber-400/20 border border-amber-400/40" />
              Overlap (0–15 s)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-0.5 w-3 border-t border-dashed border-emerald-400" />
              Pre RMS
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-0.5 w-3 border-t border-dotted border-rose-400" />
              Post RMS
            </span>
          </div>
        </div>

        <svg
          viewBox={`0 0 740 ${totalH}`}
          className="block h-auto w-full min-w-[600px]"
          role="img"
          aria-label="Seven-transition broadband RMS dBFS profiles showing pre-transition, overlap window, and post-transition energy levels, including vocal spotlight dips in T3 and T5"
        >
          {RMS_PANELS.map((p, idx) => {
            const y0 = topPad + idx * (panelH + gap)
            const pathD = p.pts
              .map(([t, db], i) => `${i === 0 ? "M" : "L"} ${xOf(t).toFixed(1)} ${yOf(db, y0).toFixed(1)}`)
              .join(" ")
            const ovX = xOf(0)
            const ovW = xOf(15) - xOf(0)

            return (
              <g key={p.id}>
                <text
                  x={left}
                  y={y0 - 6}
                  fill={p.highlight ? "#fcd34d" : "rgba(255,255,255,0.85)"}
                  fontSize="9.8"
                  fontWeight="600"
                  fontFamily="monospace"
                >
                  {p.id}: {p.title}
                </text>
                <text
                  x={right}
                  y={y0 - 6}
                  fill="rgba(255,255,255,0.48)"
                  fontSize="8.8"
                  textAnchor="end"
                  fontFamily="monospace"
                >
                  {p.stats}
                </text>

                <rect
                  x={left}
                  y={y0}
                  width={plotW}
                  height={panelH}
                  fill="rgba(255,255,255,0.02)"
                  stroke={p.highlight ? "rgba(251,191,36,0.35)" : "rgba(255,255,255,0.12)"}
                />

                {/* Overlap window 0..15s */}
                <rect x={ovX} y={y0} width={ovW} height={panelH} fill="rgba(251,191,36,0.10)" />

                {/* Y gridlines (-10, -16, -22, -28) */}
                {[-10, -16, -22, -28].map((db) => {
                  const gy = yOf(db, y0)
                  return (
                    <g key={db}>
                      <line x1={left} y1={gy} x2={right} y2={gy} stroke="rgba(255,255,255,0.05)" />
                      <text
                        x={left - 6}
                        y={gy + 3}
                        fill="rgba(255,255,255,0.38)"
                        fontSize="8"
                        textAnchor="end"
                        fontFamily="monospace"
                      >
                        {db}
                      </text>
                    </g>
                  )
                })}

                {/* Pre & Post RMS reference lines */}
                <line
                  x1={left}
                  y1={yOf(p.pre, y0)}
                  x2={right}
                  y2={yOf(p.pre, y0)}
                  stroke="#34d399"
                  strokeOpacity="0.7"
                  strokeWidth="1"
                  strokeDasharray="4 3"
                />
                {p.post > -32 && (
                  <line
                    x1={left}
                    y1={yOf(p.post, y0)}
                    x2={right}
                    y2={yOf(p.post, y0)}
                    stroke="#fb7185"
                    strokeOpacity="0.7"
                    strokeWidth="1"
                    strokeDasharray="2 3"
                  />
                )}

                {/* RMS curve */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={p.highlight ? "#fbbf24" : "#38bdf8"}
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </g>
            )
          })}

          {/* Bottom X-axis ticks */}
          {[-5, 0, 5, 10, 15, 20].map((s) => (
            <text
              key={s}
              x={xOf(s)}
              y={totalH - 6}
              fill="rgba(255,255,255,0.45)"
              fontSize="8.8"
              textAnchor="middle"
              fontFamily="monospace"
            >
              {s === 0 ? "0 s" : s}
            </text>
          ))}
          <text
            x={(left + right) / 2}
            y={14}
            fill="rgba(255,255,255,0.45)"
            fontSize="9"
            textAnchor="middle"
            fontFamily="monospace"
          >
            Seconds relative to transition start (shaded = 0–15 s overlap window)
          </text>
        </svg>
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-white/50">
        <strong className="font-medium text-white/75">Figure 2.</strong> Broadband RMS energy
        continuity across all seven 32-beat (15 s) transitions of the <code className="text-white/75">v5.2</code>{" "}
        8 s-clip GRPO set (11.94 min @ 128 BPM, which chose a different track order from T4 onward
        than the full-song zero-shot run in Table 2). Clean energy handoffs (
        <code className="text-white/75">T1</code>, <code className="text-white/75">T2</code>,{" "}
        <code className="text-white/75">T4</code>) hold within 0–1.7 dB of the pre/post floor,
        whereas intentional vocal spotlights and bridges (<code className="text-white/75">T3</code>,{" "}
        <code className="text-white/75">T5</code>, highlighted in amber) dip 4.6–15.5 dB on raw
        broadband RMS without sounding like an empty crossfade hole (curves show smoothed RMS
        envelopes; header stats report raw 0.5 s frame minima).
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
              <th className="px-4 py-3 font-medium">Run Flags</th>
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
        <strong className="font-medium text-white/75">Table 2.</strong> Zero-shot full-song set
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
      split: "Zero-Shot · Friend Live Set (n = 7)",
      valid: "100%",
      track: "0.0%",
      style: "0.0%",
      cueOut: "33.8 s (15.7%)",
      cueIn: "17.0 s",
      overlap: "29.1 b",
      collapse: "cue_out_a = 168 s, 32b bass_swap (7/7)",
      pending: false,
    },
    {
      split: "Zero-Shot · Held-Out Pro Val (n = 13)",
      valid: "100%",
      track: "23.1%",
      style: "15.4%",
      cueOut: "36.5 s (17.0%)",
      cueIn: "19.6 s",
      overlap: "30.5 b",
      collapse: "5 unseen sets · 32b (13/13), bass_swap (12/13)",
      pending: false,
    },
    {
      split: "Stage A SFT · Val & Friend Splits",
      valid: "TBD",
      track: "TBD",
      style: "TBD",
      cueOut: "TBD",
      cueIn: "TBD",
      overlap: "TBD",
      collapse: "Paused at step 20/72 (train CE 0.6557 → 0.2998 vs. 0.6792 Ep-0 val) before Epoch 1 eval",
      pending: true,
    },
    {
      split: "Stage B GRPO · Val & Friend Splits",
      valid: "TBD",
      track: "TBD",
      style: "TBD",
      cueOut: "TBD",
      cueIn: "TBD",
      overlap: "TBD",
      collapse: "Planned after Stage A Epoch 1 + curated RenderSpec tool warmup",
      pending: true,
    },
  ]

  return (
    <figure className="my-10">
      <div className="overflow-x-auto border border-white/15 bg-black/40" tabIndex={0}>
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-white/15 bg-white/[0.03] text-[11px] uppercase tracking-[0.12em] text-white/55">
              <th className="px-4 py-3 font-medium">Checkpoint &amp; Eval Split</th>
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
              <tr key={r.split} className={r.pending ? "bg-white/[0.015]" : undefined}>
                <td className="px-4 py-3 font-sans text-[13px] text-white/90">
                  <div>{r.split}</div>
                  <div className="mt-0.5 font-mono text-[11px] text-white/45">{r.collapse}</div>
                </td>
                <td className={`px-4 py-3 ${r.pending ? "text-white/35" : "text-emerald-400"}`}>
                  {r.valid}
                </td>
                <td className={`px-4 py-3 ${r.pending ? "text-white/35" : "text-amber-300"}`}>
                  {r.track}
                </td>
                <td className={`px-4 py-3 ${r.pending ? "text-white/35" : "text-amber-300"}`}>
                  {r.style}
                </td>
                <td className={`px-4 py-3 ${r.pending ? "text-white/35" : "text-white/75"}`}>
                  {r.cueOut}
                </td>
                <td className={`px-4 py-3 ${r.pending ? "text-white/35" : "text-white/75"}`}>
                  {r.cueIn}
                </td>
                <td className={`px-4 py-3 ${r.pending ? "text-white/35" : "text-white/75"}`}>
                  {r.overlap}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-white/50">
        <strong className="font-medium text-white/75">Table 3.</strong> Quantitative real-DJ
        benchmark table comparing base <code className="text-white/75">Inkling-Small</code>{" "}
        zero-shot (temp = 0.0, neutral 7-key prompt enum) against the queued Stage A SFT and Stage B
        GRPO checkpoints on the same <code className="text-white/75">n = 13</code> held-out pro val
        (7.7% per transition) and <code className="text-white/75">n = 7</code> friend-live splits.
        Zero-shot next-track accuracy on pro val (23.1%) sits at 25% random chance, with
        deterministic collapse onto 32-beat <code className="text-white/75">bass_swap</code>.
      </figcaption>
    </figure>
  )
}

const STAGE_A_LOSS: [number, number][] = [
  [1, 0.6557], [2, 0.7238], [3, 0.6906], [4, 0.6395], [5, 0.6810],
  [6, 0.6388], [7, 0.6371], [8, 0.5833], [9, 0.5295], [10, 0.4746],
  [11, 0.4122], [12, 0.3887], [13, 0.3456], [14, 0.3361], [15, 0.2899],
  [16, 0.3013], [17, 0.3348], [18, 0.3356], [19, 0.3176], [20, 0.2998],
]

export function StageATrainingCurveDiagram() {
  const left = 50
  const right = 430
  const top = 36
  const bottom = 196
  const plotW = right - left
  const plotH = bottom - top

  const xOf = (step: number) => left + ((step - 1) / 19) * plotW
  const yOf = (loss: number) => top + ((0.8 - loss) / 0.6) * plotH

  const lossPath = STAGE_A_LOSS.map(
    ([s, l], i) => `${i === 0 ? "M" : "L"} ${xOf(s).toFixed(1)} ${yOf(l).toFixed(1)}`
  ).join(" ")

  const areaPath = `${lossPath} L ${xOf(20).toFixed(1)} ${bottom} L ${xOf(1).toFixed(1)} ${bottom} Z`

  const econBars = [
    { label: "5-song (4 cand.)", tok: "~32k tok/ex", cost: "~$10 / 20 steps", pct: 100, color: "#a78bfa", note: "Track selection + cues" },
    { label: "3-song (2 cand.)", tok: "~16k tok/ex", cost: "~$5.40 / epoch", pct: 50, color: "#38bdf8", note: "2x cheaper selection" },
    { label: "2-song pair", tok: "~11k tok/ex", cost: "~$3.60 / epoch", pct: 34, color: "#34d399", note: "Cue timing & style only" },
  ]

  return (
    <figure className="my-10">
      <div className="overflow-x-auto border border-white/15 bg-black/50 p-4 sm:p-6" tabIndex={0}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5 font-mono text-[11px] text-white/55">
          <span className="uppercase tracking-[0.14em]">
            Stage A Full-Song SFT Dynamics &amp; Context Economics
          </span>
          <span className="text-emerald-400">
            Train CE 0.6557 → 0.2998 (−54.3% in 20 steps · Ep-0 Val CE 0.6792)
          </span>
        </div>

        <svg
          viewBox="0 0 740 232"
          className="block h-auto w-full min-w-[620px]"
          role="img"
          aria-label="Stage A full-song SFT train cross-entropy loss curve dropping from 0.6557 at step 1 to 0.2998 at step 20 against a 0.6792 epoch-0 validation baseline alongside token economics comparison for 5-song, 3-song, and 2-song context modes"
        >
          {/* Left panel title */}
          <text x={left} y="18" fill="rgba(255,255,255,0.72)" fontSize="9.5" fontFamily="monospace">
            ASSISTANT-ONLY TRAIN CE (LORA RANK 32, BS 8, ~5.1–5.5M TOK)
          </text>

          {/* Plot box */}
          <rect x={left} y={top} width={plotW} height={plotH} fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.12)" />

          {/* Horizontal gridlines */}
          {[0.8, 0.6, 0.4, 0.2].map((v) => {
            const gy = yOf(v)
            return (
              <g key={v}>
                <line x1={left} y1={gy} x2={right} y2={gy} stroke="rgba(255,255,255,0.06)" />
                <text x={left - 8} y={gy + 3} fill="rgba(255,255,255,0.42)" fontSize="8.5" textAnchor="end" fontFamily="monospace">
                  {v.toFixed(1)}
                </text>
              </g>
            )
          })}

          {/* Epoch-0 Val CE baseline */}
          <line
            x1={left}
            y1={yOf(0.6792)}
            x2={right}
            y2={yOf(0.6792)}
            stroke="#fbbf24"
            strokeOpacity="0.8"
            strokeWidth="1.1"
            strokeDasharray="4 3"
          />
          <text x={right - 4} y={yOf(0.6792) - 5} fill="#fcd34d" fontSize="8.3" textAnchor="end" fontFamily="monospace">
            Epoch-0 Val CE: 0.6792
          </text>

          {/* Area fill + loss curve */}
          <path d={areaPath} fill="rgba(52,211,153,0.10)" />
          <path d={lossPath} fill="none" stroke="#34d399" strokeWidth="2" strokeLinejoin="round" />

          {/* Step dots */}
          {STAGE_A_LOSS.map(([s, l]) => (
            <circle
              key={s}
              cx={xOf(s)}
              cy={yOf(l)}
              r={s === 20 ? 3.5 : 2}
              fill={s === 20 ? "#6ee7b7" : "#34d399"}
            />
          ))}

          {/* Step 20 callout */}
          <text x={xOf(20) - 6} y={yOf(0.2998) + 15} fill="#6ee7b7" fontSize="8.5" textAnchor="end" fontFamily="monospace">
            Step 20: 0.2998 (billing pause)
          </text>

          {/* X-axis ticks */}
          {[1, 5, 10, 15, 20].map((s) => (
            <text key={s} x={xOf(s)} y={bottom + 14} fill="rgba(255,255,255,0.45)" fontSize="8.5" textAnchor="middle" fontFamily="monospace">
              {s}
            </text>
          ))}
          <text x={(left + right) / 2} y={bottom + 28} fill="rgba(255,255,255,0.45)" fontSize="8.8" textAnchor="middle" fontFamily="monospace">
            Gradient Step (5 full songs / example · ~255k tok/step)
          </text>

          {/* Vertical divider */}
          <line x1="454" y1="20" x2="454" y2="216" stroke="rgba(255,255,255,0.1)" />

          {/* Right panel: Token economics */}
          <text x="472" y="18" fill="rgba(255,255,255,0.72)" fontSize="9.5" fontFamily="monospace">
            FULL-SONG CONTEXT MODES
          </text>

          {econBars.map((b, idx) => {
            const by = 46 + idx * 58
            const maxBarW = 248
            const barW = (b.pct / 100) * maxBarW
            return (
              <g key={b.label}>
                <text x="472" y={by} fill="rgba(255,255,255,0.88)" fontSize="9.8" fontWeight="600" fontFamily="monospace">
                  {b.label}
                </text>
                <text x="720" y={by} fill="rgba(255,255,255,0.52)" fontSize="8.8" textAnchor="end" fontFamily="monospace">
                  {b.cost}
                </text>
                <rect x="472" y={by + 7} width={maxBarW} height="12" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.10)" />
                <rect x="472" y={by + 7} width={barW} height="12" fill={b.color} fillOpacity="0.65" />
                <text x="472" y={by + 31} fill="rgba(255,255,255,0.5)" fontSize="8.4" fontFamily="monospace">
                  {b.tok} · {b.note}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-white/50">
        <strong className="font-medium text-white/75">Figure 4.</strong> Verified Stage A full-song
        SFT train CE curve (steps 1–20 on <code className="text-white/75">186</code> mined
        transitions: <code className="text-white/75">0.6557 → 0.2998</code>, plotted against the{" "}
        <code className="text-white/75">0.6792</code> epoch-0 held-out val CE baseline) alongside
        full-song token economics. Training paused at step 20/72 (~5.1–5.5M tokens) on Tinker
        billing before Epoch 1 checkpoint eval; resuming with 2-song pair epochs (cue timing and
        style) plus 3-song candidate epochs (track selection) cuts per-epoch cost by 2–3×.
      </figcaption>
    </figure>
  )
}

export function StageBVerifierTable() {
  const rows = [
    { check: "off_beat", threshold: "beat_drift_ms > 45 ms", penalty: "-0.35", note: "Active when beat_sync = true; planned Stage B kick-flux gate restricts beat_sync = false exemption to beatless/vocal drops." },
    { check: "vocal_clash", threshold: "vocal_clash_ratio > 0.25", penalty: "-0.25", note: "Detects simultaneous lead vocals across Deck A and Deck B." },
    { check: "clipping", threshold: "peak > -0.15 dBFS or > 8 samples", penalty: "-0.25", note: "Hard digital ceiling protection on summed output." },
    { check: "lufs_jump", threshold: "lufs_jump_db > 3.5 dB", penalty: "-0.20", note: "Prevents abrupt perceived loudness jumps across the handoff." },
    { check: "bass_clash", threshold: "low_band_excess_db > 1.6 dB", penalty: "-0.20", note: "Catches doubled sub-250 Hz low end without a clean bass swap." },
    { check: "sudden_jump", threshold: "max_step_rms_db > 4.5 dB", penalty: "-0.20", note: "Flags jarring 0.5 s energy spikes." },
    { check: "excessive_stretch", threshold: "tempo_stretch_pct > 8.0%", penalty: "-0.20", note: "Limits WSOLA time-stretching artifacts." },
    { check: "harmonic / dual_drum", threshold: "chroma dissonance / dual-drum onset", penalty: "-0.20 ea", note: "Deterministic checks catching dissonant harmony overlap or unstripped dual drums." },
    { check: "drum_clash", threshold: "drum_clash_ratio > 1.38x", penalty: "-0.15", note: "Onset-flux clash across mid/high percussion bands." },
    { check: "energy_dip", threshold: "mid_transition_dip_db > 5.5 dB", penalty: "-0.15", note: "Bypassed on quick_cut / dip_to_breakdown; vocal-aware upgrade planned." },
    { check: "phrase / Camelot", threshold: "off-phrase or Camelot dist > 2", penalty: "-0.10 ea", note: "Soft phrase-alignment and harmonic compatibility penalty (0.02/step above 2)." },
  ]

  return (
    <figure className="my-10">
      <div className="overflow-x-auto border border-white/15 bg-black/40" tabIndex={0}>
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-white/15 bg-white/[0.03] text-[11px] uppercase tracking-[0.12em] text-white/55">
              <th className="px-4 py-3 font-medium">Defect Check</th>
              <th className="px-4 py-3 font-medium">Trigger Threshold</th>
              <th className="px-4 py-3 font-medium">Penalty</th>
              <th className="px-4 py-3 font-medium">Role in Stage B Verifier</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {rows.map((r) => (
              <tr key={r.check}>
                <td className="whitespace-nowrap px-4 py-2.5 font-mono text-[12px] text-white/90">
                  {r.check}
                </td>
                <td className="whitespace-nowrap px-4 py-2.5 font-mono text-[12px] text-white/65">
                  {r.threshold}
                </td>
                <td className="whitespace-nowrap px-4 py-2.5 font-mono text-[12px] text-rose-300">
                  {r.penalty}
                </td>
                <td className="px-4 py-2.5 text-[12.5px] leading-snug text-white/65">{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-white/50">
        <strong className="font-medium text-white/75">Table 4.</strong> Deterministic Stage B audio
        QA verifier specification. Every rendered rollout starts at 1.0 (clamped to [0, 1]) and
        deducts only objective DSP and psychoacoustic penalties.
      </figcaption>
    </figure>
  )
}

export function ExternalBenchmarkTable() {
  const rows = [
    {
      criterion: "Phrase Matching & Cueing",
      apple: "None (plays tracks near full length; outro-to-intro only)",
      spotify: "None (plays tracks near full length; outro-to-intro / voice-break)",
      ours: "Full-song phrase-aware cueing (4–96 beat overlaps, drop/breakdown cuts)",
      measured: "TBD",
    },
    {
      criterion: "Tempo & Beat Sync (Kick Drift)",
      apple: "Tempo/beat transition on select pairs (measured drift TBD)",
      spotify: "Fixed crossfade / limited tempo match (measured drift TBD)",
      ours: "WSOLA + sub-160 Hz kick phase-lock (0.0–5.8 ms on 5/5 true house)",
      measured: "0.0–5.8 ms*",
    },
    {
      criterion: "Stem Separation & Clash Control",
      apple: "Full-mix crossfade / EQ blend (no per-stem stripping)",
      spotify: "Full-mix crossfade (no per-stem stripping)",
      ours: "6-stem htdemucs + 3-band drum split (vocal, bass, drum clash gated)",
      measured: "TBD",
    },
    {
      criterion: "Transition Diversity & CDJ Tools",
      apple: "Automated blend only",
      spotify: "Crossfade / AI DJ commentary",
      ours: "quick_cut, bass_swap, filter_sweep, long_blend, loops, teases, exit FX",
      measured: "TBD",
    },
    {
      criterion: "Loudness & Energy Continuity",
      apple: "Sound Check normalization (overlap LUFS / dip TBD)",
      spotify: "Loudness normalization (overlap LUFS / dip TBD)",
      ours: "LUFS jump < 3.5 dB, clipping < -0.15 dBFS, vocal-aware energy check",
      measured: "6/7 < 1.2 dB*",
    },
    {
      criterion: "Same-Crate DSP QA Score (0–1)",
      apple: "TBD",
      spotify: "TBD",
      ours: "TBD (queued post Stage A/B)",
      measured: "TBD",
    },
  ]

  return (
    <figure className="my-10">
      <div className="overflow-x-auto border border-white/15 bg-black/40" tabIndex={0}>
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-white/15 bg-white/[0.03] text-[11px] uppercase tracking-[0.12em] text-white/55">
              <th className="px-4 py-3 font-medium">Criterion</th>
              <th className="px-4 py-3 font-medium">Apple Music AutoMix</th>
              <th className="px-4 py-3 font-medium">Spotify DJ / Automix</th>
              <th className="px-4 py-3 font-medium">My AI DJ</th>
              <th className="px-4 py-3 font-medium">Verified Metric</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {rows.map((r) => (
              <tr key={r.criterion}>
                <td className="whitespace-nowrap px-4 py-3 font-medium text-white/90">
                  {r.criterion}
                </td>
                <td className="px-4 py-3 text-[12.5px] leading-snug text-white/55">{r.apple}</td>
                <td className="px-4 py-3 text-[12.5px] leading-snug text-white/55">{r.spotify}</td>
                <td className="px-4 py-3 text-[12.5px] leading-snug text-emerald-300/90">
                  {r.ours}
                </td>
                <td
                  className={`whitespace-nowrap px-4 py-3 font-mono text-[12px] ${
                    r.measured === "TBD" ? "text-white/35" : "text-emerald-400"
                  }`}
                >
                  {r.measured}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-white/50">
        <strong className="font-medium text-white/75">Table 5.</strong> Comparative benchmark
        protocol against consumer streaming DJ features (Apple Music AutoMix and Spotify DJ /
        Automix) across phrase matching, tempo and beat lock, stem clash control, and overall mix
        quality. *Measured on the full-song zero-shot + Beat Sync set (Table 2); head-to-head
        line-in captures of Apple Music AutoMix and Spotify on the exact same test crate are queued
        to populate all <code className="text-white/75">TBD</code> cells under the identical
        deterministic DSP verifier.
      </figcaption>
    </figure>
  )
}
