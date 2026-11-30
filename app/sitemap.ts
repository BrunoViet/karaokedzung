import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

// Site chỉ có một trang. Không đưa các URL dạng "/#section" vào sitemap:
// Google bỏ qua phần sau dấu # nên chúng chỉ là URL trùng lặp.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 }]
}
