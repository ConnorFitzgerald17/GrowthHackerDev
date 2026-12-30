import { readFile } from "node:fs/promises";
import path from "node:path";

import { ImageResponse } from "next/og";

import { GrowthFigure } from "@/components/growth-figure";
import { OG_IMAGE } from "@/lib/seo";
import { site } from "@/lib/site";

export const alt = OG_IMAGE.alt;
export const size = { width: OG_IMAGE.width, height: OG_IMAGE.height };
export const contentType = "image/png";

/** Default social card. Colours match the light theme in globals.css. */
export default async function OpenGraphImage() {
  const logo = await readFile(path.join(process.cwd(), "public", site.logo.path));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "#faf9f4",
          color: "#152820",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 36, letterSpacing: -1.5 }}>
          <img
            src={`data:image/png;base64,${logo.toString("base64")}`}
            width={68}
            height={68}
            alt=""
          />
          {site.name}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 64, lineHeight: 1.08, letterSpacing: -3 }}>
            <span>Growth engineering</span>
            <span>playbooks for</span>
            <span style={{ color: "#096444" }}>developers and</span>
            <span style={{ color: "#096444" }}>technical founders</span>
          </div>
          <GrowthFigure staticPalette />
        </div>
        <div style={{ display: "flex", borderTop: "2px solid #c8cec4", paddingTop: 22, fontSize: 30, color: "#50605a" }}>
          Programmatic SEO, AI marketing automation, Next.js SEO, AEO
        </div>
      </div>
    ),
    size,
  );
}
