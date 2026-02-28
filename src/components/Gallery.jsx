import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiInstagram } from 'react-icons/fi'

const photos = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80',
    alt: 'Classic brownies on parchment',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=600&auto=format&fit=crop&q=80',
    alt: 'Stacked fudge brownies',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=600&auto=format&fit=crop&q=80',
    alt: 'Caramel drizzle brownie',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=80',
    alt: 'Chocolate cake slice',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1612540139150-4d36b25e186b?w=600&auto=format&fit=crop&q=80',
    alt: 'White chocolate brownies',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1548365328-8c6db3220e4c?w=600&auto=format&fit=crop&q=80',
    alt: 'Gift box of brownies',
  },
]

function GalleryItem({ photo, index }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.a
      ref={ref}
      href="https://instagram.com"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="relative group block overflow-hidden rounded-2xl aspect-square"
    >
      <img
        src={photo.src}
        alt={photo.alt}
        className="w-full h-full object-cover transition-transform duration-700
                   group-hover:scale-110"
        loading="lazy"
      />

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/60
                      transition-all duration-400 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          whileHover={{ opacity: 1, scale: 1 }}
          className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <div className="w-12 h-12 rounded-full bg-gold/90 flex items-center justify-center">
            <FiInstagram size={20} className="text-dark" />
          </div>
        </motion.div>
      </div>
    </motion.a>
  )
}

export default function Gallery() {
  const headRef  = useRef(null)
  const headView = useInView(headRef, { once: true })

  return (
    <section id="gallery" className="py-24 bg-dark overflow-hidden">
      <div className="section-padding">
        <div ref={headRef} className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            animate={headView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="font-poppins text-xs tracking-[0.4em] text-gold uppercase mb-3"
          >
            @brownibrothers
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-playfair text-4xl md:text-5xl text-cream"
          >
            From Our Kitchen
          </motion.h2>
          <div className="gold-divider mt-4" />
          <motion.p
            initial={{ opacity: 0 }}
            animate={headView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-poppins text-sm text-cream-dim mt-3"
          >
            Follow us on Instagram for daily drops & behind-the-scenes.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {photos.map((photo, i) => (
            <GalleryItem key={photo.id} photo={photo} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex justify-center mt-10"
        >
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline text-sm inline-flex items-center gap-2"
          >
            <FiInstagram size={16} />
            Follow @brownibrothers
          </a>
        </motion.div>
      </div>
    </section>
  )
}
