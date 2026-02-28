import { motion } from 'framer-motion'
import {
  FaWhatsapp,
  FaInstagram,
  FaFacebookF,
  FaTwitter,
} from 'react-icons/fa'
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi'

const socials = [
  { icon: FaInstagram, href: 'https://instagram.com/_', label: 'Instagram' },
  { icon: FaWhatsapp,  href: 'https://wa.me/6369586004', label: 'WhatsApp' },
  { icon: FaFacebookF, href: 'https://facebook.com', label: 'Facebook' },
  { icon: FaTwitter,   href: 'https://twitter.com', label: 'Twitter' },
]

const quickLinks = [
  { label: 'Home',     href: '#home' },
  { label: 'Flavors',  href: '#flavors' },
  { label: 'Why Us',   href: '#why-us' },
  { label: 'Gallery',  href: '#gallery' },
  { label: 'Reviews',  href: '#testimonials' },
]

export default function Footer() {
  return (
    <footer className="bg-dark-2 border-t border-white/5 pt-16 pb-8">
      <div className="section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <span className="font-playfair text-2xl font-bold text-gradient leading-tight">Browni Brothers</span>
              <p className="font-poppins text-[9px] tracking-[0.35em] text-cream-dim uppercase mt-1">
                Artisan Brownies
              </p>
            </div>
            <p className="font-poppins text-sm text-cream-dim leading-relaxed mb-6">
              Small-batch brownies crafted with love, Belgian chocolate, and nothing artificial. 
              Because you deserve better than store-bought.
            </p>

            {/* Social icons */}
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center
                             justify-center text-cream-dim hover:border-gold/40 hover:text-gold
                             transition-all duration-300"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-playfair text-lg text-cream mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-poppins text-sm text-cream-dim hover:text-gold
                               transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-gold group-hover:w-4 transition-all duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-playfair text-lg text-cream mb-5">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FiPhone size={15} className="text-gold mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-poppins text-sm text-cream-dim">+91 98765 43210</p>
                  <p className="font-poppins text-xs text-cream-dim/60">Mon – Sat, 9am – 8pm</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FiMail size={15} className="text-gold mt-0.5 flex-shrink-0" />
                <p className="font-poppins text-sm text-cream-dim">hello@brownibrothers.in</p>
              </li>
              <li className="flex items-start gap-3">
                <FiMapPin size={15} className="text-gold mt-0.5 flex-shrink-0" />
                <p className="font-poppins text-sm text-cream-dim">
                  123 Cocoa Lane, Bandra West,
                  <br />Mumbai, MH 400050
                </p>
              </li>
            </ul>
          </div>

          {/* WhatsApp Order */}
          <div>
            <h4 className="font-playfair text-lg text-cream mb-5">Order Directly</h4>
            <p className="font-poppins text-sm text-cream-dim leading-relaxed mb-6">
              Skip the queue. Place your order on WhatsApp and get a confirmation within minutes.
            </p>
            <motion.a
              href="https://wa.me/1234567890?text=Hi!%20I%27d%20like%20to%20order%20from%20Browni%20Brothers!"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 bg-[#25D366] text-white
                         font-poppins text-sm font-semibold px-6 py-3 rounded-full
                         shadow-[0_0_25px_rgba(37,211,102,0.25)] hover:shadow-[0_0_40px_rgba(37,211,102,0.4)]
                         transition-all duration-300"
            >
              <FaWhatsapp size={18} />
              Order on WhatsApp
            </motion.a>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent mb-6" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-poppins text-xs text-cream-dim/50">
            © {new Date().getFullYear()} Browni Brothers. All rights reserved.
          </p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Service', 'Refund Policy'].map((item) => (
              <a
                key={item}
                href="#"
                className="font-poppins text-xs text-cream-dim/50 hover:text-gold
                           transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
