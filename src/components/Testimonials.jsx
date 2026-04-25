import { useRef, useState, useEffect, useCallback } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { FaStar } from 'react-icons/fa'

const testimonials = [
  {
    id: 1,
    name: 'Ananya Sharma',
    location: 'Mumbai',
    rating: 5,
    text: 'Absolutely life-changing bakes. The Salted Caramel brownie had me ordering a second box the very next day. Perfect texture, not too sweet, just insanely good.',
    avatar: 'https://i.pravatar.cc/80?img=47',
  },
  {
    id: 2,
    name: 'Rohan Mehta',
    location: 'Delhi',
    rating: 5,
    text: 'Got the gift box for my wife\'s birthday — she literally cried. The packaging was gorgeous and every treat was fresh and fudgy. Browni Brothers is our forever go-to.',
    avatar: 'https://i.pravatar.cc/80?img=60',
  },
  {
    id: 3,
    name: 'Priya Kapoor',
    location: 'Bangalore',
    rating: 5,
    text: 'Ordered the Nutella Stuffed and Choc Chunk Cookie. Both were phenomenal. The molten Nutella core is no joke. Delivery was on time and still warm!',
    avatar: 'https://i.pravatar.cc/80?img=25',
  },
  {
    id: 4,
    name: 'Arjun Nair',
    location: 'Hyderabad',
    rating: 5,
    text: 'I\'ve tried many premium bakery brands but Browni Brothers stands out. You can taste the quality of the chocolate in every bite. The Biscoff Blondie is unmatched.',
    avatar: 'https://i.pravatar.cc/80?img=55',
  },
  {
    id: 5,
    name: 'Sneha Verma',
    location: 'Pune',
    rating: 5,
    text: 'Ordered 5 boxes for our office event. Everyone was raving about them. Even our most picky colleague asked for the order link. Absolutely brilliant.',
    avatar: 'https://i.pravatar.cc/80?img=38',
  },
]

export default function Testimonials() {
  const headRef  = useRef(null)
  const headView = useInView(headRef, { once: true })
  const [active, setActive]   = useState(0)
  const [direction, setDir]   = useState(1)
  const intervalRef = useRef(null)

  const goto = useCallback(
    (idx) => {
      setDir(idx > active ? 1 : -1)
      setActive(idx)
    },
    [active],
  )

  const next = useCallback(() => goto((active + 1) % testimonials.length), [active, goto])
  const prev = useCallback(() => goto((active - 1 + testimonials.length) % testimonials.length), [active, goto])

  useEffect(() => {
    intervalRef.current = setInterval(next, 5000)
    return () => clearInterval(intervalRef.current)
  }, [next])

  const variants = {
    enter: (d) => ({ x: d > 0 ? 100 : -100, opacity: 0 }),
    center:       { x: 0, opacity: 1 },
    exit: (d)  => ({ x: d > 0 ? -100 : 100, opacity: 0 }),
  }

  const t = testimonials[active]

  return (
    <section id="testimonials" className="py-24 bg-dark-2 overflow-hidden">
      <div className="section-padding">
        <div ref={headRef} className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            animate={headView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="font-poppins text-xs tracking-[0.4em] text-gold uppercase mb-3"
          >
            What Customers Say
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-playfair text-4xl md:text-5xl text-cream"
          >
            Loved by Thousands
          </motion.h2>
          <div className="gold-divider mt-4" />
        </div>

        {/* Carousel */}
        <div className="relative max-w-2xl mx-auto">
          <div className="relative overflow-hidden min-h-[280px] flex items-center">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={t.id}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="w-full bg-dark border border-white/5 rounded-3xl p-8 md:p-12
                           shadow-[0_0_60px_rgba(0,0,0,0.5)]"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <FaStar key={i} size={14} className="text-gold" />
                  ))}
                </div>

                {/* Quote */}
                <p className="font-playfair text-lg md:text-xl text-cream leading-relaxed
                               italic mb-8">
                  "{t.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-gold/30"
                  />
                  <div>
                    <p className="font-poppins font-semibold text-cream text-sm">{t.name}</p>
                    <p className="font-poppins text-xs text-cream-dim">{t.location}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-gold/20 flex items-center
                         justify-center text-gold hover:bg-gold/10 transition-colors duration-200"
            >
              <FiChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goto(i)}
                  className={`transition-all duration-300 rounded-full
                    ${i === active ? 'w-6 h-2 bg-gold' : 'w-2 h-2 bg-gold/30 hover:bg-gold/60'}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-gold/20 flex items-center
                         justify-center text-gold hover:bg-gold/10 transition-colors duration-200"
            >
              <FiChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
