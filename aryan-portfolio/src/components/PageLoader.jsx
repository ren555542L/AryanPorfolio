import { motion } from 'framer-motion'

function PageLoader() {
  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: '-100%' }}
      transition={{
        duration: 0.9,
        delay: 1.15,
        ease: [0.76, 0, 0.24, 1],
      }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#090808]"
    >
      <div className="text-center">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            ease: 'easeOut',
          }}
          className="serif text-4xl tracking-[-0.03em] text-[#e8e2d8] md:text-6xl"
        >
          ARYAN SINGH
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.5,
            delay: 0.3,
          }}
          className="mono mt-4 text-[8px] tracking-[0.25em] text-[#6f6962]"
        >
          AI / ML · FULL STACK · LLMs
        </motion.div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{
            duration: 0.6,
            delay: 0.5,
            ease: 'easeOut',
          }}
          className="mx-auto mt-8 h-px w-24 origin-left bg-[#7a1825]"
        />

      </div>
    </motion.div>
  )
}

export default PageLoader