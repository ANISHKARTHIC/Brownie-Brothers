import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FiArrowRight, FiChevronDown } from 'react-icons/fi'

/* ── Animated counter ── */
function Counter({ to, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref     = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const el  = ref.current
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        let start = 0
        const step  = Math.ceil(to / 60)
        const timer = setInterval(() => {
          start += step
          if (start >= to) { setCount(to); clearInterval(timer) }
          else setCount(start)
        }, 22)
      }
    })
    if (el) obs.observe(el)
    return () => obs.disconnect()
  }, [to])

  return <span ref={ref}>{count}{suffix}</span>
}

/* ── Word-by-word headline ── */
function AnimatedWords({ words, className = '', delayStart = 0 }) {
  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={word + i}
          initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.65, delay: delayStart + i * 0.13, ease: 'easeOut' }}
          className="inline-block mr-[0.28em]"
        >
          {word}
        </motion.span>
      ))}
    </span>
  )
}

/* ── Floating gold particle ── */
function Particle({ x, y, size, dur }) {
  return (
    <motion.div
      className="absolute rounded-full bg-gold/25 pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size }}
      animate={{ y: [0, -18, 0], opacity: [0.15, 0.45, 0.15] }}
      transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

const PARTICLES = [
  { x: 8,  y: 18, size: 4, dur: 5.1 },
  { x: 88, y: 13, size: 6, dur: 6.3 },
  { x: 28, y: 72, size: 3, dur: 4.5 },
  { x: 73, y: 58, size: 5, dur: 7.2 },
  { x: 55, y: 28, size: 3, dur: 5.8 },
  { x: 16, y: 55, size: 7, dur: 6.0 },
  { x: 92, y: 70, size: 4, dur: 4.9 },
  { x: 44, y: 84, size: 5, dur: 5.5 },
]

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY   = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const textY  = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Parallax BG */}
      <motion.div style={{ y: imgY }} className="absolute inset-0 scale-110">
        <img
          src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=1800&auto=format&fit=crop&q=80"
          alt="Rich chocolate brownie"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/50 to-dark" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark/60 via-transparent to-dark/60" />
      </motion.div>

      {/* Floating gold particles */}
      {PARTICLES.map((p, i) => <Particle key={i} {...p} />)}

      {/* Noise texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 section-padding text-center max-w-5xl mx-auto px-5"
      >
        {/* Animated badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 border border-gold/30 bg-gold/10
                     backdrop-blur-sm rounded-full px-4 py-2 mb-8"
        >
          <span className="w-1.5 h-1.5 bg-gold rounded-full animate-pulse" />
          <span className="font-poppins text-xs text-gold tracking-widest uppercase">
            Small Batches · Baked Every Morning
          </span>
        </motion.div>

        {/* Headline — word by word reveal */}
        <h1 className="font-playfair text-5xl sm:text-6xl md:text-7xl lg:text-8xl
                       leading-[1.1] text-cream mb-6">
          <AnimatedWords words={['Handcrafted', 'Brownies']} delayStart={0.3} />
          <br />
          <AnimatedWords
            words={['That', 'Melt']}
            delayStart={0.56}
            className="text-gradient"
          />
          <br />
          <AnimatedWords words={['Before', 'You', 'Do.']} delayStart={0.80} />
        </h1>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, delay: 1.15 }}
          className="gold-divider"
        />

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.25 }}
          className="font-poppins text-base md:text-lg text-cream-dim max-w-xl mx-auto
                     leading-relaxed mt-4 mb-10"
        >
          Small-batch artisan brownies made with the finest Belgian chocolate —
          no preservatives, no shortcuts.{' '}
          <span className="text-gold font-medium">Delivered fresh to your door.</span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="btn-primary text-base px-8 py-4 shadow-[0_0_40px_rgba(212,163,115,0.3)]"
          >
            Order Now
            <FiArrowRight />
          </motion.a>
          <motion.a
            href="#flavors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="btn-outline text-base px-8 py-4"
          >
            Explore Flavors
          </motion.a>
        </motion.div>

        {/* Stats — animated counters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.65 }}
          className="flex flex-wrap items-center justify-center gap-8 md:gap-14 mt-16"
        >
          {[
            { to: 12,   suffix: '+',  label: 'Flavor Varieties' },
            { to: 5000, suffix: '+',  label: 'Happy Customers'  },
            { to: 49,   suffix: '',   label: '/ 50 Avg Rating'  },
            { to: 4,    suffix: 'h',  label: 'Same-Day Delivery'},
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-playfair text-3xl md:text-4xl text-gold font-bold">
                <Counter to={stat.to} suffix={stat.suffix} />
              </p>
              <p className="font-poppins text-xs text-cream-dim tracking-wider mt-1 uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#flavors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gold flex flex-col
                   items-center gap-1 group"
      >
        <span className="font-poppins text-[10px] tracking-widest uppercase text-gold/60">
          Scroll
        </span>
        <FiChevronDown
          size={20}
          className="animate-bounce text-gold/70 group-hover:text-gold transition-colors"
        />
      </motion.a>
    </section>
  )
}
