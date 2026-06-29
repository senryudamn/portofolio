import { AnimatePresence, motion } from 'framer-motion'

type RebootOverlayProps = {
  isActive: boolean
}

export function RebootOverlay({ isActive }: RebootOverlayProps) {
  return (
    <AnimatePresence>
      {isActive ? (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[120] overflow-hidden bg-black"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          aria-hidden="true"
        >
          <motion.div
            className="absolute inset-x-0 top-1/2 h-1 bg-bio shadow-[0_0_30px_rgba(82,247,255,0.95)]"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: [0.2, 1, 0], opacity: [0, 1, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, times: [0, 0.25, 0.8, 1], ease: 'easeInOut' }}
          />

          {Array.from({ length: 12 }).map((_, index) => (
            <motion.div
              key={index}
              className="absolute left-0 right-0 h-[6%] bg-white/5"
              style={{ top: `${index * 8}%` }}
              initial={{ x: '-100%' }}
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 0.25, delay: index * 0.03, ease: 'linear' }}
            />
          ))}

          <motion.p
            className="absolute left-1/2 top-[58%] -translate-x-1/2 font-monoDisplay text-xs uppercase tracking-[0.4em] text-bio"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.5, 0] }}
            transition={{ duration: 1 }}
          >
            System Reboot
          </motion.p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
