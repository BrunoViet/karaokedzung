import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Karaoke Dzũng – Quán karaoke ở Huế',
    short_name: 'Karaoke Dzũng',
    description: 'Quán karaoke ở Huế, 2/29 Lê Hồng Phong. Mở cửa 9:00–24:00. Đặt phòng: 0906 404 048.',
    start_url: '/',
    display: 'standalone',
    background_color: '#1e1330',
    theme_color: '#1e1330',
    lang: 'vi',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  }
}
