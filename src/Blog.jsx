import { motion } from "framer-motion";

const blogPosts = [
  {
    title: "Mastering JavaScript ES6",
    desc: "Learn modern JavaScript features and best practices to write clean, efficient code.",
    link: "#",
  },
  {
    title: "Building MERN Stack Applications",
    desc: "Step-by-step guide to creating full-stack applications using MongoDB, Express, React, and Node.js.",
    link: "#",
  },
  {
    title: "AI Integration in Web Apps",
    desc: "Explore how to integrate AI features into your web applications for smarter user experiences.",
    link: "#",
  },
  {
    title: "API Security Essentials",
    desc: "Secure your APIs with authentication, authorization, and best security practices.",
    link: "#",
  },
  {
    title: "Optimizing Web Performance",
    desc: "Techniques to make your websites faster, more secure, and SEO-friendly.",
    link: "#",
  },
  {
    title: "Startup Growth Hacks",
    desc: "Learn practical strategies to grow your tech startup efficiently.",
    link: "#",
  },
];

export default function BlogSection({ sectionClass, fadeUp }) {
  return (
    <section
      id="blog"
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
        Blog
      </motion.h2>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {blogPosts.map((post) => (
          <motion.div
            key={post.title}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col justify-between shadow-lg hover:scale-105 hover:shadow-2xl transition-transform duration-500"
            whileHover={{ scale: 1.05 }}
          >
            <div>
              <h3 className="text-xl font-semibold text-white mb-3">{post.title}</h3>
              <p className="text-white/90 mb-5">{post.desc}</p>
            </div>
            <a
              href={post.link}
              className="mt-auto inline-block px-4 py-2 bg-teal-300 text-black font-semibold rounded-lg hover:bg-teal-400 transition-colors text-center"
            >
              Learn More
            </a>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
