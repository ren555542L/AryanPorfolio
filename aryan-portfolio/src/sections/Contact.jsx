import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Mail,
} from 'lucide-react'

const CONTACT = {
  email: 'your-email@example.com',
  github: 'https://github.com/',
  linkedin: 'https://www.linkedin.com/',
}

const links = [
  {
    label: 'EMAIL',
    value: 'GET IN TOUCH',
    href: `mailto:${CONTACT.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: 'GITHUB',
    value: 'VIEW CODE',
    href: CONTACT.github,
    icon: ArrowUpRight,
    external: true,
  },
  {
    label: 'LINKEDIN',
    value: 'CONNECT',
    href: CONTACT.linkedin,
    icon: ArrowUpRight,
    external: true,
  },
]

function Contact() {
  return (
    <section
      id="contact"
      className="relative min-h-screen overflow-hidden px-5 pb-8 pt-32 md:px-10 md:pt-48"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute bottom-[-200px] left-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-x-1/2 rounded-full bg-[#7a1825]/[0.05] blur-[150px]" />

      <div className="relative mx-auto flex min-h-[calc(100vh-13rem)] max-w-7xl flex-col justify-between">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="mono mb-10 text-[10px] tracking-[0.2em] text-[#6f6962]">
            07 / CONTACT
          </div>

          <h2 className="serif max-w-6xl text-[17vw] leading-[0.8] tracking-[-0.06em] text-[#e8e2d8] md:text-[10vw]">
            HAVE SOMETHING
            <br />
            <span className="text-[#6f6962]">
              WORTH BUILDING?
            </span>
          </h2>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.15,
          }}
          className="mt-20"
        >
          <a
            href={`mailto:${CONTACT.email}`}
            className="group inline-flex items-center gap-5"
          >
            <span className="serif text-6xl leading-none tracking-[-0.04em] text-[#7a1825] transition-colors duration-500 group-hover:text-[#e8e2d8] md:text-[9vw]">
              LET'S TALK.
            </span>

            <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#292525] transition-all duration-500 group-hover:border-[#7a1825] group-hover:bg-[#7a1825]/10 md:h-16 md:w-16">
              <ArrowUpRight
                size={22}
                className="transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </span>
          </a>
        </motion.div>

        {/* Links */}
        <div className="mt-24 grid border-t border-[#292525] md:grid-cols-3">

          {links.map((link, index) => {
            const Icon = link.icon

            return (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noreferrer' : undefined}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                className="group flex items-center justify-between border-b border-[#292525] py-6 md:border-r md:px-6 md:last:border-r-0"
              >
                <div className="flex items-center gap-4">

                  <Icon
                    size={15}
                    strokeWidth={1.3}
                    className="text-[#4f4a46] transition-colors duration-300 group-hover:text-[#7a1825]"
                  />

                  <div>
                    <div className="mono text-[9px] tracking-[0.16em] text-[#6f6962]">
                      {link.label}
                    </div>

                    <div className="mono mt-2 text-[8px] tracking-[0.12em] text-[#4f4a46]">
                      {link.value}
                    </div>
                  </div>

                </div>

                <ArrowUpRight
                  size={14}
                  className="text-[#4f4a46] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#7a1825]"
                />
              </motion.a>
            )
          })}

        </div>

        {/* Footer */}
        <footer className="mt-16 flex flex-col gap-5 border-t border-[#292525] pt-6 md:flex-row md:items-end md:justify-between">

          <div>
            <div className="serif text-xl text-[#e8e2d8]">
              ARYAN SINGH
            </div>

            <div className="mono mt-2 text-[8px] tracking-[0.14em] text-[#4f4a46]">
              AI / ML · FULL STACK · LLMs · DATA
            </div>
          </div>

          <div className="mono text-[8px] tracking-[0.14em] text-[#4f4a46] md:text-right">

            <div>
              © 2026 ARYAN SINGH
            </div>

            <div className="mt-2">
              BUILT WITH REACT
            </div>

          </div>

        </footer>

      </div>
    </section>
  )
}

export default Contact