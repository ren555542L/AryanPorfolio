import { motion } from 'framer-motion'

const skillGroups = [
  {
    number: '01',
    title: 'INTELLIGENCE',
    skills: [
      'Machine Learning',
      'LLMs',
      'RAG',
      'Scikit-learn',
      'TensorFlow',
      'Keras',
    ],
  },
  {
    number: '02',
    title: 'ENGINEERING',
    skills: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'REST APIs',
      'JavaScript',
    ],
  },
  {
    number: '03',
    title: 'DATA',
    skills: [
      'Python',
      'Pandas',
      'NumPy',
      'Power BI',
      'Tableau',
      'Data Analytics',
    ],
  },
  {
    number: '04',
    title: 'TOOLS',
    skills: [
      'Git',
      'GitHub',
      'VS Code',
      'Postman',
      'MongoDB Atlas',
      'Vercel',
    ],
  },
]

function Skills() {
  return (
    <section
      id="skills"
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
            05 / CAPABILITIES
          </div>

          <h2 className="serif max-w-5xl text-[15vw] leading-[0.82] tracking-[-0.06em] text-[#e8e2d8] md:text-[9vw]">
            WHAT I
            <br />
            <span className="text-[#6f6962]">
              WORK WITH.
            </span>
          </h2>
        </motion.div>

        {/* Skills matrix */}
        <div className="mt-24 grid border-t border-[#292525] md:grid-cols-2">

          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              initial={{
                opacity: 0,
                y: 40,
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
                delay: groupIndex * 0.08,
              }}
              className="border-b border-[#292525] py-10 md:px-8 md:py-12 md:nth-[2n+1]:border-r"
            >

              {/* Group header */}
              <div className="flex items-center justify-between">

                <div className="flex items-center gap-4">

                  <span className="mono text-[8px] tracking-[0.15em] text-[#7a1825]">
                    {group.number}
                  </span>

                  <h3 className="mono text-[9px] tracking-[0.2em] text-[#e8e2d8]">
                    {group.title}
                  </h3>

                </div>

                <span className="mono text-[7px] tracking-[0.15em] text-[#4f4a46]">
                  {String(group.skills.length).padStart(2, '0')} SKILLS
                </span>

              </div>

              {/* Skills */}
              <div className="mt-8">

                {group.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill}
                    initial={{
                      opacity: 0,
                      x: -15,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                    }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay:
                        groupIndex * 0.08 +
                        skillIndex * 0.05,
                    }}
                    className="group flex items-center justify-between border-t border-[#292525] py-4"
                  >

                    <div className="flex items-center gap-4">

                      <span className="mono text-[7px] text-[#4f4a46]">
                        {String(skillIndex + 1).padStart(2, '0')}
                      </span>

                      <span className="serif text-xl text-[#8f8880] transition-all duration-300 group-hover:translate-x-2 group-hover:text-[#e8e2d8]">
                        {skill}
                      </span>

                    </div>

                    <span className="text-sm text-[#4f4a46] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 group-hover:text-[#7a1825]">
                      ↗
                    </span>

                  </motion.div>
                ))}

              </div>

            </motion.div>
          ))}

        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.2,
          }}
          className="mt-10 flex items-center gap-3"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#7a1825]" />

          <span className="mono text-[8px] tracking-[0.16em] text-[#4f4a46]">
            ALWAYS LEARNING · ALWAYS BUILDING
          </span>
        </motion.div>

      </div>
    </section>
  )
}

export default Skills