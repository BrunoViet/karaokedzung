import Image from 'next/image'
import { business, rooms } from '@/lib/site'
import Icon from './Icon'

export default function Rooms() {
  const [featured, ...others] = rooms

  return (
    <section id="phong-hat" className="section" aria-labelledby="rooms-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="rooms-title">Các loại phòng karaoke</h2>
          <p>
            Chọn phòng theo số người và kiểu cuộc vui. Không chắc nên chọn phòng nào? Gọi quán, nói số người và dịp gì,
            quán sẽ gợi ý.
          </p>
        </header>

        <div className="rooms">
          <RoomCard room={featured} large />
          <div className="rooms-list">
            {others.map((room) => (
              <RoomCard key={room.slug} room={room} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function RoomCard({ room, large = false }: { room: (typeof rooms)[number]; large?: boolean }) {
    return (
      <article id={`phong-${room.slug}`} className={`room${large ? ' room-lg' : ''}`}>
        <div className="room-img">
          <Image
            src={room.image}
            alt={`${room.name} tại Karaoke Dzũng Huế`}
            fill
            sizes={large ? '(max-width: 900px) 100vw, 58vw' : '(max-width: 900px) 100vw, 18vw'}
          />
        </div>
        <div className="room-body">
          <p className="room-tag">{room.tag}</p>
          <h3>{room.name}</h3>
          <p>{room.summary}</p>
          <p className="room-fit">
            <strong>Hợp cho:</strong> {room.bestFor}
          </p>
          <a className="room-link" href={`tel:${business.phones[0].tel}`}>
            <Icon name="phone" size={16} />
            Đặt {room.name.toLowerCase()}
          </a>
        </div>
      </article>
    )
  }
