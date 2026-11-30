import { business } from '@/lib/site'
import Icon from './Icon'

// Thanh hành động cố định ở đáy màn hình trên điện thoại: 3 việc khách cần nhất.
export default function MobileBar() {
  return (
    <nav className="mobile-bar" aria-label="Liên hệ nhanh">
      <a href={`tel:${business.phones[0].tel}`} className="mobile-bar-call">
        <Icon name="phone" />
        Gọi đặt phòng
      </a>
      <a href={business.zalo} target="_blank" rel="noopener noreferrer">
        <Icon name="chat" />
        Zalo
      </a>
      <a href={business.directionsUrl} target="_blank" rel="noopener noreferrer">
        <Icon name="route" />
        Chỉ đường
      </a>
    </nav>
  )
}
