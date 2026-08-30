import { motion, useScroll } from 'framer-motion'

function ScrollProgress() {
  const { scrollYProgress } = useScroll()

  return (
    <motion.div
      className="fixed left-0 right-0 top-0 z-1000 h-px origin-left bg-[#7a1825]"
      style={{
        scaleX: scrollYProgress,
      }}
    />
  )
}

export default ScrollProgress