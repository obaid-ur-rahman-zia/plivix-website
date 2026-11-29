// app/about/page.js (App Router - Next.js 13+)
import AboutContent from '@/components/site/AboutContent'

const SITE_URL = 'https://www.plivix-tech.com'
const ABOUT_DESCRIPTION =
  'Plivix Technologies builds ERP, web, mobile and AI software for growing companies in Bangladesh, Pakistan and abroad. One senior team, one fixed price. Founded in 2022.'

// SEO Metadata for About Page
export const metadata = {
  title: 'About Plivix Technologies | ERP, Web, Mobile & AI Software',
  description: ABOUT_DESCRIPTION,
  keywords: [
    'Plivix Technologies',
    'about Plivix',
    'ERP software Bangladesh',
    'ERP software Pakistan',
    'web development company',
    'mobile app development',
    'AI automation',
    'software company Bangladesh',
    'software company Pakistan'
  ].join(', '),

  // Open Graph for social media
  openGraph: {
    title: 'About Plivix Technologies | Software that runs your business',
    description: ABOUT_DESCRIPTION,
    url: `${SITE_URL}/about`,
    siteName: 'Plivix Technologies',
    images: [
      {
        url: `${SITE_URL}/images/logo/logo-full.png`,
        alt: 'Plivix Technologies',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },

  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: 'About Plivix Technologies | Software that runs your business',
    description: ABOUT_DESCRIPTION,
    site: '@plivix_tech',
    creator: '@plivix_tech',
    images: [`${SITE_URL}/images/logo/logo-full.png`],
  },

  // Additional SEO
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // Canonical URL
  alternates: {
    canonical: `${SITE_URL}/about`,
  },

  // Author and publisher
  authors: [{ name: 'Plivix Technologies' }],
  creator: 'Plivix Technologies',
  publisher: 'Plivix Technologies',

  // Additional metadata
  category: 'Technology',
  classification: 'Business',
}

// JSON-LD Structured Data
export function generateStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Plivix Technologies',
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo/logo-full.png`,
    description: ABOUT_DESCRIPTION,
    foundingDate: '2022',
    founder: {
      '@type': 'Person',
      name: 'Obaid Ur Rahman Zia'
    },
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'BD'
    },
    areaServed: ['Bangladesh', 'Pakistan', 'Worldwide'],
    email: 'contact@plivix-tech.com',
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+880-1641-682637',
        contactType: 'customer service',
        areaServed: 'BD',
        availableLanguage: ['English', 'Bengali']
      },
      {
        '@type': 'ContactPoint',
        telephone: '+92-370-6014905',
        contactType: 'customer service',
        areaServed: 'PK',
        availableLanguage: ['English', 'Urdu']
      }
    ],
    sameAs: [
      'https://www.linkedin.com/company/plivix',
      'https://www.instagram.com/plivix_tech/',
      'https://x.com/plivix_tech',
      'https://www.tiktok.com/@plivix.tech',
      'https://www.upwork.com/agencies/1999368918152387209/'
    ],
    knowsAbout: [
      'Full-Stack Website Development',
      'Application Development',
      'AI Automation',
      'Machine Learning',
      'Data Science',
      'ERP Software'
    ]
  }
}

export default function About() {
  const structuredData = generateStructuredData()
  
  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      
      <AboutContent />
    </>
  )
}

// ============================================
// METADATA CONFIGURATION FOR OTHER PAGES
// ============================================

/*

// app/contact/page.js
export const metadata = {
  title: 'Contact Plivix Technologies | Get In Touch for Web & App Development',
  description: 'Contact Plivix Technologies for your web development, mobile app, and digital solution needs. Get free consultation and project quotes. Located in Jauharabad, Punjab, Pakistan.',
  keywords: 'contact Plivix Technologies, web development contact, mobile app development inquiry, free consultation, project quote, Pakistan web developer',
  openGraph: {
    title: 'Contact Plivix Technologies | Get Your Project Started',
    description: 'Ready to start your project? Contact our expert team for web development, mobile apps, and digital solutions. Free consultation available.',
    url: 'https://plivix.com/contact',
    images: [{ url: 'https://plivix.com/images/contact/contact-hero.jpg' }],
  },
  alternates: {
    canonical: 'https://plivix.com/contact',
  },
}

// app/services/page.js  
export const metadata = {
  title: 'Our Services | Web Development, Mobile Apps & Digital Solutions - Plivix',
  description: 'Explore Plivix Technologies comprehensive services: Custom Web Development, Mobile App Development, 3D Websites, E-commerce Solutions, and more. Starting from $999.',
  keywords: 'web development services, mobile app development, 3D websites, e-commerce development, WordPress development, Shopify development, custom software',
  openGraph: {
    title: 'Professional Development Services | Plivix Technologies',
    description: 'From custom websites to mobile apps - discover our comprehensive development services designed to grow your business.',
    url: 'https://plivix.com/services',
    images: [{ url: 'https://plivix.com/images/services/services-hero.jpg' }],
  },
  alternates: {
    canonical: 'https://plivix.com/services',
  },
}

// app/portfolio/page.js
export const metadata = {
  title: 'Portfolio | Our Best Web & Mobile App Development Projects - Plivix',
  description: 'View our portfolio of successful web development, mobile app, and digital solution projects. See how we\'ve helped businesses grow with innovative technology.',
  keywords: 'Plivix portfolio, web development projects, mobile app portfolio, client projects, case studies, successful websites',
  openGraph: {
    title: 'Our Work Portfolio | Plivix Technologies Success Stories',
    description: 'Explore our portfolio of successful projects and see how we transform ideas into powerful digital solutions.',
    url: 'https://plivix.com/portfolio',
    images: [{ url: 'https://plivix.com/images/portfolio/portfolio-hero.jpg' }],
  },
  alternates: {
    canonical: 'https://plivix.com/portfolio',
  },
}

// app/blog/page.js
export const metadata = {
  title: 'Tech Blog | Web Development Tips & Industry Insights - Plivix Technologies',
  description: 'Stay updated with latest web development trends, mobile app development tips, and technology insights from Plivix Technologies expert team.',
  keywords: 'web development blog, mobile app development tips, technology insights, coding tutorials, industry trends, tech news',
  openGraph: {
    title: 'Plivix Technologies Blog | Tech Insights & Development Tips',
    description: 'Expert insights, tutorials, and industry trends from our development team.',
    url: 'https://plivix.com/blog',
    images: [{ url: 'https://plivix.com/images/blog/blog-hero.jpg' }],
  },
  alternates: {
    canonical: 'https://plivix.com/blog',
  },
}

*/

// ============================================
// LAYOUT CONFIGURATION (app/layout.js)
// ============================================

/*
// app/layout.js - Global SEO Configuration
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  // Basic SEO
  title: {
    default: 'Plivix Technologies | Professional Web & Mobile App Development Services',
    template: '%s | Plivix Technologies' // This allows page-specific titles to be appended
  },
  description: 'Plivix Technologies offers professional web development, mobile app development, 3D websites, and e-commerce solutions. Transform your business with our innovative digital solutions.',
  
  // Verification codes for search engines
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
    bing: 'your-bing-verification-code',
  },
  
  // Basic Open Graph
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://plivix.com',
    siteName: 'Plivix Technologies',
    images: [
      {
        url: 'https://plivix.com/images/og-default.jpg',
        width: 1200,
        height: 630,
        alt: 'Plivix Technologies - Web & Mobile Development',
      },
    ],
  },
  
  // Twitter
  twitter: {
    handle: '@plivixtech',
    site: '@plivixtech',
    cardType: 'summary_large_image',
  },
  
  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        // Additional SEO elements
        <link rel="canonical" href="https://plivix.com" />
        <meta name="geo.region" content="PK-PB" />
        <meta name="geo.placename" content="Jauharabad" />
        <meta name="geo.position" content="32.283333;72.283333" /> // Update with actual coordinates
        <meta name="ICBM" content="32.283333, 72.283333" />
        
        // Favicons
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
*/