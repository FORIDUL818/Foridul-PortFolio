import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
export default function ContactSection({ sectionClass, fadeUp }) {
  return (
    <section
      id="contact"
      className={sectionClass}
      style={{ background: "linear-gradient(135deg, #0f2027, #2c5364)" }}
    >
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-teal-300 mb-10 text-center"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        Contact Me
      </motion.h2>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Contact Info Card */}
        <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 shadow-lg flex flex-col gap-6 hover:scale-105 transition-transform duration-500">
          <p className="text-white/90"><span className="font-semibold">Email:</span> foridulislamdise880@gmail.com</p>
          <p className="text-white/90"><span className="font-semibold">Phone:</span> 01775962514</p>
          <p className="text-white/90"><span className="font-semibold">Location:</span> Dhaka, Bangladesh</p>
          <div className="flex gap-4 mt-4">
            <a href="https://www.linkedin.com/in/foridulislam22/" target="_blank" rel="noopener noreferrer" className="text-teal-300 hover:text-white text-2xl"><FaLinkedin /></a>
            <a href="https://github.com/FORIDUL818" target="_blank" rel="noopener noreferrer" className="text-teal-300 hover:text-white text-2xl"><FaGithub /></a>
            <a href="https://www.facebook.com/Foridul.islamftr" target="_blank" rel="noopener noreferrer" className="text-teal-300 hover:text-white text-2xl"><FaFacebook /></a>
          </div>

          {/* Google Map */}
          <div className="mt-6 w-full h-48 overflow-hidden rounded-xl border border-white/20">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.902510979623!2d90.41251861543091!3d23.810331984564032!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755bf5b1b6f2a5b%3A0x6b8c8f9b7c8f9b7c!2sDhaka%2C%20Bangladesh!5e0!3m2!1sen!2sus!4v1691400000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="Google Map"
            ></iframe>
          </div>
        </div>

        {/* Contact Form Card */}
        <motion.form
          className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 shadow-lg flex flex-col gap-5 hover:scale-105 transition-transform duration-500"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-teal-300"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-teal-300"
          />
          <textarea
            rows={5}
            placeholder="Your Message"
            className="p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-teal-300"
          />
          <button
            type="submit"
            className="mt-3 px-6 py-3 bg-teal-300 text-black font-semibold rounded-lg hover:bg-teal-400 transition-colors"
          >
            Send Message
          </button>
        </motion.form>
      </motion.div>
    </section>
  );
}
