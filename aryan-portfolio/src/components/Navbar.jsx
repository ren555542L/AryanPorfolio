import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  {
    label: 'WORK',
    href: '#work',
  },
  {
    label: 'ABOUT',
    href: '#about',
  },
  {
    label: 'SKILLS',
    href: '#skills',
  },
  {
    label: 'CONTACT',
    href: '#contact',
  },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150

      setScrolled(window.scrollY > 60)

      let currentSection = ''

      navItems.forEach((item) => {
        const section = document.querySelector(item.href)

        if (!section) return

        const sectionTop = section.offsetTop
        const sectionBottom =
          sectionTop + section.offsetHeight

        if (
          scrollPosition >= sectionTop &&
          scrollPosition < sectionBottom
        ) {
          currentSection = item.href
        }
      })

      setActiveSection(currentSection)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    window.addEventListener('resize', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  const handleNavClick = () => {
    setMenuOpen(false)
  }

  return (
    <>
      {/* Navbar */}
      <motion.header
        animate={{
          y: 0,
          scale: scrolled ? 0.96 : 1,
        }}
        transition={{
          duration: 0.35,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="fixed left-0 right-0 top-0 z-50 px-5 py-5 md:px-10"
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500 md:px-6 ${
            scrolled
              ? 'border border-[#292525] bg-[#090808]/80 shadow-2xl backdrop-blur-xl'
              : 'border border-transparent bg-transparent'
          }`}
        >

          {/* Logo */}
          <a
            href="#home"
            className="group flex items-center gap-3"
          >
            <span className="serif text-lg tracking-[-0.03em] text-[#e8e2d8]">
              ARYAN
            </span>

            <span className="h-1.5 w-1.5 rounded-full bg-[#7a1825] transition-transform duration-300 group-hover:scale-150" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => {
              const isActive =
                activeSection === item.href

              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`group relative mono text-[8px] tracking-[0.18em] transition-colors duration-300 ${
                    isActive
                      ? 'text-[#e8e2d8]'
                      : 'text-[#6f6962] hover:text-[#e8e2d8]'
                  }`}
                >
                  {item.label}

                  <motion.span
                    initial={false}
                    animate={{
                      width: isActive ? '100%' : '0%',
                    }}
                    transition={{
                      duration: 0.3,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute -bottom-1 left-0 h-px bg-[#7a1825]"
                  />
                </a>
              )
            })}
          </nav>

          {/* Status */}
          <div className="hidden items-center gap-2 md:flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#7a1825]" />

            <span className="mono text-[7px] tracking-[0.15em] text-[#4f4a46]">
              AVAILABLE
            </span>
          </div>

          {/* Mobile Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-8 w-8 items-center justify-center text-[#e8e2d8] md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <div className="flex w-4 flex-col gap-1.5">

              <motion.span
                animate={{
                  rotate: menuOpen ? 45 : 0,
                  y: menuOpen ? 4 : 0,
                }}
                transition={{ duration: 0.2 }}
                className="block h-px w-full bg-current"
              />

              <motion.span
                animate={{
                  opacity: menuOpen ? 0 : 1,
                }}
                transition={{ duration: 0.2 }}
                className="block h-px w-full bg-current"
              />

              <motion.span
                animate={{
                  rotate: menuOpen ? -45 : 0,
                  y: menuOpen ? -4 : 0,
                }}
                transition={{ duration: 0.2 }}
                className="block h-px w-full bg-current"
              />

            </div>
          </button>

        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{
              opacity: 0,
              y: -20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -20,
            }}
            transition={{
              duration: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed inset-x-4 top-20 z-40 border border-[#292525] bg-[#090808]/95 p-6 backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col">

              {navItems.map((item, index) => {
                const isActive =
                  activeSection === item.href

                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    onClick={handleNavClick}
                    initial={{
                      opacity: 0,
                      x: -20,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      delay: index * 0.06,
                      duration: 0.4,
                    }}
                    className="flex items-center justify-between border-b border-[#292525] py-5"
                  >
                    <span
                      className={`serif text-3xl transition-colors duration-300 ${
                        isActive
                          ? 'text-[#7a1825]'
                          : 'text-[#e8e2d8]'
                      }`}
                    >
                      {item.label}
                    </span>

                    <span className="text-[#7a1825]">
                      ↗
                    </span>
                  </motion.a>
                )
              })}

            </nav>

            <div className="mt-6 flex items-center gap-2">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#7a1825]" />

              <span className="mono text-[7px] tracking-[0.15em] text-[#4f4a46]">
                AVAILABLE FOR OPPORTUNITIES
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar