import { motion } from 'framer-motion'
import Magnetic from './Magnetic'

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
}

const line = {
  hidden: {
    opacity: 0,
    y: 80,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-end overflow-hidden px-5 pb-16 pt-32 md:px-10 md:pb-20"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-125 w-175 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7a1825]/[0.035] blur-[150px]" />

      <div className="relative mx-auto w-full max-w-7xl">

        {/* Top metadata */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 1.35,
          }}
          className="mb-10 flex items-center justify-between"
        >
          <span className="mono text-[9px] tracking-[0.2em] text-[#6f6962]">
            01 / INTRO
          </span>

          <span className="mono text-[9px] tracking-[0.2em] text-[#6f6962]">
            INDIA · 2026
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="overflow-hidden"
        >
          <motion.h1
            variants={line}
            className="serif text-[18vw] leading-[0.78] tracking-[-0.07em] text-[#e8e2d8] md:text-[11vw]"
          >
            I BUILD
          </motion.h1>

          <motion.h1
            variants={line}
            className="serif text-[18vw] leading-[0.78] tracking-[-0.07em] text-[#e8e2d8] md:text-[11vw]"
          >
            INTELLIGENT
          </motion.h1>

          <motion.h1
            variants={line}
            className="serif text-[18vw] leading-[0.78] tracking-[-0.07em] text-[#7a1825] md:text-[11vw]"
          >
            SOFTWARE.
          </motion.h1>
        </motion.div>

        {/* Bottom information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 1.05,
          }}
          className="mt-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-md">
            <p className="text-sm leading-7 text-[#6f6962]">
              AI / ML developer building intelligent systems,
              full-stack applications and LLM-powered products.
            </p>
              <motion.a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.5,
                }}
                className="group mt-8 inline-flex items-center gap-3 border-b border-[#292525] pb-2"
              >
                <span className="mono text-[8px] tracking-[0.18em] text-[#6f6962] transition-colors duration-300 group-hover:text-[#e8e2d8]">
                  VIEW RESUME
                </span>

                <span className="text-[#7a1825] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  ↗
                </span>
              </motion.a>
          </div>

          <Magnetic strength={0.2}>
            <a
              href="#work"
              className="group inline-flex items-center gap-4"
            >
              <span className="mono text-[9px] tracking-[0.2em] text-[#e8e2d8] transition-colors duration-300 group-hover:text-[#b52a3c]">
                EXPLORE WORK
              </span>

              <span className="text-lg text-[#7a1825] transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1">
                ↘
              </span>
            </a>
          </Magnetic>
        </motion.div>

      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.8,
          delay: 1.7,
        }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <div className="flex flex-col items-center gap-3">
          <span className="mono text-[7px] tracking-[0.25em] text-[#4f4a46]">
            SCROLL
          </span>

          <motion.div
            animate={{
              y: [0, 7, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="h-8 w-px bg-[#7a1825]/60"
          />
        </div>
      </motion.div>

    </section>
  )
}

export default Hero