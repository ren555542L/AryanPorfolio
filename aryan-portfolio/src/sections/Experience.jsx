import { motion } from 'framer-motion'

const education = [
  {
    period: 'CURRENT',
    institution: 'KIET GROUP OF INSTITUTIONS',
    degree: 'B.TECH — CSE / AI & ML',
    description:
      'Computer Science Engineering with a specialization in Artificial Intelligence and Machine Learning.',
  },
  {
    period: 'SCHOOL',
    institution: 'ARMY PUBLIC SCHOOL, S.P. MARG',
    degree: 'CLASS X & XII',
    description:
      'Completed secondary and senior secondary education in Lucknow.',
  },
]

const experience = [
  {
    period: 'INTERNSHIP',
    institution: 'INTERNPE',
    degree: 'DATA / MACHINE LEARNING',
    description:
      'Worked on practical machine learning development, including a diabetes prediction application using Python and Scikit-learn.',
  },
  {
    period: 'INTERNSHIP',
    institution: 'DECODELABS',
    degree: 'DATA ANALYST',
    description:
      'Worked with data analysis and visualization workflows to extract useful insights from datasets.',
  },
]

function TimelineItem({ item, index }) {
  return (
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
        margin: '-80px',
      }}
      transition={{
        duration: 0.7,
        delay: index * 0.08,
      }}
      className="group grid gap-5 border-b border-[#292525] py-8 md:grid-cols-[120px_1fr]"
    >
      <div className="mono text-[8px] tracking-[0.16em] text-[#7a1825]">
        {item.period}
      </div>

      <div>
        <h4 className="mono text-[9px] tracking-[0.16em] text-[#4f4a46]">
          {item.institution}
        </h4>

        <h3 className="serif mt-3 text-2xl tracking-[-0.02em] text-[#e8e2d8] transition-colors duration-300 group-hover:text-[#b52a3c] md:text-3xl">
          {item.degree}
        </h3>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-[#6f6962]">
          {item.description}
        </p>
      </div>
    </motion.div>
  )
}

function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden px-5 py-32 md:px-10 md:py-48"
    >
      <div className="mx-auto max-w-7xl">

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
          }}
        >
          <div className="mono mb-10 text-[10px] tracking-[0.2em] text-[#6f6962]">
            03 / EXPERIENCE
          </div>

          <h2 className="serif max-w-5xl text-[15vw] leading-[0.82] tracking-[-0.06em] text-[#e8e2d8] md:text-[9vw]">
            WHERE I'VE
            <br />
            <span className="text-[#6f6962]">
              BEEN.
            </span>
          </h2>
        </motion.div>

        <div className="mt-24 grid gap-20 md:grid-cols-2 md:gap-16">

          {/* Education */}
          <motion.div
            initial={{
              opacity: 0,
              x: -30,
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
            }}
          >
            <div className="mb-2 flex items-center justify-between border-b border-[#292525] pb-5">
              <h3 className="mono text-[9px] tracking-[0.2em] text-[#e8e2d8]">
                EDUCATION
              </h3>

              <span className="mono text-[8px] text-[#4f4a46]">
                02
              </span>
            </div>

            {education.map((item, index) => (
              <TimelineItem
                key={item.institution}
                item={item}
                index={index}
              />
            ))}
          </motion.div>

          {/* Experience */}
          <motion.div
            initial={{
              opacity: 0,
              x: 30,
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
            }}
          >
            <div className="mb-2 flex items-center justify-between border-b border-[#292525] pb-5">
              <h3 className="mono text-[9px] tracking-[0.2em] text-[#e8e2d8]">
                EXPERIENCE
              </h3>

              <span className="mono text-[8px] text-[#4f4a46]">
                02
              </span>
            </div>

            {experience.map((item, index) => (
              <TimelineItem
                key={item.institution}
                item={item}
                index={index}
              />
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default Experience