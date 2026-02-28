import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { TbChefHat, TbSparkles, TbPackage, TbTruckDelivery } from 'react-icons/tb'
import { FaWhatsapp } from 'react-icons/fa'

const steps = [
  {
    icon: FaWhatsapp,
    step: '01',
    title: 'Place Your Order',
    desc: 'Message us on WhatsApp or browse our menu. Pick your flavors, box size, and any custom message for the gift.',
    color: 'from-gold/20 to-gold/5',
  },
  {
    icon: TbChefHat,
    step: '02',
    title: 'We Bake Fresh',
    desc: 'Your brownies are baked in a dedicated fresh batch — never reheated, never pre-made. Belgian chocolate, quality butter, love.',
    color: 'from-gold/15 to-gold/5',
  },
  {
    icon: TbPackage,
    step: '03',
    title: 'Packed Beautifully',
    desc: 'Every box is hand-packed with biodegradable tissue, a ribbon, and an optional handwritten note. Gift-ready, always.',
    color: 'from-gold/20 to-gold/5',
  },
  {
    icon: TbTruckDelivery,
    step: '04',
    title: 'Delivered to You',
    desc: 'Same-city delivery within 4–6 hours of order confirmation. Still warm. Still perfect.',
    color: 'from-gold/15 to-gold/5',
  },
]

const lineVariants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.8, delay: 0.4, ease: 'easeOut' } },
}

export default function Process() {
  const headRef  = useRef(null)
  const headView = useInView(headRef, { once: true })

  return (
    <section id="process" className="py-24 bg-dark overflow-hidden">
      <div className="section-padding">
        <div ref={headRef} className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            animate={headView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="font-poppins text-xs tracking-[0.4em] text-gold uppercase mb-3"
          >
            Simple &amp; Transparent
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-playfair text-4xl md:text-5xl text-cream"
          >
            How It Works
          </motion.h2>
          <div className="gold-divider mt-4" />
          <motion.p
            initial={{ opacity: 0 }}
            animate={headView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-poppins text-sm text-cream-dim mt-3 max-w-md mx-auto leading-relaxed"
          >
            From order to doorstep in four simple steps — no fuss, no wait.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <motion.div
            variants={lineVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-px
                       bg-gradient-to-r from-transparent via-gold/25 to-transparent
                       origin-left"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {steps.map((step, i) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: i * 0.15, ease: 'easeOut' }}
                  className="relative flex flex-col items-center text-center group"
                >
                  {/* Step circle */}
                  <div className={`relative w-20 h-20 rounded-full bg-gradient-to-br ${step.color}
                                  border border-gold/20 flex items-center justify-center mb-6
                                  group-hover:border-gold/50 group-hover:shadow-[0_0_30px_rgba(212,163,115,0.2)]
                                  transition-all duration-500`}>
                    <Icon size={28} className="text-gold" />
                    {/* Step number */}
                    <span className="absolute -top-2 -right-2 w-6 h-6 bg-gold text-dark
                                     text-[10px] font-poppins font-bold rounded-full
                                     flex items-center justify-center">
                      {i + 1}
                    </span>
                  </div>

                  <h3 className="font-playfair text-lg text-cream mb-3">{step.title}</h3>
                  <p className="font-poppins text-sm text-cream-dim leading-relaxed">
                    {step.desc}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
