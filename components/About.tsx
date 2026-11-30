import Image from 'next/image'
import { menu } from '@/lib/site'

export default function About() {
  return (
    <section id="gioi-thieu" className="section section-alt" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <div className="about-copy">
          <h2 id="about-title">Quán karaoke quen của người Huế</h2>
          <p>
            <strong>Karaoke Dzũng</strong> nằm trong hẻm 2/29 Lê Hồng Phong, phường Thuận Hóa (Phú Nhuận cũ), cách trung tâm TP. Huế
            vài phút đi xe. Mỗi phòng hát được trang trí theo một phong cách riêng, trang bị hệ thống âm thanh và ánh
            sáng hiện đại, danh sách bài hát được cập nhật thường xuyên.
          </p>
          <p>
            Giá phòng ở mức bình dân nên quán là lựa chọn quen thuộc cho sinh viên, gia đình và nhóm đồng nghiệp tìm một
            quán <strong>karaoke ở Huế</strong> để hát sau giờ học, giờ làm hay tổ chức sinh nhật.
          </p>

          <h3 className="menu-title">Đồ ăn và thức uống tại phòng</h3>
          <ul className="menu">
            {menu.map((item) => (
              <li key={item.name}>
                <span className="menu-name">{item.name}</span>
                <span className="menu-note">{item.note}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="about-media">
          <Image
            src="/images/room4.jpg"
            alt="Không gian phòng hát cao cấp tại Karaoke Dzũng Huế"
            width={1920}
            height={1440}
            sizes="(max-width: 900px) 100vw, 45vw"
          />
          <Image
            src="/images/banner.jpg"
            alt="Biển hiệu Karaoke Dzũng"
            width={526}
            height={527}
            sizes="(max-width: 900px) 40vw, 18vw"
            className="about-inset"
          />
        </div>
      </div>
    </section>
  )
}
