import { ImageResponse } from "next/og";
import { site } from "@/lib/content";

export const alt = `${site.name} — ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social sharing preview, generated at build time in the site's monochrome style. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#F4F5F7",
          background:
            "radial-gradient(60% 70% at 10% 0%, rgba(216,218,222,0.16), transparent 60%), radial-gradient(50% 60% at 100% 100%, rgba(160,166,177,0.12), transparent 60%), #08090B",
        }}
      >
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 4, textTransform: "uppercase", color: "#A0A6B1" }}>
          {site.name} · {site.title}
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 600, lineHeight: 1.02, letterSpacing: -2, maxWidth: 980 }}>
          {site.positioning}
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {site.domains.slice(0, 4).map((d) => (
            <div
              key={d}
              style={{
                display: "flex",
                padding: "10px 20px",
                border: "1px solid #30343C",
                borderRadius: 999,
                fontSize: 22,
                color: "#A0A6B1",
              }}
            >
              {d}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
