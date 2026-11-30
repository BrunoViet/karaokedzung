import { business } from '@/lib/site'
import Icon from './Icon'

export default function Contact() {
  const { address, phones, hours } = business

  return (
    <section id="lien-he" className="section" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div>
          <header className="section-head">
            <h2 id="contact-title">Địa chỉ và liên hệ</h2>
          </header>

          <address className="contact-list">
            <div>
              <Icon name="pin" />
              <div>
                <p className="contact-label">Địa chỉ</p>
                <p>
                  {address.street}, phường {address.ward}
                  <br />
                  (phường {address.oldWard} cũ), TP. {address.city}
                </p>
                <a href={business.directionsUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                  Chỉ đường bằng Google Maps
                </a>
              </div>
            </div>
            <div>
              <Icon name="phone" />
              <div>
                <p className="contact-label">Điện thoại đặt phòng</p>
                {phones.map((p) => (
                  <p key={p.tel}>
                    <a href={`tel:${p.tel}`} className="contact-phone">
                      {p.display}
                    </a>
                  </p>
                ))}
              </div>
            </div>
            <div>
              <Icon name="clock" />
              <div>
                <p className="contact-label">Giờ mở cửa</p>
                <p>
                  {hours.label}
                  <br />
                  {hours.days}
                </p>
              </div>
            </div>
            <div>
              <Icon name="mail" />
              <div>
                <p className="contact-label">Email</p>
                <p>
                  <a href={`mailto:${business.email}`} className="text-link">
                    {business.email}
                  </a>
                </p>
              </div>
            </div>
          </address>
        </div>

        <div className="map">
          <iframe
            src={business.mapEmbed}
            title="Bản đồ đường đến Karaoke Dzũng, 2/29 Lê Hồng Phong, Huế"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}
