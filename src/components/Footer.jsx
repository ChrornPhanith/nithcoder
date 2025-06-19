import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaTelegram, FaFacebook, FaEnvelope, FaCode, FaArrowUp } from 'react-icons/fa'

const Footer = () => {
  const socialLinks = [
    { icon: <FaGithub size={20} />, url: 'https://github.com/ChrornPhanith', name: 'GitHub' },
    { icon: <FaLinkedin size={20} />, url: 'https://www.linkedin.com/in/chrorn-phanith-04256836b', name: 'LinkedIn' },
    { icon: <FaFacebook size={20} />, url: 'https://web.facebook.com/chrorn.phanith', name: 'Facebook' },
    { icon: <FaTelegram size={20} />, url: 'https://t.me/phanithh2428', name: 'Telegram' },
  ]

  const quickLinks = [
    { name: 'Home', url: '#home' },
    { name: 'Projects', url: '#projects' },
    { name: 'Skills', url: '#skills' },
    { name: 'About', url: '#about' },
    { name: 'Contact', url: '#contact' },
  ]

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-800 py-12 backdrop-blur-sm relative">
      {/* Back to Top Button */}
      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-cyan-500 to-purple-600 text-white p-3 rounded-full shadow-lg z-50"
        aria-label="Back to top"
      >
        <FaArrowUp size={20} />
      </motion.button>

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex flex-col items-center md:items-start"
          >
            <div className="flex items-center mb-4">
              <FaCode className="text-cyan-400 mr-2 text-2xl" />
              <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                NITHCODER
              </h2>
            </div>
            <p className="text-gray-400 text-center md:text-left mb-4">
              Crafting innovative digital solutions with clean code and creative design.
            </p>
            <a 
              href="mailto:pnith2428@gmail.com" 
              className="flex items-center text-gray-300 hover:text-cyan-400 transition-colors"
            >
              <FaEnvelope className="mr-2" /> pnith2428@gmail.com
            </a>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <motion.a
                    href={link.url}
                    whileHover={{ x: 5 }}
                    className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center"
                  >
                    <span className="w-2 h-2 bg-cyan-400 rounded-full mr-2"></span>
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex flex-col items-center md:items-end"
          >
            <h3 className="text-xl font-semibold text-white mb-4">Connect With Me</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="bg-gray-700/50 hover:bg-gray-700/80 p-3 rounded-full text-gray-300 hover:text-cyan-400 transition-all flex flex-col items-center group"
                  aria-label={link.name}
                >
                  {link.icon}
                  <span className="text-xs mt-1 opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
                    {link.name}
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-gray-700 mt-12 pt-8 text-center"
        >
          <p className="text-gray-500">
            © {new Date().getFullYear()} <span className="font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">NITHCODER</span>. All rights reserved.
          </p>
          <p className="text-gray-600 text-sm mt-2">
            Crafted with passion and React.js
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer