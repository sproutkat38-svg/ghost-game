"use client"

import { useState, useEffect } from "react"
import { StatusBar } from "./status-bar"

interface LockScreenProps {
  onUnlock: () => void
}

export function LockScreen({ onUnlock }: LockScreenProps) {
  const [time, setTime] = useState("")
  const [date, setDate] = useState("")
  const [swiping, setSwiping] = useState(false)
  const [touchStartY, setTouchStartY] = useState<number | null>(null)

  useEffect(() => {
    const now = new Date()
    setTime(
      now.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })
    )
    setDate(
      now.toLocaleDateString("ru-RU", {
        weekday: "long",
        day: "numeric",
        month: "long",
      })
    )
  }, [])

  const handleUnlock = () => {
    if (swiping) return
    setSwiping(true)
    setTimeout(onUnlock, 500)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartY(e.touches[0].clientY)
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartY === null) return
    const deltaY = touchStartY - e.changedTouches[0].clientY
    if (deltaY > 50) handleUnlock()
    setTouchStartY(null)
  }

  return (
    <div
      className={`flex h-full flex-col bg-gradient-to-b from-[#1a1a2e] to-[#0a0a15] transition-transform duration-500 select-none ${swiping ? "-translate-y-full" : ""}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <StatusBar time={time || "09:41"} battery={5} />

      <div className="flex flex-1 flex-col items-center justify-center gap-3">
        <div className="ios-time text-[76px] font-thin leading-none tracking-[-3px] text-white">
          {time || "09:41"}
        </div>
        <p className="text-[17px] capitalize text-white/60 tracking-tight">
          {date || "Среда, 15 мая"}
        </p>
      </div>

      {/* Notification */}
      <div className="mx-4 mb-6 rounded-[18px] bg-white/10 p-4 backdrop-blur-xl border border-white/5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#34C759] shadow-sm">
            <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5">
              <path d="M4 6C4 4.9 4.9 4 6 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H9l-5 4V6z" fill="white" fillOpacity="0.95"/>
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-0.5">
              <p className="text-[13px] font-semibold text-white">Сообщения</p>
              <span className="text-[11px] text-white/50">сейчас</span>
            </div>
            <p className="text-[13px] text-white/70 truncate">
              Неизвестный: Ты очнулся?
            </p>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={handleUnlock}
        className="mb-12 flex flex-col items-center gap-2 text-white/50 transition-colors hover:text-white/80 active:text-white"
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 animate-bounce">
          <path d="M12 19V5M5 12l7-7 7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span className="text-[13px] tracking-wide">Смахните для разблокировки</span>
      </button>
    </div>
  )
}
