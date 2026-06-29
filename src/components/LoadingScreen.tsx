import { motion } from 'framer-motion'

type LoadingScreenProps = {
  isLoading: boolean
}

export function LoadingScreen({ isLoading }: LoadingScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{
        opacity: isLoading ? 1 : 0,
        pointerEvents: isLoading ? 'auto' : 'none',
      }}
      transition={{ duration: 0.7, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_30%),linear-gradient(180deg,#11161f_0%,#09121d_52%,#02060a_100%)]"
      aria-hidden={!isLoading}
    >
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-bio/10 blur-3xl" />
      </div>

      <div className="relative flex flex-col items-center gap-8 px-6 text-center">
        <div className="relative flex h-36 w-36 items-center justify-center">
          <motion.svg
            viewBox="0 0 120 120"
            className="absolute h-28 w-28 text-white/85"
            initial={{ opacity: 1, scale: 1, rotate: 0 }}
            animate={{
              opacity: isLoading ? [1, 1, 0] : 0,
              scale: isLoading ? [1, 1.04, 0.82] : 0.82,
              rotate: isLoading ? [0, 0, -8] : -8,
            }}
            transition={{ duration: 1.45, times: [0, 0.68, 1], ease: 'easeInOut' }}
            fill="none"
          >
            <path
              d="M18 84 41 42l17 27 13-18 31 33H18Z"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </motion.svg>

          <motion.svg
            viewBox="0 0 120 120"
            className="absolute h-28 w-28 text-bio"
            initial={{ opacity: 0, scale: 0.75, y: 16 }}
            animate={{
              opacity: isLoading ? [0, 0.2, 1] : 0,
              scale: isLoading ? [0.75, 0.92, 1.05] : 0.9,
              y: isLoading ? [16, 8, 0] : 8,
            }}
            transition={{ duration: 1.7, delay: 0.85, ease: 'easeOut' }}
            fill="none"
          >
            <path
              d="M18 67c11-8 21-8 32 0s21 8 32 0 21-8 32 0"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="84" cy="42" r="8" stroke="currentColor" strokeWidth="3" />
            <path d="M84 34v-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </motion.svg>

          <motion.div
            className="absolute h-28 w-28 rounded-full border border-bio/30"
            animate={{
              scale: isLoading ? [0.9, 1.12, 1.2] : 1.18,
              opacity: isLoading ? [0.25, 0.5, 0] : 0,
            }}
            transition={{ duration: 1.7, delay: 1, ease: 'easeOut' }}
          />
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.38em] text-bio/80">
            Peak to Deep
          </p>
          <motion.p
            className="mt-4 max-w-sm text-sm leading-7 text-slate-300"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: isLoading ? 1 : 0, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
          >
            Descending from the summit into deeper layers of engineering, story, and imagination.
          </motion.p>
        </div>
      </div>
    </motion.div>
  )
}
