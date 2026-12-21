import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { localBusinessJsonLd, SITE_NAME, SITE_URL } from "../lib/site";
import "./globals.css";

const title = "LMV Liverpool Mobile Valeting | Premium Car Detailing";
const description =
  "Premium mobile car valeting and detailing across Liverpool. Exterior washes, interior details, full valets and paint correction delivered to your door.";
const shareImage = {
  url: "/og-image.jpg",
  width: 1080,
  height: 567,
  alt: "Blue SEAT hatchback with glossy paintwork on a block-paved drive",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: SITE_NAME,
    title,
    description,
    images: [shareImage],
  },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
  icons: {
     icon: [
      { url: '/favicon/favicon.ico' },
      { url: '/favicon/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/favicon/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
     other: [
      { url: '/favicon/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" suppressHydrationWarning={true}>
      <body className={`${GeistSans.variable} antialiased`}>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: localBusinessJsonLd() }} />
      </body>
    </html>
  );
}
