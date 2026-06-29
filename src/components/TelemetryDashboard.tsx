import { motion } from 'framer-motion'
import type { SkillMetric } from '../data'

type TelemetryDashboardProps = {
  items: SkillMetric[]
}

function TelemetryGauge({ item, index }: { item: SkillMetric; index: number }) {
  const radius = 54
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference - (item.value / 100) * circumference
  const needleRotation = -130 + (item.value / 100) * 260
  const gradientId = `telemetry-gradient-${index}`

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="group industrial-shell rounded-[2rem] border border-white/10 p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-monoDisplay text-[10px] uppercase tracking-[0.3em] text-bio/75">
            {item.loadLabel}
          </p>
          <h3 className="mt-3 text-xl font-semibold text-white">{item.label}</h3>
        </div>
        <span className="rounded-full border border-bio/20 bg-bio/10 px-3 py-1 font-monoDisplay text-xs text-bio">
          {item.value}%
        </span>
      </div>

      <div className="mt-8 flex flex-col items-center gap-6 lg:flex-row lg:items-center">
        <div className="relative flex h-40 w-40 items-center justify-center">
          <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
            <circle cx="70" cy="70" r={radius} stroke="rgba(255,255,255,0.08)" strokeWidth="10" fill="none" />
            <motion.circle
              cx="70"
              cy="70"
              r={radius}
              stroke={`url(#${gradientId})`}
              strokeWidth="10"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              whileInView={{ strokeDashoffset: dashOffset }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 1.15, delay: 0.1 + index * 0.08, ease: 'easeOut' }}
            />
            <defs>
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#52f7ff" />
                <stop offset="100%" stopColor="#2dd4bf" />
              </linearGradient>
            </defs>
          </svg>

          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ rotate: -130 }}
            whileInView={{ rotate: needleRotation }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1, delay: 0.18 + index * 0.08, ease: 'easeOut' }}
          >
            <div className="h-14 w-1 rounded-full bg-gradient-to-t from-bio/20 via-bio to-white shadow-[0_0_14px_rgba(82,247,255,0.5)]" />
          </motion.div>

          <div className="absolute h-4 w-4 rounded-full border border-bio/20 bg-slate-950 shadow-[0_0_16px_rgba(82,247,255,0.25)]" />
          <div className="absolute flex flex-col items-center">
            <span className="font-monoDisplay text-2xl font-semibold text-white">{item.value}</span>
            <span className="font-monoDisplay text-[10px] uppercase tracking-[0.3em] text-slate-400">
              Load
            </span>
          </div>
        </div>

        <p className="max-w-xs text-sm leading-7 text-slate-300">{item.detail}</p>
      </div>
    </motion.article>
  )
}

export function TelemetryDashboard({ items }: TelemetryDashboardProps) {
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      {items.map((item, index) => (
        <TelemetryGauge key={item.label} item={item} index={index} />
      ))}
    </div>
  )
}
