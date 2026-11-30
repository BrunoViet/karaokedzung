import { faqs } from '@/lib/site'
import Icon from './Icon'

// Dùng <details>/<summary> gốc của HTML: không cần JavaScript, nội dung câu trả lời
// luôn có trong HTML để Google đọc được.
export default function FAQ() {
  return (
    <section id="hoi-dap" className="section section-alt" aria-labelledby="faq-title">
      <div className="wrap faq-grid">
        <header className="section-head">
          <h2 id="faq-title">Câu hỏi thường gặp</h2>
          <p>Những điều khách hay hỏi trước khi đến hát karaoke ở Huế tại Karaoke Dzũng.</p>
        </header>

        <div className="faq">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>
                <h3>{f.q}</h3>
                <Icon name="plus" size={20} className="faq-icon" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
