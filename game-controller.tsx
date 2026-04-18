"use client"

import { useState, useEffect } from "react"
import { StatusBar } from "./status-bar"

interface MessagesScreenProps {
  battery: number
  onBack: () => void
  onOpenChatUnknown: () => void
  onOpenChatLika: () => void
  hasSeenGallery: boolean
}

export function MessagesScreen({
  battery,
  onBack,
  onOpenChatUnknown,
  onOpenChatLika,
  hasSeenGallery,
}: MessagesScreenProps) {
  const [showNewMessage, setShowNewMessage] = useState(false)

  useEffect(() => {
    if (hasSeenGallery) {
      const t = setTimeout(() => setShowNewMessage(true), 800)
      return () => clearTimeout(t)
    }
  }, [hasSeenGallery])

  return (
    <div className="flex h-full flex-col bg-black">
      <StatusBar time="09:41" battery={battery} showBatteryWarning={battery <= 5} />

      <div className="flex items-center gap-3 px-4 pb-3">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1 text-[#0A84FF]"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
            <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="text-[17px]">Домой</span>
        </button>
        <h1 className="flex-1 text-center text-[17px] font-semibold text-white">Сообщения</h1>
        <div className="w-16" />
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Unknown */}
        <button
          type="button"
          onClick={onOpenChatUnknown}
          className={`flex w-full items-center gap-3 border-b border-white/5 px-4 py-3.5 text-left transition-colors active:bg-white/5 ${showNewMessage ? "animate-slide-in-left" : ""}`}
        >
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#3a3a3c]">
            <span className="text-lg text-white/60">?</span>
            <div className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full bg-[#0A84FF] border-2 border-black" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-0.5">
              <p className="text-[15px] font-semibold text-white">Неизвестный</p>
              <span className="text-[13px] text-white/40">сейчас</span>
            </div>
            <p className="truncate text-[14px] text-white/50">
              {showNewMessage ? "Ты — призрак. Батарея: 4%..." : "Ты очнулся?"}
            </p>
          </div>
        </button>

        {/* Lika */}
        <button
          type="button"
          onClick={onOpenChatLika}
          className="flex w-full items-center gap-3 border-b border-white/5 px-4 py-3.5 text-left transition-colors active:bg-white/5"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink-400 to-rose-500">
            <span className="text-lg text-white">Л</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-0.5">
              <p className="text-[15px] font-semibold text-white">Лика ❤️</p>
              <span className="text-[13px] text-white/40">2 дн. назад</span>
            </div>
            <p className="truncate text-[14px] text-white/50">
              Напиши, когда проснёшься 🌸
            </p>
          </div>
        </button>
      </div>
    </div>
  )
}
