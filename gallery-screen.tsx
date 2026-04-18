"use client"

import React from "react"

interface PhoneFrameProps {
  children: React.ReactNode
  dimLevel?: number
}

export function PhoneFrame({ children, dimLevel = 0 }: PhoneFrameProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a] p-4">
      <div className="relative">
        {/* Side buttons */}
        <div className="absolute -left-[5px] top-[120px] h-[34px] w-[4px] rounded-l-[3px] bg-[#2a2a2a]" />
        <div className="absolute -left-[5px] top-[168px] h-[66px] w-[4px] rounded-l-[3px] bg-[#2a2a2a]" />
        <div className="absolute -left-[5px] top-[248px] h-[66px] w-[4px] rounded-l-[3px] bg-[#2a2a2a]" />
        <div className="absolute -right-[5px] top-[188px] h-[94px] w-[4px] rounded-r-[3px] bg-[#2a2a2a]" />

        {/* Phone body */}
        <div
          className="relative overflow-hidden bg-black"
          style={{
            width: 375,
            height: 812,
            borderRadius: 50,
            border: "3px solid #3a3a3a",
            boxShadow: "0 0 0 1px #1a1a1a, 0 30px 80px rgba(0,0,0,0.9)",
          }}
        >
          {/* Screen content */}
          <div
            className="relative h-full w-full overflow-hidden"
            style={{
              filter: dimLevel > 0 ? `brightness(${1 - dimLevel})` : undefined,
              transition: "filter 2s ease-in",
            }}
          >
            {children}
          </div>
        </div>

        {/* Home indicator */}
        <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2">
          <div className="h-[5px] w-[134px] rounded-full bg-white/20" />
        </div>
      </div>
    </div>
  )
}
