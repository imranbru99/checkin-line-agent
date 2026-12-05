import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import Script from "next/script";
import { SkipLink } from "@/components/skip-link";
import { BLURB, PRODUCT } from "@/lib/copy";
import { publicBrand } from "@/lib/settings";
import "./globals.css";

const sans = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

const display = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  let company = PRODUCT;
  try {
    const brand = await publicBrand();
    company = brand.companyName;
  } catch {
    company = PRODUCT;
  }
  return {
    metadataBase: new URL(process.env.APP_URL || "http://localhost:3000"),
    title: { default: `${company} · One word for the day`, template: `%s · ${company}` },
    description: BLURB,
    applicationName: company,
    openGraph: { type: "website", siteName: company, title: company, description: BLURB },
    twitter: { card: "summary", title: company, description: BLURB },
  };
}

const themeBoot = `(function(){try{var k="dayword-theme";var t=localStorage.getItem(k);if(t!=="light"&&t!=="dark"){t="light";}document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`} data-theme="light" suppressHydrationWarning>
      <body>
        <Script id="theme-boot" strategy="beforeInteractive">
          {themeBoot}
        </Script>
        <SkipLink />
        {children}
      </body>
    </html>
  );
}
