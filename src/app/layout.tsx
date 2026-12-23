import type { Metadata, Viewport } from "next";
import { DM_Sans, IBM_Plex_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dr-oswal-dental-wakad.vercel.app"),
  title: {
    default:
      "Dr. Oswal's Orthodontic & Multispeciality Dental Care — Wakad, Pune",
    template: "%s | Dr. Oswal's Dental Care Wakad",
  },
  description:
    "Specialist orthodontic and multispeciality dental practice opposite Phoenix Mall of the Millennium, Wakad, Pune. Led by Dr. Shrenik Vijay Oswal (MDS, PGIMER Chandigarh — All India Rank 1). 5.0★ Google Rating (273+ verified reviews).",
  applicationName: "Dr. Oswal's Orthodontic & Multispeciality Dental Care",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Dr. Oswal's Orthodontic & Multispeciality Dental Care",
    "Dr. Shrenik Vijay Oswal",
    "Orthodontist in Wakad Pune",
    "Braces Wakad Pune",
    "Clear Aligners Wakad",
    "PGIMER Orthodontist Pune",
    "Cleft Lip and Palate Orthodontist Pune",
    "Dentist Opposite Phoenix Mall Wakad",
    "Root Canal Treatment Wakad",
  ],
  openGraph: {
    title:
      "Dr. Oswal's Orthodontic & Multispeciality Dental Care — Wakad, Pune",
    description:
      "Dr. Shrenik Vijay Oswal (MDS, PGIMER Chandigarh — AIR-1) · Specialist braces, clear aligners, cleft orthodontics & family dental care opposite Phoenix Mall of the Millennium, Wakad. 5.0★ (273+ Google Reviews).",
    url: "/",
    siteName: "Dr. Oswal's Orthodontic & Multispeciality Dental Care",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Dr. Oswal's Orthodontic & Multispeciality Dental Care — Wakad, Pune",
    description:
      "Dr. Shrenik Vijay Oswal (MDS, PGIMER Chandigarh — AIR-1) · 5.0★ (273+ Google Reviews) · Opposite Phoenix Mall, Wakad, Pune.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#112233",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-[#F9F8F5] font-sans text-[#121E2A] antialiased selection:bg-[#9A7442]/20 selection:text-[#112233]">
        {children}
      </body>
    </html>
  );
}
