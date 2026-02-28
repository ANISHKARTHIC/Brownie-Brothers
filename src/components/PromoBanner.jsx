import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'

// Set deadline to 48 hours from now (persisted in state)
function getDeadline() {
  const stored = localStorage.getItem('promo_deadline')
  if (stored) return +stored
  const deadline = Date.now() + 48 * 60 * 60 * 1000
  localStorage.setItem('promo_deadline', String(deadline))
  return deadline
}

function useCountdown() {
  const deadline = getDeadline()
  const [timeLeft, setTimeLeft] = useState(deadline - Date.now())

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(deadline - Date.now())
    }, 1000)
    return () => clearInterval(interval)
  }, [deadline])

  const total = Math.max(0, timeLeft)
  const hours   = Math.floor(total / 3_600_000)
  const minutes = Math.floor((total % 3_600_000) / 60_000)
  const seconds = Math.floor((total % 60_000) / 1_000)

  return { hours, minutes, seconds, expired: total === 0 }
}

function Digit({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <motion.div
        key={value}
        initial={{ y: -8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="w-16 h-16 md:w-20 md:h-20 bg-dark/60 border border-gold/20
                   rounded-xl flex items-center justify-center
                   shadow-[0_0_20px_rgba(212,163,115,0.1)]"
      >
        <span className="font-playfair text-3xl md:text-4xl font-bold text-gold">
          {String(value).padStart(2, '0')}
        </span>
      </motion.div>
      <span className="font-poppins text-[10px] uppercase tracking-widest text-cream-dim mt-2">
        {label}
      </span>
    </div>
  )
}

export default function PromoBanner() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true })
  const { hours, minutes, seconds, expired } = useCountdown()

  return (
    <section
      ref={ref}
      className="relative py-20 overflow-hidden bg-dark"
    >
      {/* Decorative gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,163,115,0.12)_0%,_transparent_70%)]" />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </div>

      <div className="section-padding relative z-10 text-center max-w-3xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="inline-block bg-gold/15 border border-gold/30 text-gold
                     text-xs font-poppins font-semibold tracking-widest uppercase
                     px-4 py-1.5 rounded-full mb-6"
        >
          Limited Time Offer
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-playfair text-4xl md:text-5xl text-cream leading-tight mb-4"
        >
          Get <span className="text-gradient">20% Off</span> on
          <br />
          Orders Above ₹799
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="font-poppins text-sm text-cream-dim mb-10 leading-relaxed"
        >
          Use code <span className="text-gold font-semibold tracking-widest">BB20</span> at checkout.
          Offer ends when the timer hits zero.
        </motion.p>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center justify-center gap-4 mb-12"
        >
          <Digit value={hours}   label="Hours"   />
          <span className="font-playfair text-4xl text-gold mb-5 select-none">:</span>
          <Digit value={minutes} label="Minutes" />
          <span className="font-playfair text-4xl text-gold mb-5 select-none">:</span>
          <Digit value={seconds} label="Seconds" />
        </motion.div>

        {!expired ? (
          <motion.a
            href="https://wa.me/1234567890?text=Hi!%20I%20want%20to%20order%20from%20Browni%20Brothers%20with%20code%20BB20"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.45 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="btn-primary text-base px-10 py-4 shadow-[0_0_50px_rgba(212,163,115,0.4)]
                       animate-pulse_glow"
          >
            Claim Offer Now
            <FiArrowRight />
          </motion.a>
        ) : (
          <p className="font-poppins text-cream-dim text-sm">
            This offer has expired. Check back soon for more deals.
          </p>
        )}
      </div>
    </section>
  )
}
