import { COMPARE_COLUMNS, COMPARE_ROWS, COMPARE_TITLE } from "./compare";
import { COPY } from "./copy";
import {
  COMPANY_NAME,
  COMPANY_URL,
  HOME_DESCRIPTION,
  HOME_TITLE,
  LOGO_PATH,
  SAME_AS,
  SITE_NAME,
  SITE_ORIGIN,
  SUPPORT_EMAIL,
} from "./site";

const logoUrl = `${SITE_ORIGIN}${LOGO_PATH}`;

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function organizationJsonLd() {
  return {
    "@type": "Organization",
    "@id": `${SITE_ORIGIN}/#organization`,
    name: COMPANY_NAME,
    url: COMPANY_URL,
    email: SUPPORT_EMAIL,
    logo: logoUrl,
    sameAs: [...SAME_AS],
    brand: {
      "@type": "Brand",
      name: SITE_NAME,
      url: SITE_ORIGIN,
      logo: logoUrl,
    },
  };
}

export function websiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_ORIGIN}/#website`,
    name: SITE_NAME,
    url: SITE_ORIGIN,
    description: HOME_DESCRIPTION,
    publisher: { "@id": `${SITE_ORIGIN}/#organization` },
    inLanguage: "en",
  };
}

export function softwareJsonLd() {
  return {
    "@type": "SoftwareApplication",
    name: SITE_NAME,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: SITE_ORIGIN,
    description: HOME_DESCRIPTION,
    provider: { "@id": `${SITE_ORIGIN}/#organization` },
  };
}

export function homepageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationJsonLd(),
      websiteJsonLd(),
      softwareJsonLd(),
      {
        "@type": "WebPage",
        "@id": `${SITE_ORIGIN}/#webpage`,
        url: SITE_ORIGIN,
        name: HOME_TITLE,
        description: HOME_DESCRIPTION,
        isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        about: { "@id": `${SITE_ORIGIN}/#organization` },
      },
      {
        "@type": "Service",
        name: "Meetora booking pages",
        serviceType: "Online appointment scheduling",
        provider: { "@id": `${SITE_ORIGIN}/#organization` },
        url: SITE_ORIGIN,
        description: HOME_DESCRIPTION,
      },
      {
        "@type": "FAQPage",
        mainEntity: COPY.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
      {
        "@type": "ItemList",
        name: "Services Meetora connects to",
        itemListElement: [
          "Google Calendar",
          "Outlook Calendar",
          "Apple Calendar",
          "Google Meet",
          "Zoom",
          "Stripe",
          "PayPal",
        ].map((name, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
        })),
      },
    ],
  };
}

export function compareJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationJsonLd(),
      websiteJsonLd(),
      {
        "@type": "WebPage",
        "@id": `${SITE_ORIGIN}/compare#webpage`,
        url: `${SITE_ORIGIN}/compare`,
        name: COMPARE_TITLE,
        isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        about: { "@id": `${SITE_ORIGIN}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_ORIGIN },
          {
            "@type": "ListItem",
            position: 2,
            name: "Compare",
            item: `${SITE_ORIGIN}/compare`,
          },
        ],
      },
      {
        "@type": "ItemList",
        name: "Meetora comparison columns",
        itemListElement: COMPARE_COLUMNS.map((name, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
        })),
      },
      {
        "@type": "ItemList",
        name: "Meetora comparison rows",
        itemListElement: COMPARE_ROWS.map((row, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: row.label,
        })),
      },
    ],
  };
}

export function getJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationJsonLd(),
      websiteJsonLd(),
      {
        "@type": "WebPage",
        "@id": `${SITE_ORIGIN}/get#webpage`,
        url: `${SITE_ORIGIN}/get`,
        name: "Get Meetora — hosted by Webxela, or run it yourself",
        isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        about: { "@id": `${SITE_ORIGIN}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_ORIGIN,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Get Meetora",
            item: `${SITE_ORIGIN}/get`,
          },
        ],
      },
    ],
  };
}

export function privacyJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationJsonLd(),
      websiteJsonLd(),
      {
        "@type": "WebPage",
        "@id": `${SITE_ORIGIN}/privacy#webpage`,
        url: `${SITE_ORIGIN}/privacy`,
        name: "Privacy notice — Meetora",
        isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        about: { "@id": `${SITE_ORIGIN}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_ORIGIN,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Privacy notice",
            item: `${SITE_ORIGIN}/privacy`,
          },
        ],
      },
    ],
  };
}
