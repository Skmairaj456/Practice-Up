import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Practice Up: appointments on WhatsApp, a calmer front desk";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/logo-full.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          background: "#faf9f6",
          padding: "0 90px",
          gap: "80px",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={330} height={311} alt="" />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 60, lineHeight: 1.1, color: "#17191e", letterSpacing: "-0.02em" }}>
            Appointments on WhatsApp. A calmer front desk.
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#5c616b" }}>
            For small clinics and doctors in India
          </div>
        </div>
      </div>
    ),
    size,
  );
}
