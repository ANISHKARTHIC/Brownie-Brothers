import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FiArrowRight, FiChevronDown } from 'react-icons/fi'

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
      {/* Parallax background image */}
      <motion.div
        style={{ y: imgY }}
        className="absolute inset-0 scale-110"
      >
        <img
          src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=1800&auto=format&fit=crop&q=80"
          alt="Rich chocolate brownie"
          className="w-full h-full object-cover"
          loading="eager"
        />
        {/* Layered gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b
                        from-dark/70 via-dark/50 to-dark" />
        <div className="absolute inset-0 bg-gradient-to-r
                        from-dark/60 via-transparent to-dark/60" />
      </motion.div>

      {/* Noise texture overlay */}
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
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 border border-gold/30 bg-gold/10
                     backdrop-blur-sm rounded-full px-4 py-2 mb-8"
        >
          <span className="w-1.5 h-1.5 bg-gold rounded-full animate-pulse" />
          <span className="font-poppins text-xs text-gold tracking-widest uppercase">
            Freshly Baked Every Morning
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-playfair text-5xl sm:text-6xl md:text-7xl lg:text-8xl
                     leading-[1.1] text-cream mb-6"
        >
          Handcrafted Brownies
          <br />
          <em className="text-gradient not-italic">That Melt Before</em>
          <br />
          You Do.
        </motion.h1>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="gold-divider"
        />

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="font-poppins text-base md:text-lg text-cream-dim max-w-xl mx-auto
                     leading-relaxed mt-4 mb-10"
        >
          Small-batch artisan brownies made with the finest Belgian chocolate,
          delivered fresh to your door within hours.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-base px-8 py-4 shadow-[0_0_40px_rgba(212,163,115,0.3)]"
          >
            Order Now
            <FiArrowRight />
          </a>
          <a href="#flavors" className="btn-outline text-base px-8 py-4">
            Explore Flavors
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.4 }}
          className="flex items-center justify-center gap-8 md:gap-14 mt-16"
        >
          {[
            { value: '12+', label: 'Flavor Varieties' },
            { value: '5K+', label: 'Happy Customers' },
            { value: '4.9★', label: 'Average Rating' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-playfair text-3xl md:text-4xl text-gold font-bold">
                {stat.value}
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
        transition={{ delay: 2 }}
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
