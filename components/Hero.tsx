import Image from 'next/image'
import { business } from '@/lib/site'
import Icon from './Icon'
import OpenStatus from './OpenStatus'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <OpenStatus />
          <h1 id="hero-title" className="hero-title">
            <span className="hero-brand">Karaoke Dzũng</span>
            <span className="hero-sub">Quán karaoke ở Huế, giá bình dân, phòng đẹp, hát tới khuya</span>
          </h1>
          <p className="hero-lead">
            Bốn loại phòng cho mọi cuộc vui: từ nhóm sinh viên tới tiệc công ty. Âm thanh, ánh sáng hiện đại, bài hát
            cập nhật thường xuyên, đồ ăn uống phục vụ tận phòng.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary btn-lg" href={`tel:${business.phones[0].tel}`}>
              <Icon name="phone" />
              Gọi đặt phòng {business.phones[0].display}
            </a>
            <a className="btn btn-ghost btn-lg" href={business.zalo} target="_blank" rel="noopener noreferrer">
              <Icon name="chat" />
              Nhắn Zalo
            </a>
          </div>

          <dl className="hero-facts">
            <div>
              <dt>Địa chỉ</dt>
              <dd>
                <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer">
                  {business.address.full}
                </a>
              </dd>
            </div>
            <div>
              <dt>Giờ mở cửa</dt>
              <dd>{business.hours.label}, cả tuần</dd>
            </div>
          </dl>
        </div>

        <figure className="hero-media">
          <Image
            src="/images/room1.jpg"
            alt="Phòng VIP tại Karaoke Dzũng Huế với trần đèn LED, sân khấu và bàn đèn vàng"
            width={1920}
            height={1440}
            priority
            sizes="(max-width: 900px) 100vw, 55vw"
          />
          <figcaption>Phòng VIP tại Karaoke Dzũng</figcaption>
        </figure>
      </div>
    </section>
  )
}
