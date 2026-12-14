// SPDX-License-Identifier: MIT

import { CONTENT_UPDATED, type Faq } from "./content";
import { MAKER, SITE_URL } from "./site";

/** schema.org Article for a dated text page. */
export function articleJsonLd(
  path: string,
  headline: string,
  description: string,
  updated: string = CONTENT_UPDATED,
  published: string = updated
) {
  const maker = {
    "@type": "Person",
    "@id": `${MAKER.url}/#person`,
    name: MAKER.name,
    url: MAKER.url,
  };
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url: `${SITE_URL}${path}`,
    mainEntityOfPage: `${SITE_URL}${path}`,
    datePublished: published,
    dateModified: updated,
    author: maker,
    publisher: maker,
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };
}

/** schema.org WebPage for the home page, so its visible "Updated" date is machine-readable too. */
export function homeJsonLd(updated: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/#webpage`,
    url: SITE_URL,
    dateModified: updated,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#app` },
  };
}

/** schema.org FAQPage. Only use where the same Q&A is visible on the page. */
export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
