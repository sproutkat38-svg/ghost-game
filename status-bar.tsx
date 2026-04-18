"use client"

import { StatusBar } from "./status-bar"

interface CalendarScreenProps {
  battery: number
  onBack: () => void
}

export function CalendarScreen({ battery, onBack }: CalendarScreenProps) {
  // May 2025: starts on Thursday (index 3 in Mon-Sun grid)
  const days = Array.from({ length: 31 }, (_, i) => i + 1)
  const offset = 3 // Thursday

  return (
    <div className="flex h-full flex-col bg-black">
      <StatusBar time="09:41" battery={battery} showBatteryWarning={battery <= 5} />

      <div className="flex items-center gap-3 px-4 pb-3">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1 text-[#FF3B30]"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
            <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="text-[17px]">Домой</span>
        </button>
        <h1 className="flex-1 text-center text-[17px] font-semibold text-white">Май</h1>
        <div className="w-16" />
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="mb-2 grid grid-cols-7 gap-1">
          {["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((d) => (
            <div key={d} className="text-center text-[12px] font-medium text-white/40">{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: offset }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}
          {days.map((day) => (
            <div
              key={day}
              className={`flex h-9 items-center justify-center rounded-full text-[15px] ${
                day === 15
                  ? "bg-[#FF3B30] font-bold text-white ring-2 ring-[#FF3B30]/40"
                  : day === 12
                    ? "bg-[#0A84FF]/20 text-[#0A84FF] font-medium"
                    : "text-white/60"
              }`}
            >
              {day}
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-3">
          <div className="rounded-2xl border border-[#FF3B30]/30 bg-[#FF3B30]/10 p-4">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[#FF3B30]" />
              <p className="text-[15px] font-semibold text-white">15 мая</p>
            </div>
            <p className="mt-1 pl-5 text-[14px] text-white/70">День Лики</p>
            <p className="mt-0.5 pl-5 text-[12px] text-[#FF3B30]/60">Весь день</p>
          </div>

          <div className="rounded-2xl border border-[#0A84FF]/20 bg-[#0A84FF]/5 p-4">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[#0A84FF]" />
              <p className="text-[15px] font-semibold text-white">12 мая</p>
            </div>
            <p className="mt-1 pl-5 text-[14px] text-white/70">Приём у врача — 10:00</p>
          </div>
        </div>
      </div>
    </div>
  )
}
