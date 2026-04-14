vi.mock("@meetora/lib/next-seo.config", () => ({
  default: {
    headSeo: {
      siteName: "Meetora",
    },
    defaultNextSeo: {
      title: "Meetora",
      description: "Scheduling infrastructure for everyone.",
    },
  },
  seoConfig: {
    headSeo: {
      siteName: "Meetora",
    },
  },
  buildSeoMeta: vi.fn().mockReturnValue({}),
}));
