@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 0%;
    --foreground: 0 0% 100%;
    --card: 0 0% 7%;
    --card-foreground: 0 0% 100%;
    --popover: 0 0% 7%;
    --popover-foreground: 0 0% 100%;
    --primary: 211 100% 50%;
    --primary-foreground: 0 0% 100%;
    --secondary: 0 0% 14%;
    --secondary-foreground: 0 0% 100%;
    --muted: 0 0% 14%;
    --muted-foreground: 0 0% 55%;
    --accent: 211 100% 50%;
    --accent-foreground: 0 0% 100%;
    --destructive: 0 72% 51%;
    --destructive-foreground: 0 0% 100%;
    --border: 0 0% 20%;
    --input: 0 0% 20%;
    --ring: 211 100% 50%;
    --radius: 0.75rem;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display",
      "Helvetica Neue", Arial, sans-serif;
  }
}

@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
}

/* iPhone status bar time font */
.ios-time {
  font-feature-settings: "tnum";
  font-variant-numeric: tabular-nums;
}

/* Typing animation */
@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

.cursor-blink {
  animation: blink 1s infinite;
}

/* Fade in animation */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-fade-in {
  animation: fadeIn 0.4s ease-out forwards;
}

/* Slow fade in */
@keyframes slowFade {
  from { opacity: 0; }
  to { opacity: 1; }
}

.animate-slow-fade {
  animation: slowFade 1.5s ease-out forwards;
}

/* Screen flicker */
@keyframes flicker {
  0%, 100% { opacity: 1; }
  10% { opacity: 0.8; }
  20% { opacity: 1; }
  30% { opacity: 0.6; }
  40% { opacity: 1; }
  50% { opacity: 0.9; }
  60% { opacity: 1; }
  70% { opacity: 0.7; }
  80% { opacity: 1; }
  90% { opacity: 0.85; }
}

.animate-flicker {
  animation: flicker 2s ease-in-out infinite;
}

/* Dim screen */
@keyframes dimScreen {
  from { filter: brightness(1); }
  to { filter: brightness(0.3); }
}

.animate-dim {
  animation: dimScreen 3s ease-in forwards;
}

/* Screen off */
@keyframes screenOff {
  0% { filter: brightness(0.3); transform: scaleY(1); }
  80% { filter: brightness(0.1); transform: scaleY(1); }
  90% { filter: brightness(0.05); transform: scaleY(0.005); }
  100% { filter: brightness(0); transform: scaleY(0); }
}

.animate-screen-off {
  animation: screenOff 2s ease-in forwards;
}

/* Glitch effect */
@keyframes glitch {
  0% { transform: translate(0); }
  20% { transform: translate(-2px, 2px); }
  40% { transform: translate(-2px, -2px); }
  60% { transform: translate(2px, 2px); }
  80% { transform: translate(2px, -2px); }
  100% { transform: translate(0); }
}

.animate-glitch {
  animation: glitch 0.3s ease-in-out infinite;
}

/* Pulse glow */
@keyframes pulseGlow {
  0%, 100% { box-shadow: 0 0 5px rgba(59, 130, 246, 0.5); }
  50% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.8), 0 0 40px rgba(59, 130, 246, 0.4); }
}

.animate-pulse-glow {
  animation: pulseGlow 2s ease-in-out infinite;
}

/* Message slide in */
@keyframes slideInRight {
  from { opacity: 0; transform: translateX(30px); }
  to { opacity: 1; transform: translateX(0); }
}

.animate-slide-in-right {
  animation: slideInRight 0.3s ease-out forwards;
}

@keyframes slideInLeft {
  from { opacity: 0; transform: translateX(-30px); }
  to { opacity: 1; transform: translateX(0); }
}

.animate-slide-in-left {
  animation: slideInLeft 0.3s ease-out forwards;
}

/* Reboot animation */
@keyframes reboot {
  0% { opacity: 0; filter: brightness(0); }
  30% { opacity: 1; filter: brightness(2); }
  60% { opacity: 1; filter: brightness(1); }
  100% { opacity: 1; filter: brightness(1); }
}

.animate-reboot {
  animation: reboot 3s ease-out forwards;
}

/* iOS bounce on tap */
@keyframes tapBounce {
  0% { transform: scale(1); }
  50% { transform: scale(0.95); }
  100% { transform: scale(1); }
}

.active\:animate-tap:active {
  animation: tapBounce 0.15s ease-out;
}

/* Notification slide down */
@keyframes notifSlide {
  0% { transform: translateY(-100%); opacity: 0; }
  15% { transform: translateY(0); opacity: 1; }
  85% { transform: translateY(0); opacity: 1; }
  100% { transform: translateY(-100%); opacity: 0; }
}

.animate-notif {
  animation: notifSlide 4s ease-in-out forwards;
}
