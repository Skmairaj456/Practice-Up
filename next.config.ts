import { readdirSync } from "node:fs";
import { join } from "node:path";
import type { NextConfig } from "next";

// Screenshot files present at build time (see src/components/Screenshot.tsx).
const screenshots = readdirSync(join(import.meta.dirname, "public", "screenshots"))
  .filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
  .join(",");

const nextConfig: NextConfig = {
  // Pin the project root (there is an unrelated package-lock.json higher up the folder tree).
  turbopack: { root: import.meta.dirname },
  poweredByHeader: false,
  // Footer copyright year, fixed at build time. It updates on the next deploy.
  // SCREENSHOTS: which app screenshots exist, so pages never touch the file system at request time.
  env: { BUILD_YEAR: String(new Date().getFullYear()), SCREENSHOTS: screenshots },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
