import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  TbFlame,
  TbLeaf,
  TbTruckDelivery,
  TbGift,
} from 'react-icons/tb'

const features = [
  {
    icon: TbFlame,
    title: 'Freshly Baked Daily',
    desc: 'Every batch is baked fresh each morning. We never serve day-old brownies — ever.',
    detail: 'Baking starts at 6 AM. Orders placed before noon ship the same day.',
  },
  {
    icon: TbLeaf,
    title: 'Premium Ingredients',
    desc: 'Belgian couverture chocolate, free-range farm eggs, and unrefined cane sugar — nothing less.',
    detail: 'Zero artificial preservatives. Zero synthetic flavours. Ever.',
  },
  {
    icon: TbTruckDelivery,
    title: 'Fast Delivery',
    desc: 'Order by noon and receive your brownies by evening — same-city delivery guaranteed.',
    detail: 'Temperature-stable packaging keeps brownies fresh for 48 hours.',
  },
  {
    icon: TbGift,
    title: 'Custom Gift Boxes',
    desc: 'Curated gift boxes for birthdays, anniversaries, and corporate gifting with a handwritten note.',
    detail: 'Custom ribbon, branding, and bulk discounts available on request.',
  },
]

function FeatureCard({ feature, index }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const Icon   = feature.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: 'easeOut' }}
      className="group relative bg-dark-2 border border-white/5 rounded-2xl p-8
                 hover:border-gold/20 hover:-translate-y-1 transition-all duration-500"
    >
      {/* Icon circle */}
      <div className="w-14 h-14 rounded-2xl bg-gold/10 border border-gold/20
                      flex items-center justify-center mb-6
                      group-hover:bg-gold/20 group-hover:shadow-[0_0_25px_rgba(212,163,115,0.2)]
                      transition-all duration-500">
        <Icon size={26} className="text-gold" />
      </div>

      <h3 className="font-playfair text-xl text-cream mb-3">{feature.title}</h3>
      <p className="font-poppins text-sm text-cream-dim leading-relaxed mb-4">{feature.desc}</p>
      <div className="flex items-start gap-2 border-t border-white/5 pt-4">
        <span className="w-1 h-1 bg-gold rounded-full mt-1.5 flex-shrink-0" />
        <p className="font-poppins text-xs text-gold/70 leading-relaxed italic">{feature.detail}</p>
      </div>

      {/* Number watermark */}
      <span className="absolute bottom-5 right-6 font-playfair text-6xl font-bold
                       text-white/[0.03] select-none">
        0{index + 1}
      </span>
    </motion.div>
  )
}

export default function WhyUs() {
  const headRef  = useRef(null)
  const headView = useInView(headRef, { once: true })

  return (
    <section id="why-us" className="py-24 bg-dark-2 relative overflow-hidden">
      {/* bg blobs */}
      <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-gold/5
                      rounded-full blur-[100px] pointer-events-none" />

      <div className="section-padding relative z-10">
        <div ref={headRef} className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            animate={headView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="font-poppins text-xs tracking-[0.4em] text-gold uppercase mb-3"
          >
            The Browni Brothers Difference
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-playfair text-4xl md:text-5xl text-cream"
          >
            Why Choose Us?
          </motion.h2>
          <div className="gold-divider mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
