import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"

export const alt = "Shubhayan Srivastava"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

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
            "radial-gradient(circle at 80% 25%, rgba(255, 255, 255, 0.06) 0%, rgba(0, 0, 0, 0) 65%)",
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
            padding: "56px 64px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: 16,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "rgba(255, 255, 255, 0.48)",
              fontWeight: 400,
            }}
          >
            <span>SHUBHAYAN.DEV</span>
            <span>ENGINEERING · PRODUCT · DESIGN</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div
              style={{
                fontSize: 84,
                fontWeight: 500,
                lineHeight: 0.98,
                letterSpacing: "-0.025em",
                color: "#ffffff",
              }}
            >
              Shubhayan Srivastava
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid rgba(255, 255, 255, 0.14)",
              paddingTop: "24px",
              fontSize: 18,
              color: "rgba(255, 255, 255, 0.5)",
              fontWeight: 400,
            }}
          >
            <span>Personal site &amp; writing</span>
            <span>shubhayan.dev</span>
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
