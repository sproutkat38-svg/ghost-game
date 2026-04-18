"use client"

import { StatusBar } from "./status-bar"

// iOS-style SVG icons
function IconPhotos() {
  return (
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-7 w-7">
      <rect x="2" y="6" width="24" height="18" rx="3" fill="white" fillOpacity="0.9"/>
      <circle cx="9" cy="13" r="2.5" fill="#FFB800"/>
      <path d="M2 20l6-5 4 4 4-5 8 6" stroke="#34C759" strokeWidth="1.5" strokeLinejoin="round" fill="none"/>
    </svg>
  )
}

function IconMessages() {
  return (
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-7 w-7">
      <path d="M4 6C4 4.9 4.9 4 6 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H9l-5 4V6z" fill="white" fillOpacity="0.95"/>
    </svg>
  )
}

function IconNotes() {
  return (
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-7 w-7">
      <rect x="4" y="3" width="20" height="22" rx="2" fill="white" fillOpacity="0.9"/>
      <path d="M8 9h12M8 13h12M8 17h7" stroke="#FFB800" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M4 7h5V3" stroke="white" strokeOpacity="0.5" strokeWidth="0" fill="#FFD60A" fillOpacity="0.3"/>
    </svg>
  )
}

function IconCalendar() {
  return (
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-7 w-7">
      <rect x="3" y="5" width="22" height="20" rx="3" fill="white" fillOpacity="0.9"/>
      <rect x="3" y="5" width="22" height="8" rx="3" fill="white" fillOpacity="0.15"/>
      <path d="M3 11h22" stroke="white" strokeOpacity="0.3" strokeWidth="1"/>
      <text x="14" y="20" textAnchor="middle" fill="#FF3B30" fontSize="9" fontWeight="700" fontFamily="system-ui">15</text>
      <line x1="9" y1="3" x2="9" y2="8" stroke="white" strokeOpacity="0.8" strokeWidth="2" strokeLinecap="round"/>
      <line x1="19" y1="3" x2="19" y2="8" stroke="white" strokeOpacity="0.8" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  )
}

function IconMessagesDock() {
  return (
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6">
      <path d="M4 6C4 4.9 4.9 4 6 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H9l-5 4V6z" fill="white" fillOpacity="0.95"/>
    </svg>
  )
}

interface HomeScreenProps {
  battery: number
  hasSeenNotes: boolean
  onOpenGallery: () => void
  onOpenMessages: () => void
  onOpenNotes: () => void
  onOpenCalendar: () => void
}

export function HomeScreen({
  battery,
  hasSeenNotes,
  onOpenGallery,
  onOpenMessages,
  onOpenNotes,
  onOpenCalendar,
}: HomeScreenProps) {
  const apps = [
    {
      name: "Фото",
      icon: <IconPhotos />,
      color: "bg-gradient-to-br from-[#FF9500] via-[#FF6B6B] to-[#FF2D55]",
      action: onOpenGallery,
      badge: 0,
      pulse: false,
    },
    {
      name: "Сообщения",
      icon: <IconMessages />,
      color: "bg-[#34C759]",
      action: onOpenMessages,
      badge: 2,
      pulse: false,
    },
    {
      name: "Заметки",
      icon: <IconNotes />,
      color: "bg-gradient-to-br from-[#FFD60A] to-[#FF9500]",
      action: onOpenNotes,
      badge: 0,
      pulse: !hasSeenNotes,
    },
    {
      name: "Календарь",
      icon: <IconCalendar />,
      color: "bg-white",
      action: onOpenCalendar,
      badge: 1,
      pulse: false,
    },
  ]

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#1a1a2e] to-[#0a0a15]">
      <StatusBar
        time="09:41"
        battery={battery}
        showBatteryWarning={battery <= 5}
      />

      <div className="flex flex-1 flex-col justify-center px-8">
        <div className="grid grid-cols-4 gap-6">
          {apps.map((app) => (
            <button
              key={app.name}
              type="button"
              onClick={app.action}
              className="group flex flex-col items-center gap-1.5 active:animate-tap"
            >
              <div className="relative">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-[16px] ${app.color} shadow-lg transition-transform group-active:scale-90 ${app.pulse ? "animate-pulse-glow" : ""}`}
                >
                  {app.icon}
                </div>
                {app.badge > 0 && (
                  <div className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#FF3B30] text-[10px] font-bold text-white shadow-sm">
                    {app.badge}
                  </div>
                )}
              </div>
              <span className="text-[11px] text-white/80 drop-shadow">{app.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Dock */}
      <div className="mx-4 mb-6 flex items-center justify-center gap-8 rounded-[28px] bg-white/10 px-6 py-3 backdrop-blur-xl border border-white/5">
        <button
          type="button"
          onClick={onOpenMessages}
          className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#34C759] transition-transform active:scale-90 shadow-lg"
        >
          <IconMessagesDock />
        </button>
      </div>
    </div>
  )
}
