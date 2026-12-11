import type { Metadata, Viewport } from "next";
import { Urbanist, DM_Mono } from "next/font/google";
import { Providers } from "@/components/site/providers";
import { SITE_URL, asset } from "@/lib/site";
import "./globals.css";

const urbanist = Urbanist({ variable: "--font-urbanist", subsets: ["latin"], display: "swap" });
const dmMono = DM_Mono({ variable: "--font-dm-mono", subsets: ["latin"], weight: ["400", "500"], display: "swap" });

const title = "Péniel Toton : outils IA et data, à Abomey-Calavi";
const description =
  "Portfolio de Péniel-Prestige Toton : plateformes web, automatisations, outils pour agents IA et projets data, conçus au Bénin.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: SITE_URL },
  icons: { icon: asset("/favicon.svg"), apple: asset("/apple-touch-icon.png") },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title,
    description: "Plateformes web, automatisations, outils pour agents IA et projets data.",
    images: [{ url: `${SITE_URL}share.jpg` }],
    locale: "fr_FR",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0a0d14" };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Péniel-Prestige Toton",
  alternateName: "Presso",
  jobTitle: "Stagiaire Data Scientist",
  description:
    "Conçoit des plateformes web, des automatisations et des outils pour agents IA. Formé en économétrie et en IA et Big Data.",
  url: SITE_URL,
  image: `${SITE_URL}profile-photo.jpg`,
  email: "penieltoton51@gmail.com",
  address: { "@type": "PostalAddress", addressLocality: "Abomey-Calavi", addressCountry: "BJ" },
  sameAs: ["https://www.linkedin.com/in/peniel-toton-423a27295", "https://github.com/Presso30"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${urbanist.variable} ${dmMono.variable} dark`}>
      <body className="min-h-dvh">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
