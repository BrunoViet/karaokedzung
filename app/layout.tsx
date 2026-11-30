import type { Metadata, Viewport } from 'next'
import { Be_Vietnam_Pro, Playfair_Display } from 'next/font/google'
import { SITE_URL, business, faqs, rooms } from '@/lib/site'
import '../styles/globals.css'

const body = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
})

const display = Playfair_Display({
  subsets: ['latin', 'vietnamese'],
  weight: ['700', '900'],
  variable: '--font-display',
  display: 'swap',
})

const title = 'Karaoke Ở Huế Giá Bình Dân, Phòng Đẹp | Karaoke Dzũng'
const description =
  'Karaoke Dzũng – quán karaoke ở Huế, 2/29 Lê Hồng Phong. Phòng VIP, gia đình, sinh viên, âm thanh hiện đại, giá bình dân. Mở cửa 9:00–24:00. Gọi 0906 404 048.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: '%s | Karaoke Dzũng' },
  description,
  applicationName: business.name,
  keywords: [
    'karaoke ở huế',
    'karaoke huế',
    'quán karaoke huế',
    'karaoke dzũng',
    'karaoke giá rẻ huế',
    'karaoke phòng vip huế',
    'karaoke lê hồng phong huế',
    'đặt phòng karaoke huế',
  ],
  authors: [{ name: business.name, url: SITE_URL }],
  creator: business.name,
  publisher: business.name,
  category: 'entertainment',
  alternates: { canonical: '/' },
  formatDetection: { telephone: true, address: true, email: false },
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: SITE_URL,
    siteName: business.name,
    title,
    description,
    images: [{ url: '/images/og.jpg', width: 1200, height: 630, alt: 'Phòng hát VIP tại Karaoke Dzũng, Huế' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/images/og.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  other: {
    'geo.region': 'VN-26',
    'geo.placename': 'Huế',
    'geo.position': `${business.geo.lat};${business.geo.lng}`,
    ICBM: `${business.geo.lat}, ${business.geo.lng}`,
  },
}

export const viewport: Viewport = {
  themeColor: '#1E1330',
  width: 'device-width',
  initialScale: 1,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'EntertainmentBusiness',
      '@id': `${SITE_URL}/#business`,
      name: business.name,
      alternateName: business.alternateNames,
      description,
      url: SITE_URL,
      telephone: business.phones[0].tel,
      email: business.email,
      image: [`${SITE_URL}/images/og.jpg`, ...rooms.map((r) => `${SITE_URL}${r.image}`)],
      logo: `${SITE_URL}/images/logo.png`,
      priceRange: '$$',
      currenciesAccepted: 'VND',
      paymentAccepted: 'Tiền mặt, Chuyển khoản',
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${business.address.street}, phường ${business.address.ward}`,
        addressLocality: business.address.city,
        addressRegion: business.address.region,
        postalCode: business.address.postalCode,
        addressCountry: 'VN',
      },
      geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng },
      hasMap: business.mapsUrl,
      areaServed: { '@type': 'City', name: 'Huế' },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '09:00',
          closes: '23:59',
        },
      ],
      contactPoint: business.phones.map((p) => ({
        '@type': 'ContactPoint',
        telephone: p.tel,
        contactType: 'reservations',
        areaServed: 'VN',
        availableLanguage: 'Vietnamese',
      })),
      amenityFeature: rooms.map((r) => ({ '@type': 'LocationFeatureSpecification', name: r.name, value: true })),
      sameAs: [business.facebook],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: business.name,
      inLanguage: 'vi-VN',
      publisher: { '@id': `${SITE_URL}/#business` },
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${body.variable} ${display.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  )
}
