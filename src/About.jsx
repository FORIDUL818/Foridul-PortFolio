import { motion } from "framer-motion";
import { FaJs, FaReact, FaNodeJs, FaDatabase } from "react-icons/fa";

export default function AboutSection({ sectionClass, fadeUp }) {
  return (
    <section
      id="about"
      className={sectionClass}
      style={{ background: "linear-gradient(135deg, #0f2027, #2c5364)" }}
    >
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-teal-300 mb-8 text-center"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        About Me
      </motion.h2>

      <motion.p
        className="max-w-4xl mx-auto text-white/90 text-lg md:text-xl mb-10 text-center"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        I am a dedicated software developer with strong skills in JavaScript, DSA, OOP, and backend development. I have experience building MERN stack applications, designing robust APIs, and optimizing databases for performance and security.  
        <br />
        My ambition is to work with world-class tech teams, contribute to meaningful projects, and eventually build my own successful software company. I combine traditional work ethics with forward-thinking innovation to deliver high-quality software solutions.
      </motion.p>

      {/* Skills / Expertise Cards */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {[
          { icon: <FaJs className="text-yellow-400 text-4xl" />, title: "JavaScript" },
          { icon: <FaReact className="text-teal-300 text-4xl" />, title: "React & Redux" },
          { icon: <FaNodeJs className="text-green-400 text-4xl" />, title: "Node.js & Express" },
          { icon: <FaDatabase className="text-purple-400 text-4xl" />, title: "MongoDB & SQL" },
        ].map((skill) => (
          <motion.div
            key={skill.title}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-lg hover:scale-105 hover:shadow-2xl transition-transform duration-500"
            whileHover={{ scale: 1.05 }}
          >
            {skill.icon}
            <h3 className="text-xl font-semibold text-white mt-4">{skill.title}</h3>
          </motion.div>
        ))}
      </motion.div>

      {/* Achievements / Stats */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mt-12"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {[
          { number: "2+", label: "Years Experience" },
          { number: "20+", label: "Projects Completed" },
          { number: "10+", label: "Skills & Technologies" },
        ].map((stat) => (
          <motion.div
            key={stat.label}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center shadow-lg hover:scale-105 transition-transform duration-500"
          >
            <h3 className="text-3xl font-bold text-teal-300">{stat.number}</h3>
            <p className="text-white/90 mt-2">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
            