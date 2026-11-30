import { business } from '@/lib/site'
import Icon from './Icon'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div>
          <p className="footer-name">Karaoke Dzũng</p>
          <p>
            Quán karaoke ở Huế, giá bình dân.
            <br />
            {business.address.full}
          </p>
        </div>
        <div className="footer-links">
          <a href={`tel:${business.phones[0].tel}`}>{business.phones[0].display}</a>
          <a href={business.zalo} target="_blank" rel="noopener noreferrer">
            Zalo
          </a>
          <a href={business.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook Karaoke Dzũng">
            <Icon name="facebook" size={18} />
            Facebook
          </a>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <p>
          © {new Date().getFullYear()} Karaoke Dzũng. Thiết kế bởi Trần Việt.
        </p>
      </div>
    </footer>
  )
}
