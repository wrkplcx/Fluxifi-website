import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

export const ogSize = { width: 1200, height: 630 }
export const ogAlt =
  "Fluxifi: We run your AV and IT projects. Build one system of record. And own the outcome."

export async function renderOgImage() {
  const photo = await readFile(join(process.cwd(), "public/images/hero-room-photo.jpg"))
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#0A0A0A", position: "relative" }}>
        <img
          src={photoSrc}
          alt=""
          width={620}
          height={630}
          style={{ position: "absolute", top: 0, right: 0, width: 620, height: 630, objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: 620,
            height: 630,
            display: "flex",
            backgroundImage: "linear-gradient(90deg, #0A0A0A 0%, rgba(10,10,10,0.6) 25%, rgba(10,10,10,0) 55%)",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 64,
            width: 820,
            height: "100%",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", fontSize: 32, color: "#F2F2F0", letterSpacing: "-0.02em" }}>fluxifi</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: 16,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#9A9A96",
                marginBottom: 24,
              }}
            >
              Forward deployed engineers for AV and IT
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: 48,
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                color: "#F2F2F0",
              }}
            >
              <span>We run your AV and IT projects.</span>
              <span style={{ color: "#F4A023" }}>Build one system of record.</span>
              <span>And own the outcome.</span>
            </div>
          </div>
          <div style={{ display: "flex" }} />
        </div>
      </div>
    ),
    ogSize,
  )
}
