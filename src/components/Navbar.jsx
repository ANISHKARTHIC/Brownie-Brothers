import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

const navLinks = [
  { label: 'Home',       href: '#home' },
  { label: 'Flavors',    href: '#flavors' },
  { label: 'Why Us',     href: '#why-us' },
  { label: 'Gallery',    href: '#gallery' },
  { label: 'Reviews',    href: '#testimonials' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500
          ${scrolled
            ? 'bg-dark/90 backdrop-blur-xl border-b border-gold/10 py-3'
            : 'bg-transparent py-5'
          }`}
      >
        <div className="section-padding flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex flex-col leading-none group">
            <span className="font-playfair text-xl font-bold text-gradient tracking-wide leading-none">
              Browni Brothers
            </span>
            <span className="font-poppins text-[8px] tracking-[0.4em] text-cream-dim uppercase mt-1
                           group-hover:text-gold transition-colors duration-300">
              Artisan Brownies
            </span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="font-poppins text-sm text-cream-dim hover:text-gold
                             transition-colors duration-300 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gold
                                   group-hover:w-full transition-all duration-300" />
                </a>
              </li>
            ))}
          </ul>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex btn-primary text-sm py-2.5 px-5"
            >
              <FaWhatsapp size={16} />
              Order Now
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-cream hover:text-gold transition-colors duration-200 p-1"
              aria-label="Toggle menu"
            >
              {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-dark/97 backdrop-blur-2xl flex flex-col
                       items-center justify-center gap-8 md:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="font-playfair text-3xl text-cream hover:text-gold
                           transition-colors duration-300"
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.07 }}
              className="btn-primary mt-4"
            >
              <FaWhatsapp size={18} />
              Order on WhatsApp
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Order Button (Mobile) */}
      <motion.a
        href="https://wa.me/1234567890"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5 }}
        className="fixed bottom-6 right-6 z-50 md:hidden btn-primary shadow-lg
                   animate-pulse_glow text-sm py-3 px-5"
      >
        <FaWhatsapp size={18} />
        Order Now
      </motion.a>
    </>
  )
}
