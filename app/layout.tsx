import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ThemeProvider } from 'next-themes'
import { Analytics } from '@vercel/analytics/next'
import ScrollProgress from '@/components/ScrollProgress'
import BackToTop from '@/components/BackToTop'
import CursorSpotlight from '@/components/CursorSpotlight'
import PageLoader from '@/components/PageLoader'
import ParticleBackground from '@/components/ParticleBackground'
import GradientMesh from '@/components/GradientMesh'
import GrainOverlay from '@/components/GrainOverlay'
import SocialSidebar from '@/components/SocialSidebar'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://maitripatel-portfolio.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: 'Maitri Patel | Software Developer',
    template: '%s | Maitri Patel',
  },
  description:
    'Portfolio of Maitri Patel — Software Developer at Kenexai (Ahmedabad). Full-stack experience with React.js, Next.js, Django REST Framework, and PostgreSQL.',

  keywords: [
    'Maitri Patel',
    'Software Developer',
    'Full Stack Developer',
    'Kenexai',
    'React Developer',
    'Next.js',
    'Django REST Framework',
    'PostgreSQL',
    'Portfolio',
    'Ahmedabad',
  ],

  authors: [{ name: 'Maitri Patel', url: SITE_URL }],
  creator: 'Maitri Patel',
  publisher: 'Maitri Patel',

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

  alternates: {
    canonical: SITE_URL,
  },

  icons: {
    icon: [
      { url: `${BASE}/favicon.ico?v=mp`, type: 'image/x-icon' },
      { url: `${BASE}/favicon.png?v=mp`, type: 'image/png', sizes: '32x32' },
    ],
    shortcut: `${BASE}/favicon.ico?v=mp`,
    apple: `${BASE}/apple-touch-icon.png?v=mp`,
  },

  openGraph: {
    title: 'Maitri Patel | Software Developer',
    description:
      'Software Developer at Kenexai — React.js, Next.js, Django REST Framework, and PostgreSQL. Based in Ahmedabad.',
    url: SITE_URL,
    siteName: 'Maitri Patel Portfolio',
    type: 'profile',
    firstName: 'Maitri',
    lastName: 'Patel',
    locale: 'en_US',
    images: [
      {
        url: `${BASE}/images/og-maitri-patel.png`,
        width: 1200,
        height: 630,
        alt: 'Maitri Patel — Software Developer',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Maitri Patel | Software Developer',
    description:
      'Software Developer at Kenexai — React.js, Next.js, Django REST Framework, and PostgreSQL.',
    images: [`${BASE}/images/og-maitri-patel.png`],
  },

  category: 'technology',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Maitri Patel',
  url: SITE_URL,
  jobTitle: 'Software Developer',
  description:
    'Software Developer at Kenexai with experience in React.js, Next.js, Django REST Framework, and PostgreSQL.',
  email: 'mailto:maitri240205@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Ahmedabad',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://github.com/MaitriPatel242',
    'https://linkedin.com/in/maitri-patel-b64378256',
  ],
  knowsAbout: [
    'JavaScript', 'React.js', 'Next.js', 'Node.js',
    'Express.js', 'Django REST Framework', 'PostgreSQL', 'MongoDB',
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `history.scrollRestoration='manual';` }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.className} overflow-x-hidden`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <GradientMesh />
          <GrainOverlay />
          <ParticleBackground />
          <PageLoader />
          <ScrollProgress />
          <CursorSpotlight />
          <SocialSidebar />
          {children}
          <BackToTop />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
