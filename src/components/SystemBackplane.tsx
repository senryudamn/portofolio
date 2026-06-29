import { motion } from 'framer-motion'

const binaryRows = ['01001001', '10100110', '00110101', '11001010', '01100111', '10101001']

export function SystemBackplane() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(82,247,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(82,247,255,0.05)_1px,transparent_1px)] bg-[size:48px_48px] opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(82,247,255,0.08),transparent_35%)]" />

      <div className="absolute inset-y-0 left-0 right-0 flex justify-around opacity-20">
        {Array.from({ length: 8 }).map((_, index) => (
          <motion.div
            key={index}
            className="flex flex-col gap-6 font-mono text-[10px] tracking-[0.3em] text-bio"
            initial={{ y: -120 }}
            animate={{ y: [0, 540] }}
            transition={{
              duration: 12 + index,
              repeat: Infinity,
              ease: 'linear',
              delay: index * 0.7,
            }}
          >
            {Array.from({ length: 8 }).map((_, rowIndex) => (
              <span key={`${index}-${rowIndex}`}>{binaryRows[(index + rowIndex) % binaryRows.length]}</span>
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
