import Image from 'next/image'
import { business } from '@/lib/site'
import Icon from './Icon'

// Cụm nút liên hệ nổi ở góc dưới bên phải, rung nhẹ định kỳ để gây chú ý.
// Không cần JavaScript: chỉ là link + CSS animation.
export default function FloatingButtons() {
  return (
    <div className="fab" role="group" aria-label="Liên hệ nhanh">
      <a
        className="fab-btn fab-facebook"
        href={business.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook Karaoke Dzũng"
        title="Facebook"
      >
        <Icon name="facebook" size={24} />
      </a>
      <a
        className="fab-btn fab-zalo"
        href={business.zalo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Nhắn Zalo cho Karaoke Dzũng"
        title="Zalo"
      >
        <Image src="/images/zalo.png" alt="" width={30} height={30} />
      </a>
      <a
        className="fab-btn fab-phone"
        href={`tel:${business.phones[0].tel}`}
        aria-label={`Gọi ${business.phones[0].display}`}
        title={`Gọi ${business.phones[0].display}`}
      >
        <Icon name="phone" size={24} />
      </a>
    </div>
  )
}
