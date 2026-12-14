import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./styles/globals.css";
import "./styles/projects.css";
import "./styles/sky.css";
import "./styles/experience.css";
import "./styles/fall.css";

const siteUrl = "https://sahilore.vercel.app";
const description =
  "Full stack developer in Kolkata. Final-year CSE (AI & ML) at Heritage Institute of Technology, open to SDE and full-stack roles from 2027.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Sahil Kumar — Portfolio",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Sahil Kumar",
    title: "Sahil Kumar — Full Stack Developer",
    description,
    locale: "en_IN",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Sahil Kumar, full stack developer in Kolkata",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sahil Kumar — Full Stack Developer",
    description,
    images: ["/og.png"],
  },
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
