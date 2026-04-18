"use client"

interface StatusBarProps {
  time: string
  battery: number
  carrier?: string
  showBatteryWarning?: boolean
}

function SignalIcon() {
  return (
    <svg viewBox="0 0 17 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-3 w-[17px]">
      <rect x="0" y="8" width="3" height="4" rx="0.5" fill="white"/>
      <rect x="4.5" y="5.5" width="3" height="6.5" rx="0.5" fill="white"/>
      <rect x="9" y="3" width="3" height="9" rx="0.5" fill="white"/>
      <rect x="13.5" y="0" width="3" height="12" rx="0.5" fill="white"/>
    </svg>
  )
}

function WifiIcon() {
  return (
    <svg viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-3 w-4">
      <path d="M8 9.5a1.2 1.2 0 100 2.4A1.2 1.2 0 008 9.5z" fill="white"/>
      <path d="M4.2 7.1a5.4 5.4 0 017.6 0" stroke="white" strokeWidth="1.3" strokeLinecap="round"/>
      <path d="M1.5 4.4a9 9 0 0113 0" stroke="white" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  )
}

function BatteryIcon({ percent, warning }: { percent: number; warning: boolean }) {
  const fill = percent <= 5 ? "#FF3B30" : percent <= 20 ? "#FF9500" : "white"
  const width = Math.max(0, Math.min(100, percent))
  return (
    <div className={`flex items-center gap-1 ${warning ? "animate-pulse" : ""}`}>
      <span className="text-[12px] font-semibold tabular-nums" style={{ color: fill }}>
        {percent}%
      </span>
      <div className="relative flex h-[12px] w-[25px] items-center">
        <div className="h-[12px] w-[23px] rounded-[3px] border border-white/60 p-[1.5px]">
          <div
            className="h-full rounded-[1.5px] transition-all"
            style={{ width: `${width}%`, backgroundColor: fill }}
          />
        </div>
        <div className="absolute -right-[3px] h-[5px] w-[2px] rounded-r-[1px] bg-white/40" />
      </div>
    </div>
  )
}

export function StatusBar({
  time,
  battery,
  carrier = "МТС",
  showBatteryWarning = false,
}: StatusBarProps) {
  return (
    <div className="flex items-center justify-between px-6 pt-3 pb-1 text-white">
      <div className="flex items-center w-16">
        <span className="ios-time text-[15px] font-semibold tracking-tight">{time}</span>
      </div>

      {/* Dynamic Island */}
      <div className="flex h-[28px] w-[120px] items-center justify-center">
        <div className="h-[28px] w-[120px] rounded-full bg-black" />
      </div>

      <div className="flex items-center justify-end gap-1.5 w-16">
        <SignalIcon />
        <WifiIcon />
        <BatteryIcon percent={battery} warning={showBatteryWarning} />
      </div>
    </div>
  )
}
