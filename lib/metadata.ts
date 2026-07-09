import type { Metadata } from "next";

import { COMPANY } from "./company";
import { SITE } from "./constants";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),

  title: {
    default: COMPANY.name,
    template: `%s | ${COMPANY.name}`,
  },

  description: COMPANY.description,

  applicationName: COMPANY.name,

  keywords: [
    "international trading",
    "global sourcing",
    "procurement",
    "import",
    "export",
    "supply chain",
    "global trade",
    "B2B",
  ],

  authors: [
    {
      name: COMPANY.name,
      url: SITE.url,
    },
  ],

  creator: COMPANY.name,

  publisher: COMPANY.name,

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    type: "website",
    url: SITE.url,
    title: COMPANY.name,
    description: COMPANY.description,
    siteName: COMPANY.name,
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: COMPANY.name,
    description: COMPANY.description,
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};