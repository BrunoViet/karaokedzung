import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

// Không chặn /_next/: Googlebot cần tải CSS/JS trong đó để render trang đúng.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
