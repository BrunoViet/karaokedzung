import { business } from '@/lib/site'
import Icon from './Icon'

const steps = [
  {
    title: 'Gọi hoặc nhắn Zalo',
    text: `Gọi ${business.phones[0].display} hoặc ${business.phones[1].display}, hay nhắn Zalo cho quán.`,
  },
  {
    title: 'Báo số người và giờ đến',
    text: 'Cho quán biết nhóm bao nhiêu người, đến lúc mấy giờ và có tổ chức sinh nhật hay không.',
  },
  {
    title: 'Tới hát',
    text: `Quán giữ phòng cho bạn. Địa chỉ: ${business.address.full}.`,
  },
]

export default function Booking() {
  return (
    <section id="dat-phong" className="section booking" aria-labelledby="booking-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="booking-title">Đặt phòng trong một cuộc gọi</h2>
          <p>Nên gọi trước, nhất là tối cuối tuần và ngày lễ, để quán giữ phòng cho bạn.</p>
        </header>

        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="step-num" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="booking-actions">
          {business.phones.map((p) => (
            <a key={p.tel} className="btn btn-primary btn-lg" href={`tel:${p.tel}`}>
              <Icon name="phone" />
              {p.display}
            </a>
          ))}
          <a className="btn btn-ghost btn-lg" href={business.zalo} target="_blank" rel="noopener noreferrer">
            <Icon name="chat" />
            Nhắn Zalo
          </a>
        </div>
      </div>
    </section>
  )
}
