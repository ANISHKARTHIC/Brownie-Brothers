import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { FiShoppingCart, FiPlus } from 'react-icons/fi'

const products = [
  // Brownies
  {
    id: 1,
    category: 'Brownies',
    name: 'Classic Fudge',
    description: 'Dense, ultra-fudgy Belgian dark chocolate with a crackling crust.',
    highlights: ['70% Valrhona Dark', 'Crinkle Top', 'Fudgy Core'],
    price: '₹149',
    serves: '1 pc',
    tag: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 2,
    category: 'Brownies',
    name: 'Salted Caramel',
    description: 'Swirls of house-made caramel with fleur de sel on dark chocolate base.',
    highlights: ['Homemade Caramel', 'Fleur de Sel', 'Gooey Centre'],
    price: '₹169',
    serves: '1 pc',
    tag: 'Fan Favourite',
    image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 3,
    category: 'Brownies',
    name: 'Nutella Stuffed',
    description: 'A fudgy brownie hiding a molten Nutella core — pure indulgence.',
    highlights: ['Molten Nutella Core', 'Double Chocolate', 'Serve Warm'],
    price: '₹189',
    serves: '1 pc',
    tag: 'New',
    image: 'https://images.unsplash.com/photo-1548365328-8c6db3220e4c?w=600&auto=format&fit=crop&q=80',
  },
  // Cookies
  {
    id: 4,
    category: 'Cookies',
    name: 'Choc Chunk Cookie',
    description: 'Giant New York style cookie loaded with Belgian chocolate chunks.',
    highlights: ['Crispy Edges', 'Chewy Center', 'Sea Salt'],
    price: '₹129',
    serves: '1 pc',
    tag: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 5,
    category: 'Cookies',
    name: 'Red Velvet Macadamia',
    description: 'Vibrant red velvet cookie dough mixed with white chocolate and macadamia nuts.',
    highlights: ['White Choc Chips', 'Macadamia Nuts', 'Soft Baked'],
    price: '₹149',
    serves: '1 pc',
    tag: 'Premium',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&auto=format&fit=crop&q=80',
  },
  // Blondies
  {
    id: 6,
    category: 'Blondies',
    name: 'Biscoff Blondie',
    description: 'Brown butter blondie swirled with Lotus Biscoff spread and crushed biscuits.',
    highlights: ['Brown Butter', 'Lotus Biscoff', 'Fudgy Texture'],
    price: '₹179',
    serves: '1 pc',
    tag: 'New',
    image: 'https://images.unsplash.com/photo-1614081977797-e85fe3d5a7d6?w=600&auto=format&fit=crop&q=80',
  },
]

const tagColors = {
  Bestseller:     'bg-gold text-dark',
  'Fan Favourite':'bg-dark-3 border border-gold/40 text-gold',
  New:            'bg-cream/10 border border-cream/20 text-cream',
  Premium:        'bg-gold/20 border border-gold/30 text-gold-light',
}

function FlavorCard({ flavor, index }) {
  const ref   = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      className="group relative bg-dark-2 rounded-2xl overflow-hidden border border-white/5
                 card-hover cursor-pointer"
    >
      {/* Image */}
      <div className="relative overflow-hidden h-52">
        <img
          src={flavor.image}
          alt={flavor.name}
          className="w-full h-full object-cover transition-transform duration-700
                     group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-2 via-transparent to-transparent" />

        {/* Tag */}
        {flavor.tag && (
          <span
            className={`absolute top-3 left-3 text-[10px] font-poppins font-semibold
                        uppercase tracking-widest px-2.5 py-1 rounded-full
                        ${tagColors[flavor.tag] ?? 'bg-gold text-dark'}`}
          >
            {flavor.tag}
          </span>
        )}

        {/* Price badge */}
        <span className="absolute top-3 right-3 font-playfair text-base font-bold
                         text-gold bg-dark/70 backdrop-blur-sm px-3 py-1 rounded-full
                         border border-gold/20">
          {flavor.price}
        </span>
      </div>

      {/* Body */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-playfair text-xl text-cream">{flavor.name}</h3>
          <span className="font-poppins text-[10px] text-cream-dim/50 mt-1 flex-shrink-0">
            {flavor.serves}
          </span>
        </div>
        <p className="font-poppins text-sm text-cream-dim leading-relaxed mb-4">
          {flavor.description}
        </p>

        {/* Ingredient highlights */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {flavor.highlights.map((h) => (
            <span
              key={h}
              className="font-poppins text-[10px] bg-gold/8 border border-gold/15
                         text-gold/70 px-2 py-0.5 rounded-full tracking-wide"
            >
              {h}
            </span>
          ))}
        </div>

        <motion.button
          onClick={handleAdd}
          whileTap={{ scale: 0.96 }}
          className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl
                      font-poppins text-sm font-medium transition-all duration-300
                      ${added
                        ? 'bg-green-900/40 text-green-400 border border-green-700/40'
                        : 'bg-gold/10 text-gold border border-gold/20 hover:bg-gold hover:text-dark'
                      }`}
        >
          {added ? (
            <>Added ✓</>
          ) : (
            <>
              <FiPlus size={15} />
              Add to Cart
            </>
          )}
        </motion.button>
      </div>

      {/* Hover glow edge */}
      <div className="absolute inset-0 rounded-2xl ring-0 group-hover:ring-1
                      ring-gold/20 transition-all duration-500 pointer-events-none" />
    </motion.div>
  )
}

export default function Flavors() {
  const headRef  = useRef(null)
  const headView = useInView(headRef, { once: true })
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = ['All', 'Brownies', 'Cookies', 'Blondies']
  
  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory)

  return (
    <section id="flavors" className="py-24 bg-dark relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px]
                      bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="section-padding relative z-10">
        {/* Heading */}
        <div ref={headRef} className="text-center mb-10">
          <motion.p
            initial={{ opacity: 0 }}
            animate={headView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="font-poppins text-xs tracking-[0.4em] text-gold uppercase mb-3"
          >
            Our Creations
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-playfair text-4xl md:text-5xl text-cream"
          >
            Signature Treats
          </motion.h2>
          <div className="gold-divider mt-4" />
          <motion.p
            initial={{ opacity: 0 }}
            animate={headView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-poppins text-cream-dim text-sm max-w-lg mx-auto mt-4 leading-relaxed"
          >
            Each treat is baked in small batches and shipped the same day — no preservatives, just pure flavour.
          </motion.p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-poppins text-sm transition-all duration-300 border
                ${activeCategory === category 
                  ? 'bg-gold text-dark border-gold' 
                  : 'bg-transparent text-cream border-white/10 hover:border-gold/50 hover:text-gold'}`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProducts.map((flavor, i) => (
            <FlavorCard key={flavor.id} flavor={flavor} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
