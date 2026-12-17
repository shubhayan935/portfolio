import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"

export const alt = "Shubhayan's AI DJ — Post-training an audio-native Inkling model to DJ with RL and a CDJ harness."
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const BARS = [
  0.22, 0.42, 0.68, 0.52, 0.86, 0.96, 0.72, 0.48,
  0.64, 0.92, 0.78, 0.44, 0.34, 0.58, 0.82, 0.62,
  0.38, 0.74, 0.90, 0.56, 0.30, 0.46, 0.26, 0.18,
]

export default async function Image() {
  const [garnettMedium, garnettRegular] = await Promise.all([
    readFile(join(process.cwd(), "public/fonts/Garnett-Medium.ttf")),
    readFile(join(process.cwd(), "public/fonts/Garnett-Regular.ttf")),
  ])

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#000000",
          backgroundImage:
            "radial-gradient(circle at 82% 24%, rgba(74, 222, 128, 0.10) 0%, rgba(168, 85, 247, 0.06) 36%, rgba(0, 0, 0, 0) 70%)",
          color: "#ffffff",
          display: "flex",
          padding: "44px",
          fontFamily: "Garnett",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            border: "1px solid rgba(255, 255, 255, 0.16)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "52px 58px",
          }}
        >
          {/* Top eyebrow */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: 16,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "rgba(255, 255, 255, 0.52)",
              fontWeight: 400,
            }}
          >
            <span>WRITING · RESEARCH</span>
            <span>SHUBHAYAN.DEV</span>
          </div>

          {/* Center headline + subtitle */}
          <div style={{ display: "flex", flexDirection: "column", gap: "22px", width: "100%" }}>
            <div
              style={{
                fontSize: 82,
                fontWeight: 500,
                lineHeight: 0.98,
                letterSpacing: "-0.02em",
                color: "#ffffff",
              }}
            >
              Shubhayan&apos;s AI DJ
            </div>
            <div
              style={{
                fontSize: 25,
                fontWeight: 400,
                lineHeight: 1.4,
                color: "rgba(255, 255, 255, 0.68)",
              }}
            >
              Post-training an audio-native Inkling model to DJ with RL and a CDJ harness.
            </div>
          </div>

          {/* Footer + minimal spectrum meter accent */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              borderTop: "1px solid rgba(255, 255, 255, 0.14)",
              paddingTop: "26px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                fontSize: 20,
                color: "rgba(255, 255, 255, 0.72)",
                fontWeight: 400,
              }}
            >
              <span>Shubhayan Srivastava</span>
              <span style={{ color: "rgba(255, 255, 255, 0.3)" }}>·</span>
              <span style={{ color: "rgba(255, 255, 255, 0.48)" }}>18 Dec 2026</span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: "5px",
                height: "38px",
              }}
            >
              {BARS.map((h, i) => (
                <div
                  key={i}
                  style={{
                    width: "4px",
                    height: `${Math.round(h * 38)}px`,
                    backgroundColor:
                      i >= 4 && i <= 10
                        ? "rgba(74, 222, 128, 0.85)"
                        : "rgba(255, 255, 255, 0.55)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Garnett", data: garnettMedium, weight: 500, style: "normal" },
        { name: "Garnett", data: garnettRegular, weight: 400, style: "normal" },
      ],
    }
  )
}
