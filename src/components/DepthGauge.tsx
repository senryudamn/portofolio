import { useMemo, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'

function formatDepthValue(value: number) {
  const rounded = Math.round(value)
  const abs = Math.abs(rounded).toLocaleString('en-US')

  if (rounded > 0) {
    return `+${abs} mdpl`
  }

  if (rounded === 0) {
    return '0 mdpl'
  }

  return `-${abs}m`
}

function getZoneLabel(value: number) {
  if (value > 1200) {
    return 'Summit'
  }

  if (value >= -250) {
    return 'Sea Level'
  }

  if (value >= -5000) {
    return 'Midwater'
  }

  return 'Abyss'
}

export function DepthGauge() {
  const { scrollYProgress } = useScroll()
  const mappedDepth = useTransform(scrollYProgress, [0, 0.24, 1], [3000, 0, -10994])
  const gaugeHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const [depthValue, setDepthValue] = useState(3000)

  useMotionValueEvent(mappedDepth, 'change', (latest) => {
    setDepthValue(latest)
  })

  const zoneLabel = useMemo(() => getZoneLabel(depthValue), [depthValue])

  return (
    <div className="pointer-events-none fixed right-3 top-1/2 z-50 hidden -translate-y-1/2 md:block lg:right-4">
      <div className="pointer-events-auto flex w-[72px] flex-col items-center rounded-[1.2rem] border border-bio/20 bg-slate-950/50 px-2.5 py-3 opacity-55 shadow-[0_0_24px_rgba(82,247,255,0.12)] backdrop-blur-xl transition-opacity duration-300 hover:opacity-100 lg:w-[78px] lg:rounded-[1.35rem] lg:px-3 lg:py-4">
        <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-bio/75">Gauge</p>

        <div className="mt-3 flex h-32 w-full justify-center lg:h-36">
          <div className="relative flex h-full w-1.5 items-end rounded-full bg-white/10">
            <motion.div
              className="absolute bottom-0 left-0 w-full rounded-full bg-gradient-to-t from-bio via-tealglow to-white shadow-[0_0_18px_rgba(82,247,255,0.55)]"
              style={{ height: gaugeHeight }}
            />
          </div>
        </div>

        <motion.p
          key={formatDepthValue(depthValue)}
          initial={{ opacity: 0.6, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
          className="mt-3 text-center font-mono text-[10px] font-semibold tracking-[0.05em] text-white lg:text-[11px]"
        >
          {formatDepthValue(depthValue)}
        </motion.p>

        <p className="mt-1.5 text-center font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400 lg:tracking-[0.2em]">
          {zoneLabel}
        </p>
      </div>
    </div>
  )
}
