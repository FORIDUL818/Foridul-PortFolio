
import { FaCode, FaDatabase, FaRobot, FaRocket, FaShieldAlt } from "react-icons/fa";
import { motion } from "framer-motion";

const services = [
  { icon: <FaCode size={30} />, title: "Web Development", desc: "Full-Stack Web Development — From concept to deployment." },
  { icon: <FaRocket size={30} />, title: "API Development", desc: "Secure, scalable, and fast REST APIs." },
  { icon: <FaDatabase size={30} />, title: "Database Solutions", desc: "MongoDB, MySQL, advanced schema design." },
  { icon: <FaRobot size={30} />, title: "AI Integration", desc: "Smart, AI-driven features in applications." },
  { icon: <FaShieldAlt size={30} />, title: "Performance Optimization", desc: "Speed, security, and SEO tuning." },
];

export default function ServicesSection({ sectionClass, fadeUp }) {
  return (
    <section
      id="service"
      className={sectionClass}
      style={{ background: "linear-gradient(135deg, #141e30, #243b55)" }}
    >
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-teal-300 mb-10"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        My Services
      </motion.h2>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {services.map((service) => (
          <motion.div
            key={service.title}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 flex flex-col items-center text-center shadow-lg hover:scale-105 hover:shadow-2xl transition-transform duration-500"
            whileHover={{ scale: 1.05 }}
          >
            <div className="text-teal-300 mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold text-white mb-2">{service.title}</h3>
            <p className="text-white/90">{service.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}