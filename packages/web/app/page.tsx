// SPDX-License-Identifier: MIT

import { Footer } from "../components/marketing/Footer";
import { Hero } from "../components/marketing/Hero";
import { HomeExplainer } from "../components/marketing/HomeExplainer";
import { Nav } from "../components/marketing/Nav";
import { HOME_UPDATED } from "../lib/content";
import { homeJsonLd } from "../lib/content-jsonld";

export default function MarketingLanding() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[color:var(--bg-elev)] focus:px-4 focus:py-2 focus:text-sm focus:text-[color:var(--text)] focus:shadow-md"
      >
        Skip to main content
      </a>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD must be inline; content is static page data.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd(HOME_UPDATED)) }}
      />
      <Nav />
      <main id="main" className="flex flex-1 flex-col justify-center">
        <Hero />
        <HomeExplainer />
      </main>
      <Footer />
    </>
  );
}
