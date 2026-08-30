import { motion } from 'framer-motion'

function SpiderWeb() {
  const rays = Array.from({ length: 9 })

  const rings = [
    { radius: 55, opacity: 0.22 },
    { radius: 105, opacity: 0.18 },
    { radius: 155, opacity: 0.15 },
    { radius: 205, opacity: 0.12 },
    { radius: 255, opacity: 0.09 },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      transition={{
        duration: 2,
        delay: 0.4,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="pointer-events-none absolute -right-24 -top-20 hidden h-[520px] w-[520px] md:block"
    >
      <motion.svg
        viewBox="-280 -280 560 560"
        className="h-full w-full"
        animate={{
          x: [0, 3, 0, -3, 0],
          y: [0, -2, 0, 2, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >

        {/* Radial strands */}
        {rays.map((_, index) => {
          const angle = (index / rays.length) * Math.PI * 2

          const x = Math.cos(angle) * 280
          const y = Math.sin(angle) * 280

          return (
            <motion.line
              key={`ray-${index}`}
              x1="0"
              y1="0"
              x2={x}
              y2={y}
              stroke="#e8e2d8"
              strokeWidth="0.7"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: 1.8,
                delay: 0.6 + index * 0.08,
                ease: 'easeOut',
              }}
              opacity="0.18"
            />
          )
        })}

        {/* Curved web rings */}
        {rings.map((ring, index) => {
          const r = ring.radius

          return (
            <motion.circle
              key={`ring-${index}`}
              cx="0"
              cy="0"
              r={r}
              fill="none"
              stroke="#e8e2d8"
              strokeWidth="0.8"
              strokeDasharray="2 4"
              opacity={ring.opacity}
              animate={{
                opacity: [
                  ring.opacity,
                  ring.opacity + 0.05,
                  ring.opacity,
                ],
              }}
              transition={{
                duration: 5 + index,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          )
        })}

        {/* Crimson center */}
        <motion.circle
          cx="0"
          cy="0"
          r="3"
          fill="#7a1825"
          animate={{
            r: [3, 4.5, 3],
            opacity: [0.5, 0.9, 0.5],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

      </motion.svg>
    </motion.div>
  )
}

export default SpiderWeb