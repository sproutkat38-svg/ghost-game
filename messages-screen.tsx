"use client"

import { useEffect, useState } from "react"

interface NotificationProps {
  title: string
  body: string
  duration?: number
  onDismiss?: () => void
}

export function Notification({
  title,
  body,
  duration = 4000,
  onDismiss,
}: NotificationProps) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false)
      onDismiss?.()
    }, duration)
    return () => clearTimeout(t)
  }, [duration, onDismiss])

  if (!visible) return null

  return (
    <div className="pointer-events-none absolute left-0 right-0 top-0 z-[100] px-3 pt-14">
      <div className="animate-notif rounded-[18px] bg-[#2c2c2e]/95 p-3.5 shadow-2xl backdrop-blur-xl border border-white/5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#2c2c2e] border border-white/10">
            <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5">
              <path d="M4 6C4 4.9 4.9 4 6 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H9l-5 4V6z" fill="white" fillOpacity="0.6"/>
            </svg>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between mb-0.5">
              <p className="text-[13px] font-semibold text-white">{title}</p>
              <span className="text-[11px] text-white/40 ml-2 shrink-0">сейчас</span>
            </div>
            <p className="text-[13px] text-white/70 leading-snug">{body}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
