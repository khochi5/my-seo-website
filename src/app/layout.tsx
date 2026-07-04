// src/app/layout.tsx
import type { Metadata } from "next";
// ... existing imports ...

const defaultTitle = "Your SEO Company Name"; // Replace with actual
const defaultDescription = "Professional SEO services to boost your rankings.";
const defaultImage = "/og-image.png";
const siteUrl = "https://yoursite.com"; // Replace with your domain

export const metadata: Metadata = {
  // ... existing metadata (title, description, etc.) ...
  title: defaultTitle,
  description: defaultDescription,
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    url: siteUrl,
    siteName: defaultTitle,
    images: [
      {
        url: defaultImage,
        width: 1200,
        height: 630,
        alt: "SEO Services",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [defaultImage],
  },
  // ... any other existing metadata ...
};
