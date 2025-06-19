import { motion } from 'framer-motion'
import { FaGraduationCap, FaBook, FaLightbulb } from 'react-icons/fa'

const About = () => {
  const educationItems = [
    { 
      year: '2022 - Present', 
      degree: 'Information Technology', 
      school: 'Regional Polytechnic Institute Techo Sen Kampot',
      description: 'Specializing in Web Development and Software Engineering'
    },
    { 
      year: '2019 - 2022', 
      degree: 'High School Diploma', 
      school: 'Angromeas High School',
      description: 'Focus on Mathematics and Computer Science'
    }
  ]

  return (
    <section id="about" className="py-20 bg-gray-800/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="text-cyan-400">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto"></div>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="md:w-1/2"
          >
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <FaGraduationCap className="text-cyan-400" /> Who I Am
            </h3>
            <p className="text-gray-300 mb-4">
              I'm a passionate Computer Science student with a strong interest in web development and 
              creating digital solutions. While I may not have professional experience yet, I've 
              dedicated countless hours to personal projects, online courses, and university 
              assignments to build my skills.
            </p>
            <p className="text-gray-300 mb-4">
              My journey in tech started when I built my first website at 18, and since then I've been 
              constantly learning new technologies and frameworks. I particularly enjoy the creative 
              problem-solving aspect of programming and the satisfaction of seeing my code come to life.
            </p>
            <p className="text-gray-300">
              When I'm not coding, you can find me exploring new technologies, contributing to open-source 
              projects, or participating in coding challenges to sharpen my skills.
            </p>

            <div className="mt-8 bg-gray-700/50 p-6 rounded-xl backdrop-blur-sm">
              <h4 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <FaLightbulb className="text-yellow-400" /> What I'm Looking For
              </h4>
              <p className="text-gray-300">
                I'm actively seeking internship opportunities or junior developer roles where I can 
                apply my knowledge, learn from experienced professionals, and contribute to real-world 
                projects. I'm particularly interested in front-end development and full-stack positions.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="md:w-1/2"
          >
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <FaBook className="text-purple-400" /> My Education
            </h3>
            <div className="space-y-8">
              {educationItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="relative pl-10 before:absolute before:left-0 before:top-2 before:w-6 before:h-6 before:rounded-full before:bg-gradient-to-br before:from-cyan-400 before:to-purple-500 before:z-10 after:absolute after:left-3 after:top-8 after:w-0.5 after:h-full after:bg-gray-600 last:after:h-0"
                >
                  <div className="bg-gray-700/50 p-6 rounded-lg backdrop-blur-sm hover:bg-gray-700/70 transition-all">
                    <span className="text-cyan-400 font-medium">{item.year}</span>
                    <h4 className="text-xl font-semibold mt-1">{item.degree}</h4>
                    <p className="text-gray-400 font-medium">{item.school}</p>
                    <p className="text-gray-300 mt-2">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 p-6 rounded-xl border border-gray-700">
              <h4 className="text-xl font-semibold mb-3">Current Focus</h4>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">•</span>
                  <span>Deepening my React.js and JavaScript knowledge</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">•</span>
                  <span>Learning backend development with Laravel and MySQL</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">•</span>
                  <span>Building personal projects to expand my portfolio</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">•</span>
                  <span>Participating in hackathons and coding competitions</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About