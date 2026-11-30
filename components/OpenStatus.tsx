'use client'

import { useEffect, useState } from 'react'
import { business } from '@/lib/site'

type Status = { open: boolean; text: string } | null

// Tính trạng thái mở cửa theo giờ Việt Nam, bất kể máy người xem đang ở múi giờ nào.
function getStatus(): Status {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Ho_Chi_Minh',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date())
  const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 0)
  const m = Number(parts.find((p) => p.type === 'minute')?.value ?? 0)
  const { open, close } = business.hours
  if (h >= open && h < close) {
    const minsLeft = (close - h) * 60 - m
    return minsLeft <= 60
      ? { open: true, text: `Đang mở cửa, đóng cửa sau ${minsLeft} phút` }
      : { open: true, text: 'Đang mở cửa, tới 24:00 đêm nay' }
  }
  return { open: false, text: 'Đã đóng cửa, mở lại lúc 9:00 sáng' }
}

export default function OpenStatus() {
  const [status, setStatus] = useState<Status>(null)

  useEffect(() => {
    setStatus(getStatus())
    const id = setInterval(() => setStatus(getStatus()), 60_000)
    return () => clearInterval(id)
  }, [])

  return (
    <p className={`status${status ? (status.open ? ' is-open' : ' is-closed') : ''}`} aria-live="polite">
      <span className="status-dot" aria-hidden="true" />
      {status ? status.text : `Mở cửa ${business.hours.label} mỗi ngày`}
    </p>
  )
}
