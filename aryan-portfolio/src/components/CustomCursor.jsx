import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

function CustomCursor() {
  const [position, setPosition] = useState({
    x: -100,
    y: -100,
  })

  const [isHovering, setIsHovering] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)')

    const handleMediaChange = () => {
      setIsDesktop(mediaQuery.matches)
    }

    handleMediaChange()

    mediaQuery.addEventListener('change', handleMediaChange)

    return () => {
      mediaQuery.removeEventListener('change', handleMediaChange)
    }
  }, [])

  useEffect(() => {
    if (!isDesktop) return

    document.body.style.cursor = 'none'

    const handleMouseMove = (event) => {
      setPosition({
        x: event.clientX,
        y: event.clientY,
      })
    }

    const handleMouseOver = (event) => {
      const target = event.target

      if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[data-cursor-hover]')
      ) {
        setIsHovering(true)
      } else {
        setIsHovering(false)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseover', handleMouseOver)

    return () => {
      document.body.style.cursor = ''
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseover', handleMouseOver)
    }
  }, [isDesktop])

  if (!isDesktop) return null

  return (
    <>
      {/* Outer ring */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-99999 h-8 w-8 rounded-full border border-[#7a1825]/60"
        animate={{
          x: position.x - 16,
          y: position.y - 16,
          scale: isHovering ? 1.7 : 1,
          opacity: isHovering ? 0.8 : 0.5,
        }}
        transition={{
          type: 'spring',
          stiffness: 350,
          damping: 25,
          mass: 0.4,
        }}
      />

      {/* Inner dot */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-100000 h-1.5 w-1.5 rounded-full bg-[#b52a3c]"
        animate={{
          x: position.x - 3,
          y: position.y - 3,
          scale: isHovering ? 0.5 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 700,
          damping: 35,
          mass: 0.2,
        }}
      />
    </>
  )
}

export default CustomCursor