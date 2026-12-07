import type {
  FooterConfig,
  LinkConfig,
  ProfileConfig,
  PublicationConfig,
  SiteConfig,
} from "@/types"

export const SITE: SiteConfig = {
  title: "Iliyaan Bhulani",
  description:
    "CS student at Georgia Tech. Notes on neural networks, research, and building things.",
  href: "https://iliyaan.github.io",
  author: "Iliyaan Bhulani",
  dir: "ltr",
  defaultPageImage: "/images/avatar.jpeg",
  defaultPostImage: "/images/avatar.jpeg",

  locale: {
    lang: "en-US",
    options: {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    },
  },

  // Table of contents depth shared by blog posts and project detail pages.
  tocMaxDepth: 3,

  blog: {
    featuredPostCount: 3,
    postsPerPage: 8,
    shareActions: ["x", "linkedin"],
  },

  home: {
    careerHighlightCount: 0,
    updateCount: 0,
    publicationCount: 0,
  },

  favicon: "/favicon.svg",
  prerender: true,
  npmCDN: "https://cdn.jsdelivr.net/npm",

  license: {
    label: "CC-BY-4.0",
    href: "https://creativecommons.org/licenses/by/4.0/",
  },
}

export const PROFILE: ProfileConfig = {
  name: SITE.title,
  tagline: "Undergraduate Student at Georgia Tech",
  email: "iliyaan@gatech.edu",
  location: "Atlanta, GA",
  links: {
    linkedin: "https://linkedin.com/in/iliyaan",
    github: "https://github.com/iliyaan",
    x: "https://x.com/iliyaanbhulani",
    cv: "/files/Iliyaan_Bhulani_CV_2026.pdf",
  },
  highlightLinks: ["cv"],
  linksPlacement: {
    header: ["email", "linkedin", "github", "x", "cv"],
    about: false,
    footer: false,
  },
}

export const NAV_LINKS: LinkConfig[] = [
  { href: "/blog", label: "Blog" },
]

export const NAVIGATION: LinkConfig[] = NAV_LINKS.map(({ href, label }) => ({
  href,
  label,
}))

export const PUB_CONFIG: PublicationConfig = {
  maxFirstAuthors: 6,
  maxLastAuthors: 1,
  highlightAuthor: {
    firstName: "Iliyaan",
    lastName: "Bhulani",
    aliases: ["I. Bhulani"],
  },
  equalSymbols: {
    first: "*",
    second: "†",
    third: "‡",
    last: "§",
  },
}

export const FOOTER: FooterConfig = {
  credits: true,
  sourceCode: "https://github.com/iliyaan/iliyaan.github.io",
  sourceContent:
    "https://github.com/iliyaan/iliyaan.github.io/tree/main/src/content",
  footerLinks: [],
}

if (import.meta.env.DEV && typeof window === "undefined") {
  const {
    FooterConfigSchema,
    ProfileConfigSchema,
    PublicationConfigSchema,
    SiteConfigSchema,
  } = await import("@/schemas")
  SiteConfigSchema.parse(SITE)
  ProfileConfigSchema.parse(PROFILE)
  FooterConfigSchema.parse(FOOTER)
  PublicationConfigSchema.parse(PUB_CONFIG)
}
