"use client"

import { useState, type ReactNode } from "react"

const INK = "#ffffff"
const MUTED = "rgba(255,255,255,0.55)"
const FAINT = "rgba(255,255,255,0.38)"
const LINE = "rgba(255,255,255,0.32)"
const GRID = "rgba(255,255,255,0.07)"
const TINT = "rgba(255,255,255,0.035)"
const ACCENT = "#8fb4ff"

function Figure({
  label,
  title,
  aside,
  caption,
  children,
}: {
  label: string
  title: string
  aside?: ReactNode
  caption: ReactNode
  children: ReactNode
}) {
  return (
    <figure className="my-10">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="text-[13px] font-medium text-white/90">{title}</div>
        {aside}
      </div>
      {children}
      <figcaption className="mt-3 text-[13px] leading-relaxed text-white/50">
        <span className="font-medium text-white/80">{label}.</span> {caption}
      </figcaption>
    </figure>
  )
}

function Tabs<T extends string>({ value, options, onChange }: { value: T; options: { id: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <div role="group" className="flex border border-white/15 p-0.5">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
          className={`cursor-pointer px-2.5 py-1 text-[12px] transition-colors ${value === o.id ? "bg-white/12 text-white" : "text-white/50 hover:text-white/80"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

function Swatch({ dashed, color, label }: { dashed?: boolean; color: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5 text-[12px] text-white/55">
      <svg width="16" height="6" aria-hidden="true">
        <line x1="0" y1="3" x2="16" y2="3" stroke={color} strokeWidth="1.75" strokeDasharray={dashed ? "3 2" : undefined} />
      </svg>
      {label}
    </span>
  )
}

function Node({ x, y, w, h, title, lines, accent }: { x: number; y: number; w: number; h: number; title: string; lines: string[]; accent?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="3" fill="#000" stroke={accent ? ACCENT : LINE} />
      <text x={x + 12} y={y + 21} fill={INK} fontSize="12.5" fontWeight="500">{title}</text>
      {lines.map((l, i) => (
        <text key={l} x={x + 12} y={y + 38 + i * 15} fill={accent && i === lines.length - 1 ? ACCENT : MUTED} fontSize="11">{l}</text>
      ))}
    </g>
  )
}

function Region({ y, h, title, note }: { y: number; h: number; title: string; note: string }) {
  return (
    <g>
      <rect x="16" y={y} width="720" height={h} rx="4" fill={TINT} />
      <text x="32" y={y + 22} fill="rgba(255,255,255,0.75)" fontSize="11.5" fontWeight="500">{title}</text>
      <text x="720" y={y + 22} textAnchor="end" fill={FAINT} fontSize="11">{note}</text>
    </g>
  )
}

export function ArchitectureDiagram() {
  return (
    <Figure
      label="Figure 1"
      title="v6 architecture: separating CDJ hardware from human DJ taste"
      caption={
        <>
          The policy sees only objective Rekordbox metadata and full-song <code>DmelChunk</code> audio (zero MIR section labels, zero post-hoc cue overrides). Stage A trains full-song SFT on 200 mined real human DJ transitions; Stage B runs physics-only GRPO against deterministic rendered-audio QA to learn CDJ execution tools.
        </>
      }
    >
      <div tabIndex={0} className="overflow-x-auto outline-none focus-visible:ring-1 focus-visible:ring-white/40">
        <svg
          viewBox="0 0 776 404"
          className="h-auto w-full min-w-[600px]"
          role="img"
          aria-label="v6 architecture separating full-song audio-native planning from deterministic CDJ hardware and two-stage training"
        >
          <defs>
            <marker id="jd-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="rgba(255,255,255,0.5)" />
            </marker>
            <marker id="jd-arrow-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill={ACCENT} />
            </marker>
          </defs>

          <Region y={4} h={120} title="Policy · full-song audio-native LoRA" note="probabilistic · ears and taste" />
          <Node x={32} y={42} w={194} h={68} title="Rekordbox metadata" lines={["BPM · Camelot key · duration", "Zero MIR labels · zero overrides"]} />
          <Node x={246} y={42} w={210} h={68} title="Full-song audio prompt" lines={["Deck A + candidates (~20 tok/s)", "18–32k tok (<12% of 262k ctx)"]} />
          <Node x={476} y={42} w={244} h={68} title="Inkling-Small · Tinker LoRA" lines={["Stage A: real-DJ SFT (7-key JSON)", "Stage B: physics-only GRPO"]} accent />
          <line x1="226" y1="76" x2="244" y2="76" stroke="rgba(255,255,255,0.5)" markerEnd="url(#jd-arrow)" />
          <line x1="456" y1="76" x2="474" y2="76" stroke="rgba(255,255,255,0.5)" markerEnd="url(#jd-arrow)" />

          <line x1="598" y1="110" x2="598" y2="148" stroke="rgba(255,255,255,0.5)" markerEnd="url(#jd-arrow)" />
          <text x="606" y="136" fill={MUTED} fontSize="10.5" fontFamily="ui-monospace, Menlo, monospace">RenderSpec (beat_sync: bool)</text>

          <Region y={150} h={124} title="Deterministic CDJ hardware" note="zero generated audio · <15 ms kick lock" />
          <Node x={32} y={188} w={156} h={70} title="1 · Beat Sync" lines={["WSOLA + <160 Hz kick lock", "BPM harmonic guard"]} />
          <Node x={208} y={188} w={166} h={70} title="2 · Stem separation" lines={["htdemucs, 4 stems", "3-band drum split"]} />
          <Node x={394} y={188} w={160} h={70} title="3 · CDJ tools" lines={["6-stem keyframes · trim", "Loops · teases · exit FX"]} />
          <Node x={574} y={188} w={146} h={70} title="4 · Audio rollout" lines={["44.1 kHz stereo render", "LUFS norm + limiter"]} />
          {[188, 374, 554].map((x) => (
            <line key={x} x1={x} y1="223" x2={x + 18} y2="223" stroke="rgba(255,255,255,0.5)" markerEnd="url(#jd-arrow)" />
          ))}

          <line x1="376" y1="274" x2="376" y2="302" stroke="rgba(255,255,255,0.5)" markerEnd="url(#jd-arrow)" />
          <text x="384" y="292" fill={MUTED} fontSize="10.5">rendered transition audio</text>

          <Region y={304} h={96} title="Supervision & verifiable physics" note="human taste (Stage A) + DSP QA (Stage B)" />
          <Node x={32} y={338} w={334} h={50} title="Stage A · 200 mined human DJ transitions" lines={["48-dim log-mel + MAD-PSR + NNLS boundary regression"]} />
          <Node x={386} y={338} w={334} h={50} title="Stage B · Physics-only DSP verifier" lines={["Beat lock · vocal/bass/drum clash · energy continuity"]} />

          <path d="M 720 363 L 758 363 Q 764 363 764 357 L 764 82 Q 764 76 758 76 L 722 76" fill="none" stroke={ACCENT} strokeWidth="1.25" strokeDasharray="4 3" markerEnd="url(#jd-arrow-accent)" />
          <text x="756" y="292" textAnchor="end" fill={ACCENT} fontSize="10.5">SFT loss (A) / GRPO advantages (B)</text>
        </svg>
      </div>
    </Figure>
  )
}

const SAMPLE_V6_JSON = `{
  "next_track_id": "iB2AgLdgqE8",
  "cue_out_sec_a": 146.3,
  "cue_in_sec_b": 4.1,
  "overlap_beats": 24,
  "transition_style": "bass_swap",
  "bass_swap_beat_frac": 0.5,
  "beat_sync": true
}`

const X0 = 132
const X1 = 736
const bx = (b: number) => X0 + (b / 32) * (X1 - X0)
const ease = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, t)))
const ramp = (from: number, to: number, a: number, b: number) => (beat: number) => from + (to - from) * ease((beat - a) / (b - a))
const seq = (...segs: [number, (b: number) => number][]) => (beat: number) => {
  let f = segs[0][1]
  for (const [start, g] of segs) if (beat >= start) f = g
  return f(beat)
}

type Curve = { fn: (b: number) => number; deck: "a" | "b" | "v" }
const ROWS: { label: string; sub: string; curves: Curve[] }[] = [
  { label: "Hi-hats", sub: "above 4 kHz", curves: [{ deck: "a", fn: ramp(1, 0, 0, 14.4) }, { deck: "b", fn: ramp(0, 1, 0, 14.4) }] },
  { label: "Claps & snares", sub: "180 Hz – 4 kHz", curves: [{ deck: "a", fn: ramp(1, 0, 8, 20) }, { deck: "b", fn: ramp(0, 1, 8, 20) }] },
  { label: "Kick & bass", sub: "below 180 Hz", curves: [{ deck: "a", fn: (b) => (b < 16 ? 1 : 0) }, { deck: "b", fn: (b) => (b < 16 ? 0 : 1) }] },
  {
    label: "Harmony & vocals",
    sub: "never overlapping",
    curves: [
      { deck: "a", fn: seq([0, ramp(1, 0.6, 16, 24)], [24, ramp(0.6, 0, 24, 32)]) },
      { deck: "b", fn: ramp(0, 1, 8, 18.6) },
      { deck: "v", fn: ramp(0, 0.85, 17.6, 25) },
    ],
  },
]
const ROW_TOP = 26
const ROW_H = 44
const ROW_GAP = 22

function curvePath(fn: (b: number) => number, top: number) {
  const pts: string[] = []
  for (let i = 0; i <= 256; i++) {
    const beat = (i / 256) * 32
    pts.push(`${bx(beat).toFixed(1)},${(top + ROW_H * (1 - fn(beat))).toFixed(1)}`)
  }
  return pts
}

export function StemAutomationDiagram() {
  const [tab, setTab] = useState<"curves" | "json">("curves")
  const h = ROW_TOP + ROWS.length * (ROW_H + ROW_GAP) + 14

  return (
    <Figure
      label="Figure 2"
      title="Action space: v6 transition JSON & compiled CDJ stem execution"
      aside={<Tabs value={tab} onChange={setTab} options={[{ id: "curves", label: "Stem curves" }, { id: "json", label: "v6 SFT target" }]} />}
      caption={
        <>
          Stage A trains on compact 7-key JSON targets in seconds (example mined from <em>Hardwell On Air 388</em>, <code>corr_a=0.983</code>, <code>boundary_r2=0.743</code>). Stage B unlocks full <code>RenderSpec</code> CDJ primitives: cosine-eased 6-stem keyframes, beat-exact loops, teases, trim, and beat-synced exit FX executed deterministically by the harness.
        </>
      }
    >
      {tab === "curves" ? (
        <>
          <div className="mb-2 flex flex-wrap gap-x-4 gap-y-1">
            <Swatch color={FAINT} label="Deck A, outgoing" />
            <Swatch color={INK} label="Deck B, incoming" />
            <Swatch color={INK} dashed label="Deck B vocals" />
          </div>
          <div tabIndex={0} className="overflow-x-auto outline-none focus-visible:ring-1 focus-visible:ring-white/40">
            <svg
              viewBox={`0 0 760 ${h + 18}`}
              className="h-auto w-full min-w-[600px]"
              role="img"
              aria-label="32-beat stem automation: hats and claps morph progressively, kick and bass swap on beat 16, and Deck A loops 8 to 4 beats before a high-pass echo-out"
            >
              <rect x={bx(24)} y={6} width={bx(32) - bx(24)} height={h - 6} fill={TINT} />
              <text x={bx(28)} y={18} textAnchor="middle" fill={MUTED} fontSize="10.5">loop 8 → 4 · HPF echo-out</text>

              {Array.from({ length: 33 }, (_, b) => b)
                .filter((b) => b % 4 === 0)
                .map((b) => (
                  <g key={b}>
                    <line x1={bx(b)} y1={ROW_TOP - 4} x2={bx(b)} y2={h} stroke={b % 8 === 0 ? "rgba(255,255,255,0.1)" : GRID} />
                    {b % 8 === 0 && (
                      <text x={bx(b)} y={h + 14} textAnchor="middle" fill={FAINT} fontSize="10.5">{b}</text>
                    )}
                  </g>
                ))}
              <text x={X0 - 12} y={h + 14} textAnchor="end" fill={FAINT} fontSize="10.5">beat</text>

              {ROWS.map((row, r) => {
                const top = ROW_TOP + r * (ROW_H + ROW_GAP)
                return (
                  <g key={row.label}>
                    <text x="16" y={top + 18} fill="rgba(255,255,255,0.85)" fontSize="12">{row.label}</text>
                    <text x="16" y={top + 33} fill={FAINT} fontSize="10.5">{row.sub}</text>
                    <line x1={X0} y1={top + ROW_H} x2={X1} y2={top + ROW_H} stroke="rgba(255,255,255,0.16)" />
                    {row.curves.map((c, i) => {
                      const pts = curvePath(c.fn, top)
                      return (
                        <g key={i}>
                          {c.deck === "b" && (
                            <polygon points={`${X0},${top + ROW_H} ${pts.join(" ")} ${X1},${top + ROW_H}`} fill="rgba(255,255,255,0.06)" />
                          )}
                          <polyline
                            points={pts.join(" ")}
                            fill="none"
                            stroke={c.deck === "a" ? FAINT : INK}
                            strokeWidth={c.deck === "a" ? 1.5 : 1.75}
                            strokeDasharray={c.deck === "v" ? "4 3" : undefined}
                            strokeLinejoin="round"
                          />
                        </g>
                      )
                    })}
                  </g>
                )
              })}

              <line x1={bx(16)} y1={ROW_TOP - 4} x2={bx(16)} y2={h} stroke={ACCENT} strokeDasharray="3 3" />
              <text x={bx(16) + 6} y={18} fill={ACCENT} fontSize="10.5">bass swap on the downbeat</text>
            </svg>
          </div>
        </>
      ) : (
        <pre className="overflow-x-auto bg-white/[0.04] p-4 text-[12.5px] leading-relaxed text-white/80 md:p-5">
          <code>{SAMPLE_V6_JSON}</code>
        </pre>
      )}
    </Figure>
  )
}

const TH = "whitespace-nowrap pb-2.5 pr-4 text-[12px] font-normal text-white/45 last:pr-0"
const TD = "py-2.5 pr-4 align-top last:pr-0"

const BEAT_SYNC_ROWS = [
  { id: "T1", pair: "Rush → What A Life", before: "90.0 ms", after: "0.0 ms", note: "House · locked" },
  { id: "T2", pair: "What A Life → Break Free", before: "90.0 ms", after: "5.8 ms", note: "House · locked" },
  { id: "T3", pair: "Break Free → DON'T BELIEVE IT", before: "0.0 ms", after: "0.0 ms", note: "House · locked" },
  { id: "T4", pair: "DON'T BELIEVE IT → Pressure", before: "0.0 ms", after: "0.0 ms", note: "House · locked" },
  { id: "T5", pair: "Pressure → Nanana", before: "104.5 ms", after: "5.8 ms", note: "House · locked" },
  { id: "T6", pair: "Nanana → Let Me Love You*", before: "182.9 ms", after: "0.0 ms", note: "Cached card mis-tagged 131.88 BPM" },
  { id: "T7", pair: "Let Me Love You* → Miracle Maker", before: "116.1 ms", after: "69.7 ms", note: "True tempo 100.17 BPM (4/3 harmonic)", fail: true },
]

export function BeatSyncResultsTable() {
  return (
    <Figure
      label="Table 1"
      title="CDJ Beat Sync fix on the zero-shot full-song set"
      aside={<span className="text-[12px] text-white/40">19.14 min @ 128.00 BPM · beat_sync = true</span>}
      caption={
        <>
          Re-rendering the exact same zero-shot full-song plans through the fixed CDJ Beat Sync phase-lock dropped all 5/5 true house transitions from 90–183 ms down to 0.0–5.8 ms kick drift. *On T6/T7, <em>Let Me Love You</em> had been mis-tagged in cached metadata as 131.88 BPM (4/3 harmonic of its true 100.17 BPM), which led to adding the kick-flux BPM harmonic guard in the analyzer.
        </>
      }
    >
      <div tabIndex={0} className="overflow-x-auto outline-none focus-visible:ring-1 focus-visible:ring-white/40">
        <table className="w-full min-w-[540px] border-collapse text-left text-[14px] tabular-nums">
          <thead>
            <tr className="border-b border-white/20">
              <th className={TH}>Step</th>
              <th className={TH}>Transition</th>
              <th className={`${TH} text-right`}>Before</th>
              <th className={`${TH} text-right !text-white/90`}>With Beat Sync</th>
              <th className={TH}>Outcome</th>
            </tr>
          </thead>
          <tbody>
            {BEAT_SYNC_ROWS.map((row) => (
              <tr key={row.id} className="border-b border-white/[0.08]">
                <td className={`${TD} whitespace-nowrap text-white/50`}>{row.id}</td>
                <td className={`${TD} text-white/90`}>{row.pair}</td>
                <td className={`${TD} whitespace-nowrap text-right text-white/55`}>{row.before}</td>
                <td className={`${TD} whitespace-nowrap bg-white/[0.03] text-right font-medium ${row.fail ? "text-[#ff8a8a]" : "text-white"}`}>{row.after}</td>
                <td className={`${TD} text-[12.5px] ${row.fail ? "text-[#ff8a8a]/80" : "text-white/50"}`}>{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Figure>
  )
}

const ZERO_SHOT_BASELINE_ROWS = [
  {
    split: "Friend Live Set (n = 7)",
    json: "100%",
    nextAcc: "0.0%",
    styleAcc: "0.0%",
    cueOut: "33.8 s (15.7%)",
    cueIn: "17.0 s",
    overlap: "29.1 b",
    collapse: "Collapsed to cue_out_a = 168 s, 32b, bass_swap on 7/7 transitions.",
  },
  {
    split: "Held-Out Pro Val (n = 13, 5 unseen sets)",
    json: "100%",
    nextAcc: "23.1%",
    styleAcc: "15.4%",
    cueOut: "36.5 s (17.0%)",
    cueIn: "19.6 s",
    overlap: "30.5 b",
    collapse: "Collapsed to 32b on 13/13 and bass_swap on 12/13; worse than 25% random track pick.",
  },
]

export function ZeroShotBaselineTable() {
  return (
    <Figure
      label="Table 2"
      title="Quantitative zero-shot baseline vs. real human DJ ground truth"
      aside={<span className="text-[12px] text-white/40">Base Inkling-Small · T = 0 · full-song audio</span>}
      caption={
        <>
          Even with full-song audio and 100% JSON validity, an un-post-trained model collapses onto a single safe template (32-beat <code>bass_swap</code>) and misses human track selection, cue timing, and overlap phrasing by wide margins, establishing the exact baseline that Stage A real-DJ SFT is designed to close.
        </>
      }
    >
      <div tabIndex={0} className="overflow-x-auto outline-none focus-visible:ring-1 focus-visible:ring-white/40">
        <table className="w-full min-w-[580px] border-collapse text-left text-[14px] tabular-nums">
          <thead>
            <tr className="border-b border-white/20">
              <th className={TH}>Eval split</th>
              <th className={`${TH} text-right`}>Next-track</th>
              <th className={`${TH} text-right`}>Style</th>
              <th className={`${TH} text-right`}>cue_out_a MAE</th>
              <th className={`${TH} text-right`}>cue_in_b MAE</th>
              <th className={`${TH} text-right`}>Overlap MAE</th>
            </tr>
          </thead>
          <tbody>
            {ZERO_SHOT_BASELINE_ROWS.map((row) => (
              <tr key={row.split} className="border-b border-white/[0.08]">
                <td className={TD}>
                  <div className="text-white/90">{row.split}</div>
                  <div className="mt-0.5 text-[12px] text-white/45">{row.collapse}</div>
                </td>
                <td className={`${TD} whitespace-nowrap text-right text-white/85`}>{row.nextAcc}</td>
                <td className={`${TD} whitespace-nowrap text-right text-white/85`}>{row.styleAcc}</td>
                <td className={`${TD} whitespace-nowrap text-right text-white/85`}>{row.cueOut}</td>
                <td className={`${TD} whitespace-nowrap text-right text-white/85`}>{row.cueIn}</td>
                <td className={`${TD} whitespace-nowrap text-right text-white/85`}>{row.overlap}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Figure>
  )
}

type BenchmarkRow = { metric: string; target: string; jdawginator: string; appleAutoMix: string; spotify: string }

const EXTERNAL_BENCHMARK_ROWS: BenchmarkRow[] = [
  { metric: "Overall composite score (0–100)", target: "higher is better", jdawginator: "TBD", appleAutoMix: "TBD", spotify: "TBD" },
  { metric: "Technical QA pass rate", target: "0 defect flags", jdawginator: "TBD", appleAutoMix: "TBD", spotify: "TBD" },
  { metric: "Beat drift, sub-160 Hz kick", target: "≤ 45.0 ms", jdawginator: "TBD", appleAutoMix: "TBD", spotify: "TBD" },
  { metric: "Loudness continuity, LUFS jump", target: "≤ 3.5 dB", jdawginator: "TBD", appleAutoMix: "TBD", spotify: "TBD" },
  { metric: "Low-band bass clash, below 250 Hz", target: "≤ 1.6 dB", jdawginator: "TBD", appleAutoMix: "TBD", spotify: "TBD" },
  { metric: "Dual-drum transient ratio", target: "≤ 1.38×", jdawginator: "TBD", appleAutoMix: "TBD", spotify: "TBD" },
  { metric: "Vocal-on-vocal clash ratio", target: "≤ 0.25", jdawginator: "TBD", appleAutoMix: "TBD", spotify: "TBD" },
  { metric: "Phrase-grid alignment", target: "bar-1 aligned", jdawginator: "TBD", appleAutoMix: "TBD", spotify: "TBD" },
  { metric: "Plomp-Levelt roughness excess", target: "lower is better", jdawginator: "TBD", appleAutoMix: "TBD", spotify: "TBD" },
]

function Cell({ v, ours }: { v: string; ours?: boolean }) {
  if (v === "TBD") return <span className="text-white/25">-</span>
  return <span className={ours ? "font-medium text-white" : "text-white/65"}>{v}</span>
}

export function ExternalBenchmarkTable() {
  return (
    <Figure
      label="Table 3"
      title="My AI DJ vs. Apple Music AutoMix vs. Spotify"
      aside={<span className="text-[12px] text-white/40">Scores pending final run</span>}
      caption={
        <>
          Every system is scored by the same single-mix DSP and psychoacoustic evaluator on final stereo output, with no internal-stem privilege given to my model. Empty cells will be filled once the final benchmark sweep finishes.
        </>
      }
    >
      <div tabIndex={0} className="overflow-x-auto outline-none focus-visible:ring-1 focus-visible:ring-white/40">
        <table className="w-full min-w-[540px] border-collapse text-left text-[14px] tabular-nums">
          <thead>
            <tr className="border-b border-white/20">
              <th className={TH}>Metric</th>
              <th className={TH}>QA gate</th>
              <th className={`${TH} text-right !text-white/90`}>AI DJ</th>
              <th className={`${TH} text-right`}>Apple AutoMix</th>
              <th className={`${TH} text-right`}>Spotify</th>
            </tr>
          </thead>
          <tbody>
            {EXTERNAL_BENCHMARK_ROWS.map((row, i) => (
              <tr key={row.metric} className="border-b border-white/[0.08]">
                <td className={`${TD} ${i === 0 ? "font-medium text-white" : "text-white/85"}`}>{row.metric}</td>
                <td className={`${TD} whitespace-nowrap text-white/45`}>{row.target}</td>
                <td className={`${TD} bg-white/[0.03] text-right`}><Cell v={row.jdawginator} ours /></td>
                <td className={`${TD} text-right`}><Cell v={row.appleAutoMix} /></td>
                <td className={`${TD} text-right`}><Cell v={row.spotify} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Figure>
  )
}
