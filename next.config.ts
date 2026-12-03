import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  // When this version was built: the date of the public pages' text in the sitemap (app/sitemap.ts).
  env: { CERTIDRILL_BUILT_AT: new Date().toISOString() },
  serverExternalPackages: ["@node-rs/argon2"],
  // The country database of lib/billing/zone.ts, read from disk: not found by the tracing on its own.
  outputFileTracingIncludes: { "/**": ["./node_modules/@ip-location-db/dbip-country-mmdb/dbip-country.mmdb"] },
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

export default withNextIntl(nextConfig);
