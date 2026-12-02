import type { NextConfig } from "next";

import { legacyGuideSlugs } from "./app/data/legacy-guide-slugs";

const legacyChapterRedirects = Object.entries(legacyGuideSlugs).flatMap(([moduleId, slugs]) =>
  Object.entries(slugs).map(([legacySlug, slug]) => ({
    source: `/reference/guides/${moduleId}/${legacySlug}`,
    destination: `/reference/guides/${moduleId}/${slug}`,
    permanent: true,
  })),
);

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/advanced", destination: "/reference/guides/c1", permanent: false },
      { source: "/software-engineering", destination: "/reference/guides/software-engineering", permanent: false },
      { source: "/reference/guides/b1-b2", destination: "/reference/guides/b1", permanent: false },
      { source: "/reference/guides/c1-c2", destination: "/reference/guides/c1", permanent: false },
      { source: "/reference/agile-status-updates", destination: "/reference/guides/software-engineering/agile-communication", permanent: false },
      { source: "/reference/planning-scope-and-risk", destination: "/reference/guides/software-engineering/agile-communication", permanent: false },
      { source: "/reference/constructive-code-review", destination: "/reference/guides/software-engineering/agile-communication", permanent: false },
      { source: "/reference/hedging-in-code-review", destination: "/reference/guides/software-engineering/agile-communication", permanent: false },
      { source: "/reference/describing-system-flows", destination: "/reference/guides/software-engineering/architecture-and-logical-flows", permanent: false },
      { source: "/reference/explaining-architecture-tradeoffs", destination: "/reference/guides/software-engineering/architecture-and-logical-flows", permanent: false },
      ...legacyChapterRedirects,
    ];
  },
};

export default nextConfig;
