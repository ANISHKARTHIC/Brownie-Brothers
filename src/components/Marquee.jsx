import { motion } from 'framer-motion'

const items = [
  '🍫  Freshly Baked Daily',
  '✦  Belgian Dark Chocolate',
  '🍮  Salted Caramel Drizzle',
  '⭐  4.9 Star Rating',
  '📦  Same-Day Delivery',
  '🎁  Custom Gift Boxes',
  '🤍  No Preservatives Ever',
  '🍫  Small-Batch Craft',
  '✦  Premium Ingredients',
  '🍮  Handmade with Love',
]

// Double the array so the loop is seamless
const ticker = [...items, ...items]

export default function Marquee({ reverse = false }) {
  return (
    <div className="relative py-4 bg-dark-3 border-y border-gold/10 overflow-hidden">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 z-10
                      bg-gradient-to-r from-dark-3 to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 z-10
                      bg-gradient-to-l from-dark-3 to-transparent pointer-events-none" />

      <motion.div
        animate={{ x: reverse ? ['0%', '50%'] : ['0%', '-50%'] }}
        transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
        className="flex items-center gap-0 whitespace-nowrap"
      >
        {ticker.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3 mx-6
                       font-poppins text-sm font-medium text-cream-dim/70
                       hover:text-gold transition-colors duration-200"
          >
            {item}
            <span className="text-gold/30 text-lg select-none">•</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
