'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { business } from '@/lib/site'
import Icon from './Icon'

const links = [
  { href: '#phong-hat', label: 'Phòng hát' },
  { href: '#gioi-thieu', label: 'Giới thiệu' },
  { href: '#dat-phong', label: 'Đặt phòng' },
  { href: '#hoi-dap', label: 'Hỏi đáp' },
  { href: '#lien-he', label: 'Liên hệ' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`site-header${scrolled || open ? ' is-solid' : ''}`}>
      <div className="wrap header-inner">
        <a href="#" className="brand" aria-label="Karaoke Dzũng – về đầu trang">
          <Image src="/images/logo.png" alt="Karaoke Dzũng" width={384} height={125} priority className="brand-logo" />
        </a>

        <nav id="menu" className={`nav${open ? ' is-open' : ''}`} aria-label="Menu chính">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn-primary nav-call" href={`tel:${business.phones[0].tel}`}>
            <Icon name="phone" size={18} />
            {business.phones[0].display}
          </a>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Đóng menu' : 'Mở menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} size={24} />
        </button>
      </div>
    </header>
  )
}
