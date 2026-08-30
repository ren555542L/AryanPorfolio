import { motion } from 'framer-motion'

const focusAreas = [
  'AI / ML',
  'LLMs',
  'RAG SYSTEMS',
  'NLP',
  'FULL STACK',
  'DATA',
]

function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-5 py-32 md:px-10 md:py-48"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section label */}
        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
          className="mono mb-16 text-[10px] tracking-[0.2em] text-[#6f6962]"
        >
          03 / ABOUT
        </motion.div>

        {/* Main grid */}
        <div className="grid gap-16 md:grid-cols-[1.3fr_0.7fr] md:gap-20">

          {/* Left */}
          <div>

            <motion.h2
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="serif text-[17vw] leading-[0.8] tracking-[-0.06em] text-[#e8e2d8] md:text-[9vw]"
            >
              I BUILD
              <br />

              <span className="text-[#6f6962]">
                INTELLIGENT
              </span>

              <br />

              SYSTEMS.
            </motion.h2>

            {/* Description */}
            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.8,
                delay: 0.15,
              }}
              className="mt-14 max-w-2xl"
            >

              <div className="mb-6 h-px w-16 bg-[#7a1825]" />

              <p className="text-base leading-8 text-[#8f8880] md:text-lg">
                I'm Aryan, a Computer Science student focused on
                building intelligent systems at the intersection of
                AI, machine learning, and software development.
              </p>

              <p className="mt-6 text-base leading-8 text-[#6f6962] md:text-lg">
                I enjoy taking ideas from a rough problem statement
                and turning them into working products — from
                machine-learning applications and recommendation
                systems to LLM-powered applications and RAG systems.
              </p>

            </motion.div>

          </div>

          {/* Right */}
          <motion.div
            initial={{
              opacity: 0,
              x: 40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            className="flex flex-col justify-end"
          >

            {/* Currently */}
            <div className="border-t border-[#292525] pt-6">

              <div className="mono text-[8px] tracking-[0.2em] text-[#7a1825]">
                CURRENTLY
              </div>

              <p className="mt-5 text-sm leading-7 text-[#6f6962]">
                Exploring LLM applications, retrieval-augmented
                generation, NLP, and full-stack development.
              </p>

            </div>

            {/* Focus */}
            <div className="mt-12 border-t border-[#292525] pt-6">

              <div className="mono text-[8px] tracking-[0.2em] text-[#7a1825]">
                FOCUS AREAS
              </div>

              <div className="mt-5 flex flex-wrap gap-2">

                {focusAreas.map((area, index) => (
                  <motion.span
                    key={area}
                    initial={{
                      opacity: 0,
                      y: 10,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      duration: 0.4,
                      delay: 0.25 + index * 0.05,
                    }}
                    className="mono border border-[#292525] px-3 py-2 text-[8px] tracking-[0.12em] text-[#6f6962] transition-all duration-300 hover:border-[#7a1825] hover:text-[#b52a3c]"
                  >
                    {area}
                  </motion.span>
                ))}

              </div>

            </div>

            {/* Education */}
            <div className="mt-12 border-t border-[#292525] pt-6">

              <div className="mono text-[8px] tracking-[0.2em] text-[#7a1825]">
                EDUCATION
              </div>

              <div className="mt-5">

                <div className="serif text-2xl tracking-[-0.02em] text-[#e8e2d8]">
                  B.TECH — COMPUTER SCIENCE
                </div>

                <div className="mono mt-2 text-[8px] tracking-[0.12em] text-[#6f6962]">
                  AI / ML SPECIALIZATION
                </div>

              </div>

              <div className="mt-6">

                <div className="serif text-lg text-[#8f8880]">
                  ARMY PUBLIC SCHOOL
                </div>

                <div className="mono mt-2 text-[8px] tracking-[0.12em] text-[#4f4a46]">
                  10TH & 12TH
                </div>

              </div>

            </div>

          </motion.div>

        </div>

        {/* Bottom statement */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
            delay: 0.2,
          }}
          className="mt-24 border-t border-[#292525] pt-6 md:mt-32"
        >

          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">

            <span className="mono text-[8px] tracking-[0.18em] text-[#4f4a46]">
              BUILDING / LEARNING / ITERATING
            </span>

            <span className="mono text-[8px] tracking-[0.18em] text-[#4f4a46]">
              2026
            </span>

          </div>

        </motion.div>

      </div>
    </section>
  )
}

export default About