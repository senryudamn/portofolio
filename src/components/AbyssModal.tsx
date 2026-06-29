import { AnimatePresence, motion } from 'framer-motion'

type AbyssModalProps = {
  isOpen: boolean
  onClose: () => void
}

export function AbyssModal({ isOpen, onClose }: AbyssModalProps) {
  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/70 px-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="relative w-full max-w-2xl overflow-hidden rounded-[2rem] border border-bio/20 bg-[linear-gradient(180deg,rgba(15,23,42,0.92),rgba(2,6,10,0.95))] p-8 shadow-[0_0_45px_rgba(82,247,255,0.14)]"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="abyssal-poem-title"
          >
            <div className="pointer-events-none absolute inset-0 opacity-30">
              <div className="absolute left-8 top-8 h-32 w-32 rounded-full bg-bio/10 blur-3xl" />
              <div className="absolute bottom-6 right-8 h-40 w-40 rounded-full bg-tealglow/10 blur-3xl" />
            </div>

            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-bio/80">
                Hidden Chamber
              </p>
              <h3
                id="abyssal-poem-title"
                className="mt-4 font-display text-3xl font-semibold tracking-tight text-white"
              >
                Logika yang Menunggu
              </h3>

              <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                <p className="font-serif text-lg italic leading-9 text-slate-200">
                  Di antara kabel, cahaya, dan jeda yang sunyi,
                  <br />
                  ada logika yang belum selesai kuterjemahi.
                  <br />
                  Mesin bisa bergerak, sensor bisa memahami,
                  <br />
                  namun ada bait-bait kecil yang masih menunggu untuk kuisi.
                </p>
                <p className="mt-5 text-sm leading-7 text-slate-400">
                  Placeholder stanza. I will edit this poem later to reveal more of the quiet
                  currents behind the engineering process.
                </p>
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-bio/30 bg-bio/10 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-bio/20 hover:text-bio"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
