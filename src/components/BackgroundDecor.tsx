import { motion, useScroll, useTransform } from 'framer-motion'

const clouds = [
  { top: '5rem', delay: 0, duration: 30, width: 190, scale: 1 },
  { top: '8rem', delay: -9, duration: 35, width: 230, scale: 1.1 },
  { top: '12rem', delay: -5, duration: 28, width: 160, scale: 0.9 },
]

const contourLines = [
  'M0 328C96 304 145 275 232 249C331 220 391 230 472 205C559 178 604 124 700 124C793 124 860 192 947 206C1042 221 1112 193 1205 215C1283 233 1335 271 1440 304',
  'M0 356C111 332 187 285 289 266C366 251 449 260 527 235C619 205 676 161 767 161C853 161 920 211 1003 236C1091 262 1163 244 1256 268C1344 290 1387 319 1440 331',
  'M0 387C104 360 189 326 289 309C378 293 452 304 547 274C639 244 708 206 799 206C880 206 955 248 1041 278C1120 306 1211 293 1306 321C1375 341 1408 352 1440 360',
  'M0 426C91 394 170 366 251 352C334 338 424 350 523 322C624 293 705 261 793 261C876 261 953 300 1047 334C1113 358 1204 354 1297 380C1364 398 1413 407 1440 413',
]

const bubbles = [
  { left: '8%', delay: '0s', duration: '11s' },
  { left: '22%', delay: '2s', duration: '14s' },
  { left: '48%', delay: '5s', duration: '13s' },
  { left: '68%', delay: '1s', duration: '12s' },
  { left: '86%', delay: '4s', duration: '15s' },
]

const fish = [
  { className: 'left-[10%] top-1/3 w-14', delay: '0s', duration: '12s' },
  { className: 'right-[14%] top-1/2 w-12', delay: '-4s', duration: '15s' },
  { className: 'left-[35%] bottom-24 w-16', delay: '-2s', duration: '13s' },
]

export function TopDecor() {
  const { scrollYProgress } = useScroll()
  const rearMountainY = useTransform(scrollYProgress, [0, 1], [0, 160])
  const midMountainY = useTransform(scrollYProgress, [0, 1], [0, 105])
  const frontMountainY = useTransform(scrollYProgress, [0, 1], [0, 65])
  const contourY = useTransform(scrollYProgress, [0, 1], [0, 48])

  return (
    <div className="pointer-events-none absolute inset-0 z-[5] overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.04),transparent_58%)]" />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_52%_18%,rgba(82,247,255,0.06),transparent_42%)]" />

      <div className="absolute bottom-0 left-1/2 z-[5] w-screen -translate-x-1/2 overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(180deg,transparent_0%,rgba(1,4,8,0.72)_60%,rgba(1,4,8,0.96)_100%)]" />

        <motion.svg
          viewBox="0 0 1440 520"
          className="absolute inset-x-0 bottom-[14%] h-[42%] w-full text-bio/20 opacity-55"
          style={{ y: contourY }}
          preserveAspectRatio="none"
        >
          {contourLines.map((line, index) => (
            <path
              key={index}
              d={line}
              fill="none"
              stroke="currentColor"
              strokeWidth={index === 0 ? 1.4 : 0.95}
              strokeOpacity={index === 0 ? 0.18 : 0.1}
              strokeLinecap="round"
            />
          ))}
        </motion.svg>

        <motion.svg
          viewBox="0 0 1440 520"
          className="absolute inset-x-0 bottom-0 h-[62%] w-full text-[#07101b] opacity-70"
          style={{ y: rearMountainY }}
          preserveAspectRatio="none"
        >
          <path d="M0 520V258l102-45 73-53 82 40 79-70 85-61 96 67 77-31 104 91 88-56 82 53 83-68 79 74 86-41 119 78V520H0Z" fill="currentColor" />
        </motion.svg>

        <motion.svg
          viewBox="0 0 1440 520"
          className="absolute inset-x-0 bottom-0 h-[54%] w-full text-[#050b13] opacity-80"
          style={{ y: midMountainY }}
          preserveAspectRatio="none"
        >
          <path d="M0 520V336l119-81 93 36 104-72 98-104 91 75 101-44 108 101 93-58 101 85 88-70 112 83 123-55 109 67V520H0Z" fill="currentColor" />
          <path
            d="M0 336l119-81 93 36 104-72 98-104 91 75 101-44 108 101 93-58 101 85 88-70 112 83 123-55 109 67"
            fill="none"
            stroke="rgba(82,247,255,0.14)"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </motion.svg>

        <motion.svg
          viewBox="0 0 1440 520"
          className="absolute inset-x-0 bottom-[-2%] h-[44%] w-full text-[#02070d] opacity-90"
          style={{ y: frontMountainY }}
          preserveAspectRatio="none"
        >
          <path d="M0 520V374l103-47 86 54 98-82 114-43 109-125 95 85 96-61 102 90 98-113 77 58 103-85 111 120 107-55 141 79V520H0Z" fill="currentColor" />
          <path
            d="M0 374l103-47 86 54 98-82 114-43 109-125 95 85 96-61 102 90 98-113 77 58 103-85 111 120 107-55 141 79"
            fill="none"
            stroke="rgba(82,247,255,0.18)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </motion.svg>

        <motion.svg
          viewBox="0 0 1440 520"
          className="absolute inset-x-0 bottom-[-8%] h-[34%] w-full text-[#010408]"
          style={{ y: frontMountainY }}
          preserveAspectRatio="none"
        >
          <path d="M0 520V422l134-41 96 46 108-59 103-41 99-87 121 81 105-47 98 85 109-98 108 78 91-31 139 72 130-39V520H0Z" fill="currentColor" />
        </motion.svg>
      </div>

      {clouds.map((cloud, index) => (
        <motion.div
          key={index}
          className="absolute left-[-18%] z-[5] rounded-full bg-white/14 blur-3xl"
          style={{ top: cloud.top, width: cloud.width, height: cloud.width * 0.34, scale: cloud.scale }}
          animate={{ x: [-200, 1000] }}
          transition={{
            duration: cloud.duration,
            repeat: Infinity,
            ease: 'linear',
            delay: cloud.delay,
          }}
        >
          <div className="absolute left-8 top-3 h-14 w-24 rounded-full bg-inherit" />
          <div className="absolute right-10 top-1 h-12 w-20 rounded-full bg-inherit" />
        </motion.div>
      ))}
    </div>
  )
}

export function BottomDecor() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden opacity-[0.13]" aria-hidden="true">
      <div className="absolute inset-x-0 bottom-0 h-72 bg-[radial-gradient(circle_at_bottom,rgba(82,247,255,0.18),transparent_50%)]" />

      {bubbles.map((bubble, index) => (
        <span
          key={index}
          className="absolute bottom-0 h-4 w-4 rounded-full border border-bio/40 bg-white/5 shadow-[0_0_18px_rgba(82,247,255,0.2)] animate-bubble"
          style={{ left: bubble.left, animationDelay: bubble.delay, animationDuration: bubble.duration }}
        />
      ))}

      {fish.map((item, index) => (
        <svg
          key={index}
          viewBox="0 0 60 24"
          className={`absolute text-bio/80 animate-floaty ${item.className}`}
          style={{ animationDelay: item.delay, animationDuration: item.duration }}
          fill="none"
        >
          <path
            d="M5 12c6-7 18-9 28-5l10-5-1 7 10 3-10 3 1 7-10-5c-10 4-22 2-28-5Z"
            fill="currentColor"
          />
          <circle cx="15" cy="10" r="1.4" fill="#010408" />
        </svg>
      ))}

      <div className="absolute left-[12%] bottom-16 h-28 w-14 animate-floaty rounded-full border border-bio/20 bg-gradient-to-b from-bio/20 to-transparent blur-[2px]" />
      <div className="absolute left-[11.2%] bottom-7 h-16 w-1.5 rounded-full bg-bio/25" />
      <div className="absolute right-[12%] bottom-20 h-32 w-16 animate-floaty rounded-full border border-bio/20 bg-gradient-to-b from-bio/15 to-transparent blur-[2px]" />
      <div className="absolute right-[11.4%] bottom-7 h-20 w-1.5 rounded-full bg-bio/25" />
    </div>
  )
}
