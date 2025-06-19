import { 
  FaHtml5, 
  FaCss3Alt, 
  FaJs, 
  FaBootstrap, 
  FaReact, 
  FaPhp,
  FaLaravel,
  FaFigma,
  FaDatabase 
} from 'react-icons/fa'
import { SiTailwindcss, SiMysql } from 'react-icons/si'
import { motion } from 'framer-motion'

const Skills = () => {
  const skills = [
    { name: 'HTML5', icon: <FaHtml5 size={40} />, color: 'text-orange-500' },
    { name: 'CSS3', icon: <FaCss3Alt size={40} />, color: 'text-blue-500' },
    { name: 'Tailwind CSS', icon: <SiTailwindcss size={40} />, color: 'text-cyan-400' },
    { name: 'JavaScript', icon: <FaJs size={40} />, color: 'text-yellow-400' },
    { name: 'Bootstrap', icon: <FaBootstrap size={40} />, color: 'text-purple-500' },
    { name: 'React.js', icon: <FaReact size={40} />, color: 'text-blue-400' },
    { name: 'PHP', icon: <FaPhp size={40} />, color: 'text-purple-400' },
    { name: 'Laravel', icon: <FaLaravel size={40} />, color: 'text-red-500' },
    { name: 'Figma', icon: <FaFigma size={40} />, color: 'text-pink-500' },
    { name: 'MySQL', icon: <SiMysql size={40} />, color: 'text-blue-600' },
  ]

  return (
    <section id="skills" className="py-20 bg-gray-800/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="text-cyan-400">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="flex flex-col items-center bg-gray-700/50 p-6 rounded-xl hover:bg-gray-700/70 transition-all"
            >
              <div className={`${skill.color} mb-3`}>
                {skill.icon}
              </div>
              <span className="text-white font-medium">{skill.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills