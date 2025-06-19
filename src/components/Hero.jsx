import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaFacebook, FaTelegram, FaFileDownload } from 'react-icons/fa'
import { HiOutlineMail } from 'react-icons/hi'
import { useEffect, useState } from 'react'


const Hero = () => {
  const socialLinks = [
    { icon: <FaGithub size={20} />, url: 'https://github.com/ChrornPhanith' },
    { icon: <FaLinkedin size={20} />, url: 'https://www.linkedin.com/in/chrorn-phanith-04256836b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app' },
    { icon: <FaFacebook size={20} />, url: 'https://web.facebook.com/chrorn.phanith' },
    { icon: <FaTelegram size={20} />, url: 'https://t.me/phanithh2428' },
  ]

  const titles = ["Web Developer", "Student", "Problem Solver", "Programmer"]
  const [displayedTitle, setDisplayedTitle] = useState('')
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0)
  const [isTyping, setIsTyping] = useState(true)

  useEffect(() => {
    let timeout

    if (isTyping) {
      // Typing effect
      if (displayedTitle.length < titles[currentTitleIndex].length) {
        timeout = setTimeout(() => {
          setDisplayedTitle(titles[currentTitleIndex].substring(0, displayedTitle.length + 1))
        }, 100) // Typing speed (adjust as needed)
      } else {
        // Pause at full title
        timeout = setTimeout(() => {
          setIsTyping(false)
        }, 1500) // Pause duration
      }
    } else {
      // Deleting effect
      if (displayedTitle.length > 0) {
        timeout = setTimeout(() => {
          setDisplayedTitle(displayedTitle.substring(0, displayedTitle.length - 1))
        }, 50) // Deleting speed (faster than typing)
      } else {
        // Move to next title
        setCurrentTitleIndex((prevIndex) => (prevIndex + 1) % titles.length)
        setIsTyping(true)
      }
    }

    return () => clearTimeout(timeout)
  }, [displayedTitle, currentTitleIndex, isTyping, titles])

  return (
    <section id="home" className="min-h-screen flex items-center pt-20">
      <div className="container mx-auto px-6 py-16 md:py-24">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2 mb-12 md:mb-0"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Hi, I'm <span className="text-cyan-400">CHRORN PHANITH</span>
            </h1>
            <h2 className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
              {displayedTitle}
              <span className="animate-pulse">|</span> {/* Cursor indicator */}
            </h2>
            <p className="text-gray-300 mb-8 max-w-lg">
              I build exceptional digital experiences. With a focus on user-centered design and clean
              code, I create websites and applications that are both beautiful and functional.
            </p>
            <div className="flex flex-wrap gap-4">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-lg font-medium shadow-lg hover:shadow-cyan-500/30 transition-all"
              >
                Contact Me
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/Resume.pdf"  // This points to public/Resume.pdf
                download="ChrornPhanith_Resume.pdf"  // This sets the downloaded filename
                className="flex items-center gap-2 border border-cyan-400 text-cyan-400 px-6 py-3 rounded-lg font-medium hover:bg-cyan-400/10 transition-all"
              >
                <FaFileDownload /> Download Resume
              </motion.a>
            </div>
          </motion.div>
{/* <h1>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolorem expedita suscipit minus odit accusantium. Exercitationem, atque! Esse vel, magnam doloribus voluptas, illo voluptatem dolorem sed incidunt quod minus, voluptatibus repellat.</h1> */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:w-1/2 flex justify-center"
          >
            <div className="relative">
              <div className="w-64 h-64 md:w-100 md:h-100 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 p-1">
                <div className="w-full h-full rounded-full bg-gray-800 overflow-hidden">
                  {/* Replace with your image */}
                  <div className="w-full h-full bg-gray-700 flex items-center justify-center text-gray-400">
                    <img src='image/Nith.png' alt='myphoto' className='w-[250px] h-[250px] md:w-[400px] md:h-[400px] object-cover' />
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-gray-800 p-4 rounded-xl shadow-xl">
                <div className="flex space-x-4">
                  {socialLinks.map((link, index) => (
                    <motion.a
                      key={index}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -5, color: '#06b6d4' }}
                      className="text-gray-400 hover:text-cyan-400 transition-colors"
                    >
                      {link.icon}
                    </motion.a>
                  ))}
                </div>
              </div>
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute -top-10 -left-10 w-20 h-20 rounded-full bg-purple-500/20 blur-xl"
              ></motion.div>
              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 1,
                }}
                className="absolute -bottom-10 -right-10 w-24 h-24 rounded-full bg-cyan-500/20 blur-xl"
              ></motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero