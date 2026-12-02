import type { Metadata, Viewport } from "next";
import { Fraunces, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/MotionPrimitives";
import { CAFE_INFO } from "@/data/cafe";
import { assetPath } from "@/lib/assets";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Salt & Light Café | Kingston, Tasmania — Botero Coffee, Brunch & Kids' Play Area",
  description:
    "Salt & Light Café at 17 Denison St, Kingston TAS 7050. Sunlit family-friendly café serving Botero coffee, real loose-leaf tea, GF/DF brunch, homemade catering, and a dedicated kids' play area.",
  icons: {
    icon: assetPath("/favicon.svg"),
  },
  openGraph: {
    title: "Salt & Light Café — Kingston, Tasmania",
    description:
      "Sunlit mornings, Botero coffee, real loose-leaf tea, GF & DF options, and a dedicated kids' play corner at 17 Denison St, Kingston TAS 7050.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#231B15",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: CAFE_INFO.name,
  description: CAFE_INFO.tagline,
  telephone: "+61-452-092-344",
  sameAs: [CAFE_INFO.contact.instagramUrl],
  address: {
    "@type": "PostalAddress",
    streetAddress: CAFE_INFO.location.street,
    addressLocality: CAFE_INFO.location.suburb,
    addressRegion: CAFE_INFO.location.state,
    postalCode: CAFE_INFO.location.postcode,
    addressCountry: "AU",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Friday"],
      opens: "08:00",
      closes: "14:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Thursday"],
      opens: "07:30",
      closes: "14:00",
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const defaultCursorUrl = assetPath("/cursors/cafe-default.svg");
  const pointerCursorUrl = assetPath("/cursors/cafe-pointer.svg");

  const cafeCursorCss = `
    @media (pointer: fine) {
      html,
      body {
        cursor: url("${defaultCursorUrl}") 6 6, auto;
      }
      a,
      button,
      [role="button"],
      summary,
      select,
      input[type="button"],
      input[type="submit"],
      input[type="reset"],
      .cursor-pointer {
        cursor: url("${pointerCursorUrl}") 6 6, pointer;
      }
    }
  `;

  return (
    <html
      lang="en-AU"
      className={`${fraunces.variable} ${plusJakartaSans.variable} ${jetBrainsMono.variable} antialiased`}
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: cafeCursorCss }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen font-sans">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
