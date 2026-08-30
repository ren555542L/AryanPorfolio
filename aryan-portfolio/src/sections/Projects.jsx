import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

import ragImage from '../assets/rag.png'
import fitpathImage from '../assets/fitpath.png'
import grievanceImage from '../assets/grievancesystem.png'
import gameImage from '../assets/game-recommender.png'

const projects = [
  {
    number: '01',
    title: 'RAG CUSTOMER SUPPORT',
    category: 'AI / LLM',
    status: 'COMPLETED',
    description:
      'A retrieval-augmented AI customer support system designed to provide grounded answers from a project-specific knowledge base.',
    problem:
      'General-purpose LLMs can generate answers that sound convincing but are not necessarily grounded in the information provided by a specific business.',
    approach:
      'Built a retrieval pipeline that converts documents into embeddings, stores them in FAISS, retrieves relevant chunks using similarity search, and passes the retrieved context to an LLM.',
    details:
      'The system uses semantic retrieval to find the most relevant pieces of information before generating an answer. Similarity thresholds and controlled retrieval help reduce irrelevant context and improve answer grounding.',
    tags: ['RAG', 'LLM', 'PYTHON', 'FAISS'],
    image: ragImage,
    featured: true,
  },

  {
    number: '02',
    title: 'FITPATH AI',
    category: 'AI / LLM',
    status: 'COMPLETED',
    description:
      'An AI-powered fitness platform focused on personalized routines, safer recommendations, and practical daily habits.',
    problem:
      'Many fitness platforms provide generic workout recommendations without considering the users age, available equipment, comfort level, or safety constraints.',
    approach:
      'Designed a personalized fitness experience that considers user-specific information and focuses on practical home workouts, daily habits, posture, stamina, and flexibility.',
    details:
      'The platform emphasizes safety-first recommendations rather than bodybuilding-oriented plans. The interface is designed to make fitness guidance approachable and practical for everyday users.',
    tags: ['AI / ML', 'PYTHON', 'LLM'],
    image: fitpathImage,
  },

  {
    number: '03',
    title: 'SMART GRIEVANCE',
    category: 'FULL STACK',
    status: 'COMPLETED',
    description:
      'A full-stack grievance management platform for submitting, tracking, and managing public complaints.',
    problem:
      'Traditional grievance systems can make it difficult for citizens to submit complaints and track their progress while administrators need a centralized way to manage incoming issues.',
    approach:
      'Built a full-stack application with React on the frontend, Node.js and Express on the backend, and MongoDB for persistent data storage.',
    details:
      'The platform provides grievance submission, status tracking, administrative management, and structured complaint information through a centralized interface.',
    tags: ['MERN', 'REACT', 'NODE', 'MONGODB'],
    image: grievanceImage,
  },

  {
    number: '04',
    title: 'GAME RECOMMENDER',
    category: 'MACHINE LEARNING',
    status: 'COMPLETED',
    description:
      'A recommendation system that suggests games based on user preferences and game-related similarity.',
    problem:
      'With thousands of games available, finding something similar to a game a user already enjoys can be difficult.',
    approach:
      'Built a recommendation pipeline that analyzes game information and calculates similarity between games to generate relevant recommendations.',
    details:
      'The system uses machine learning and similarity-based recommendation techniques to identify games that share relevant characteristics with the users selected game.',
    tags: ['MACHINE LEARNING', 'PYTHON', 'RECOMMENDATION'],
    image: gameImage,
  },
]


function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = originalOverflow
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black/70 p-4 backdrop-blur-md md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >

          {/* Backdrop */}
          <div
            className="absolute inset-0"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{
              opacity: 0,
              y: 40,
              scale: 0.97,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 30,
              scale: 0.97,
            }}
            transition={{
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(event) => event.stopPropagation()}
            className="relative z-10 flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden border border-[#292525] bg-[#090808] shadow-2xl"
          >

            {/* Modal Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-[#292525] bg-[#090808] px-5 py-4 md:px-8">

              <div className="flex items-center gap-4">

                <span className="mono text-[9px] tracking-[0.2em] text-[#7a1825]">
                  {project.number}
                </span>

                <span className="mono text-[8px] tracking-[0.16em] text-[#6f6962]">
                  {project.category}
                </span>

              </div>

              <button
                type="button"
                onClick={onClose}
                className="group flex items-center gap-3"
              >
                <span className="mono text-[8px] tracking-[0.15em] text-[#4f4a46] transition-colors duration-300 group-hover:text-[#e8e2d8]">
                  CLOSE
                </span>

                <span className="text-xl leading-none text-[#6f6962] transition-transform duration-300 group-hover:rotate-90 group-hover:text-[#7a1825]">
                  ×
                </span>
              </button>

            </div>


            {/* SCROLLABLE CONTENT */}
            <div
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
              onWheel={(event) => event.stopPropagation()}
            >

              <div className="p-5 md:p-8 lg:p-10">

                {/* Status */}
                <div className="mono mb-5 text-[8px] tracking-[0.18em] text-[#6f6962]">
                  {project.status}
                </div>


                {/* Title */}
                <h2 className="serif max-w-4xl text-5xl leading-[0.9] tracking-[-0.04em] text-[#e8e2d8] md:text-7xl">
                  {project.title}
                </h2>


                {/* Image */}
                <div className="mt-10 overflow-hidden border border-[#292525] bg-[#111010]">

                  <img
                    src={project.image}
                    alt={project.title}
                    className="block w-full object-cover"
                  />

                </div>


                {/* Description */}
                <div className="mt-10 max-w-3xl">

                  <p className="text-base leading-7 text-[#8f8880] md:text-lg md:leading-8">
                    {project.description}
                  </p>

                </div>


                {/* Problem + Approach */}
                <div className="mt-12 grid gap-10 border-t border-[#292525] pt-10 md:grid-cols-2">

                  <div>

                    <div className="mono mb-4 text-[8px] tracking-[0.2em] text-[#7a1825]">
                      01 / PROBLEM
                    </div>

                    <p className="text-sm leading-7 text-[#6f6962]">
                      {project.problem}
                    </p>

                  </div>


                  <div>

                    <div className="mono mb-4 text-[8px] tracking-[0.2em] text-[#7a1825]">
                      02 / APPROACH
                    </div>

                    <p className="text-sm leading-7 text-[#6f6962]">
                      {project.approach}
                    </p>

                  </div>

                </div>


                {/* Details */}
                <div className="mt-10 border-t border-[#292525] pt-10">

                  <div className="mono mb-4 text-[8px] tracking-[0.2em] text-[#7a1825]">
                    03 / DETAILS
                  </div>

                  <p className="max-w-3xl text-sm leading-7 text-[#6f6962]">
                    {project.details}
                  </p>

                </div>


                {/* Tech Stack */}
                <div className="mt-10 border-t border-[#292525] pt-10">

                  <div className="mono mb-5 text-[8px] tracking-[0.2em] text-[#7a1825]">
                    STACK
                  </div>

                  <div className="flex flex-wrap gap-2">

                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="mono border border-[#292525] px-3 py-2 text-[8px] tracking-[0.12em] text-[#6f6962]"
                      >
                        {tag}
                      </span>
                    ))}

                  </div>

                </div>


                {/* Bottom spacing */}
                <div className="h-20" />

              </div>

            </div>

          </motion.div>

        </motion.div>
      )}
    </AnimatePresence>
  )
}


function ProjectCard({ project, index, onOpen }) {
  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 60,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        margin: '-100px',
      }}
      transition={{
        duration: 0.8,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group cursor-pointer"
      role="button"
      tabIndex={0}
      onClick={() => onOpen(project)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onOpen(project)
        }
      }}
    >
      {/* Image */}
      <div className="relative overflow-hidden border border-[#292525] bg-[#111010]">

        <motion.img
          src={project.image}
          alt={project.title}
          className={`w-full object-cover ${
            project.featured
              ? 'aspect-[16/8]'
              : 'aspect-[16/10]'
          }`}
          whileHover={{
            scale: 1.04,
          }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        />

        {/* Hover overlay */}
        <div className="pointer-events-none absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/25" />


        {/* Number */}
        <div className="absolute left-5 top-5 mono text-[9px] tracking-[0.2em] text-[#e8e2d8] opacity-70">
          {project.number}
        </div>


        {/* View indicator */}
        <div className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center border border-[#e8e2d8]/30 bg-[#090808]/70 text-lg text-[#e8e2d8] opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100">
          ↗
        </div>

      </div>


      {/* Info */}
      <div className="mt-6">

        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">

          <div>

            <h3 className="serif text-3xl tracking-[-0.03em] text-[#e8e2d8] transition-colors duration-300 group-hover:text-[#b52a3c] md:text-4xl">
              {project.title}
            </h3>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#6f6962]">
              {project.description}
            </p>

          </div>


          <span className="mono shrink-0 text-[9px] tracking-[0.15em] text-[#4f4a46]">
            VIEW PROJECT ↗
          </span>

        </div>


        {/* Tags */}
        <div className="mt-5 flex flex-wrap gap-2">

          {project.tags.map((tag) => (
            <span
              key={tag}
              className="mono border border-[#292525] px-3 py-1.5 text-[8px] tracking-[0.12em] text-[#6f6962] transition-colors duration-300 group-hover:border-[#4a252b] group-hover:text-[#8f8880]"
            >
              {tag}
            </span>
          ))}

        </div>


        {/* Accent line */}
        <div className="mt-7 h-px w-full bg-[#292525]">

          <div className="h-px w-0 bg-[#7a1825] transition-all duration-700 group-hover:w-full" />

        </div>

      </div>

    </motion.article>
  )
}


function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <>
      <section
        id="work"
        className="relative px-5 py-32 md:px-10 md:py-48"
      >

        <div className="mx-auto max-w-7xl">

          {/* Section heading */}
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
            className="mb-20"
          >

            <div className="mono mb-8 text-[10px] tracking-[0.2em] text-[#6f6962]">
              02 / SELECTED WORK
            </div>


            <h2 className="serif max-w-5xl text-[15vw] leading-[0.82] tracking-[-0.06em] text-[#e8e2d8] md:text-[9vw]">
              THINGS

              <br />

              <span className="text-[#6f6962]">
                I'VE BUILT.
              </span>

            </h2>

          </motion.div>


          {/* Projects */}
          <div className="grid gap-20 md:grid-cols-2 md:gap-x-8 md:gap-y-32">

            {projects.map((project, index) => (
              <ProjectCard
                key={project.number}
                project={project}
                index={index}
                onOpen={setSelectedProject}
              />
            ))}

          </div>

        </div>

      </section>


      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  )
}


export default Projects