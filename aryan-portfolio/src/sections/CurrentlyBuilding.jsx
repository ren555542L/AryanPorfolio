import { motion } from 'framer-motion'

const currentWork = [
  {
    number: '01',
    title: 'RAG CUSTOMER SUPPORT',
    description:
      'Integrating a retrieval-augmented generation system into a MERN e-commerce website to provide grounded, context-aware customer support.',
    status: 'IN PROGRESS',
    type: 'BUILDING',
  },
  {
    number: '02',
    title: 'EMOTION RECOGNITION',
    description:
      'Researching emotion recognition in Hinglish and emoji-rich text using LLMs, with the goal of developing and publishing the work.',
    status: 'RESEARCH',
    type: 'NLP / LLM',
  },
]

function CurrentlyBuilding() {
  return (
    <section
      id="signal"
      className="relative overflow-hidden px-5 py-32 md:px-10 md:py-48"
    >
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="mono mb-10 text-[10px] tracking-[0.2em] text-[#6f6962]">
            06 / CURRENTLY
          </div>

          <h2 className="serif max-w-5xl text-[15vw] leading-[0.82] tracking-[-0.06em] text-[#e8e2d8] md:text-[9vw]">
            WHAT'S
            <br />
            <span className="text-[#6f6962]">
              ON MY MIND.
            </span>
          </h2>
        </motion.div>

        {/* Current work */}
        <div className="mt-24 border-t border-[#292525]">

          {currentWork.map((work, index) => (
            <motion.article
              key={work.number}
              initial={{
                opacity: 0,
                y: 35,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                margin: '-80px',
              }}
              transition={{
                duration: 0.8,
                delay: index * 0.12,
              }}
              className="group grid border-b border-[#292525] py-10 md:grid-cols-[100px_1fr_220px] md:items-start md:gap-10 md:py-14"
            >

              {/* Number */}
              <div className="mono mb-6 text-[9px] tracking-[0.18em] text-[#7a1825] md:mb-0">
                {work.number}
              </div>

              {/* Main content */}
              <div>

                <div className="flex flex-wrap items-center gap-4">

                  <h3 className="serif text-3xl tracking-[-0.03em] text-[#e8e2d8] transition-colors duration-300 group-hover:text-[#b52a3c] md:text-5xl">
                    {work.title}
                  </h3>

                  <span className="mono border border-[#292525] px-2 py-1 text-[7px] tracking-[0.12em] text-[#4f4a46]">
                    {work.type}
                  </span>

                </div>

                <p className="mt-5 max-w-2xl text-sm leading-7 text-[#6f6962]">
                  {work.description}
                </p>

              </div>

              {/* Status */}
              <div className="mt-8 md:mt-0 md:text-right">

                <div className="mono mb-3 text-[7px] tracking-[0.18em] text-[#4f4a46]">
                  STATUS
                </div>

                <div className="flex items-center gap-2 md:justify-end">

                  <motion.span
                    animate={{
                      opacity: [0.35, 1, 0.35],
                      scale: [0.85, 1, 0.85],
                    }}
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="h-2 w-2 rounded-full bg-[#7a1825]"
                  />

                  <span className="mono text-[9px] tracking-[0.15em] text-[#8f8880]">
                    {work.status}
                  </span>

                </div>

              </div>

            </motion.article>
          ))}

        </div>

        {/* Bottom signal */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.2,
          }}
          className="mt-10 flex flex-col gap-3 md:flex-row md:items-center md:justify-between"
        >
          <span className="mono text-[8px] tracking-[0.16em] text-[#4f4a46]">
            THE WORK DOESN'T STOP AT DEPLOYMENT.
          </span>

          <span className="mono text-[8px] tracking-[0.16em] text-[#4f4a46]">
            BUILD · TEST · LEARN · REPEAT
          </span>
        </motion.div>

      </div>
    </section>
  )
}

export default CurrentlyBuilding