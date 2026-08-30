import { motion } from 'framer-motion'
import {
  Award,
  BriefcaseBusiness,
  Code2,
  FlaskConical,
  ArrowUpRight,
} from 'lucide-react'

const signals = [
  {
    value: '04+',
    label: 'SELECTED PROJECTS',
    icon: Code2,
  },
  {
    value: '02',
    label: 'INTERNSHIPS',
    icon: BriefcaseBusiness,
  },
  {
    value: '01',
    label: 'AWS CERTIFICATION',
    icon: Award,
  },
]

const status = [
  {
    label: 'AI / ML SPECIALIZATION',
    state: 'ACTIVE',
  },
  {
    label: 'RAG CUSTOMER SUPPORT',
    state: 'BUILDING',
  },
  {
    label: 'HINGLISH + EMOJI RESEARCH',
    state: 'IN PROGRESS',
  },
  {
    label: 'FULL STACK DEVELOPMENT',
    state: 'ACTIVE',
  },
]

function Signal() {
  return (
    <section
      id="signal"
      className="relative px-5 py-32 md:px-10 md:py-48"
    >
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="mono mb-6 text-[10px] tracking-[0.2em] text-[#6f6962]">
            06 / SIGNAL
          </div>

          <h2 className="serif max-w-3xl text-5xl leading-[0.95] tracking-[-0.04em] text-[#e8e2d8] md:text-7xl">
            A few signals
            <br />
            <span className="text-[#7a1825]">
              worth noticing.
            </span>
          </h2>
        </motion.div>


        {/* Numbers */}
        <div className="grid border-y border-[#292525] md:grid-cols-3">

          {signals.map((signal, index) => {
            const Icon = signal.icon

            return (
              <motion.div
                key={signal.label}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                className="group border-b border-[#292525] p-6 last:border-b-0 md:border-b-0 md:border-r md:p-10 md:last:border-r-0"
              >

                <div className="mb-12 flex items-center justify-between">

                  <span className="mono text-[9px] tracking-[0.15em] text-[#4f4a46]">
                    0{index + 1}
                  </span>

                  <Icon
                    size={16}
                    strokeWidth={1.3}
                    className="text-[#4f4a46] transition-colors duration-300 group-hover:text-[#7a1825]"
                  />

                </div>


                <div className="serif text-6xl tracking-[-0.04em] text-[#e8e2d8] md:text-7xl">
                  {signal.value}
                </div>

                <div className="mono mt-3 text-[9px] tracking-[0.15em] text-[#6f6962]">
                  {signal.label}
                </div>

              </motion.div>
            )
          })}

        </div>


        {/* Status board */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="mt-20 border border-[#292525] bg-[#0d0b0b]"
        >

          <div className="flex items-center justify-between border-b border-[#292525] px-5 py-4 md:px-7">

            <div className="flex items-center gap-3">

              <FlaskConical
                size={14}
                strokeWidth={1.3}
                className="text-[#7a1825]"
              />

              <span className="mono text-[9px] tracking-[0.18em] text-[#6f6962]">
                SYSTEM STATUS
              </span>

            </div>

            <span className="mono text-[8px] tracking-[0.15em] text-[#4f4a46]">
              LIVE
            </span>

          </div>


          <div>
            {status.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="group flex flex-col gap-3 border-b border-[#292525] px-5 py-5 last:border-b-0 sm:flex-row sm:items-center sm:justify-between md:px-7"
              >

                <div className="flex items-center gap-4">

                  <motion.span
                    animate={{
                      opacity: [0.35, 1, 0.35],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.2,
                    }}
                    className="h-1.5 w-1.5 rounded-full bg-[#7a1825]"
                  />

                  <span className="mono text-[9px] tracking-[0.13em] text-[#8e8880] transition-colors duration-300 group-hover:text-[#e8e2d8]">
                    {item.label}
                  </span>

                </div>

                <span className="mono pl-6 text-[8px] tracking-[0.15em] text-[#4f4a46] sm:pl-0">
                  {item.state}
                </span>

              </motion.div>
            ))}
          </div>

        </motion.div>


        {/* Small closing statement */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-14 flex items-center justify-between"
        >

          <span className="mono max-w-xs text-[8px] leading-5 tracking-[0.1em] text-[#4f4a46]">
            ALWAYS LEARNING.
            <br />
            ALWAYS BUILDING.
          </span>

          <ArrowUpRight
            size={18}
            className="text-[#7a1825]"
          />

        </motion.div>

      </div>
    </section>
  )
}

export default Signal