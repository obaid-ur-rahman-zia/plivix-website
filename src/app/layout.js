import "./globals.css";
import { Inter_Tight, Ms_Madi, JetBrains_Mono } from "next/font/google";

const interTight = Inter_Tight({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-inter-tight" });
const msMadi = Ms_Madi({ subsets: ["latin"], weight: "400", variable: "--font-ms-madi" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains" });
import { ReactLenis } from "lenis/react";

export const metadata = {
  title: "Plivix Technologies",
  description:
    "Software that runs your business. Plivix Technologies builds ERP, web, mobile and AI software for growing companies in Bangladesh, Pakistan and abroad. One senior team, one fixed price.",
  keywords: [
    "Plivix",
    "Plivix Technologies",
    "IT Company",
    "Software Development",
    "Web Development",
    "Mobile Apps",
    "ERP Software",
    "Real Estate ERP",
    "Hospital Management System",
    "Manufacturing ERP",
    "CRM",
    "School Management System",
    "AI Systems",
    "AI Automation",
    "Machine Learning",
    "Data Science",
    "Bangladesh",
    "Pakistan",
  ],
  openGraph: {
    title: "Plivix Technologies",
    description:
      "Software that runs your business. ERP, web, mobile and AI software for growing companies.",
    url: "https://www.plivix-tech.com",
    type: "website",
    siteName: "Plivix Technologies",
    images: [
      {
        url: "/images/logo/social-logo.png", // Social media optimized logo for Facebook/Instagram
        width: 1200,
        height: 630,
        alt: "Plivix Technologies Social Logo",
      },
    ],
    // Add social profile
    see_also: [
      "https://www.linkedin.com/company/plivix",
      "https://www.facebook.com/profile.php?id=61578753765274&sk=about",
      "https://www.instagram.com/plivix_tech/",
      "https://x.com/plivix_tech",
      "https://www.tiktok.com/@plivix.tech",
      "https://www.upwork.com/agencies/1999368918152387209/",
    ],
  },
  robots: "index, follow",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${interTight.variable} ${msMadi.variable} ${jetbrains.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Plivix Technologies",
              url: "https://www.plivix-tech.com",
              logo: "/images/logo/logo-full.png", // Main website logo for schema.org
              sameAs: [
                "https://www.linkedin.com/company/plivix",
                "https://www.facebook.com/profile.php?id=61578753765274&sk=about",
                "https://www.instagram.com/plivix_tech/",
                "https://x.com/plivix_tech",
                "https://www.tiktok.com/@plivix.tech",
                "https://www.upwork.com/agencies/1999368918152387209/",
              ],
              foundingDate: "2022",
              email: "contact@plivix-tech.com",
              description:
                "Plivix Technologies builds ERP, web, mobile and AI software for growing companies in Bangladesh, Pakistan and abroad.",
            }),
          }}
        />
      </head>
      <body>
        <ReactLenis root>
          <div id="root" className="w-full overflow-x-clip">
            {children}
          </div>
        </ReactLenis>
      </body>
    </html>
  );
}
