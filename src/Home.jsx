import React, { useCallback } from "react";
import { motion } from "framer-motion";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import Typewriter from "typewriter-effect";
import ServicesSection from "./serviceSection";
import BlogSection from "./Blog";
import ContactSection from "./Contact";
import AboutSection from "./About";
import Footer from "./Footer";
import Navbar from "./NavBer";

export default function Portfolio() {
  // Initialize particles
  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  const particlesOptions = {
    fullScreen: { enable: false },
    background: { color: "#0e0e10" },
    fpsLimit: 60,
    interactivity: {
      events: { onHover: { enable: true, mode: "repulse" }, resize: true },
      modes: { repulse: { distance: 100, duration: 0.4 } },
    },
    particles: {
      number: { value: 80, density: { enable: true, area: 800 } },
      color: { value: "#4dd0e1" },
      links: { enable: true, color: "#4dd0e1", distance: 130, opacity: 0.35, width: 1 },
      move: { enable: true, speed: 1, outModes: { default: "bounce" } },
      size: { value: { min: 1, max: 3 } },
      opacity: { value: 0.6 },
    },
    detectRetina: true,
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const sectionClass =
    "relative min-h-screen flex flex-col items-center justify-center text-center px-5 py-28";

  return (
    <div className="relative min-h-screen text-white font-poppins overflow-x-hidden">
      <style>{`html { scroll-behavior: smooth; }`}</style>

      {/* Navbar */}
       <Navbar />


      {/* Hero Section */}
      <section
  id="home"
  className="relative min-h-screen w-full flex flex-col items-center justify-center"
  style={{
    background: "linear-gradient(135deg, #0f2027, #2c5364), url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1650&q=80') no-repeat center center/cover",
  }}
>
  {/* Dark overlay */}
  <div className="absolute inset-0 bg-black/60"></div>

  {/* Particles */}
  <Particles
    id="tsparticles"
    init={particlesInit}
    options={particlesOptions}
    className="absolute inset-0 z-10"
  />

  {/* Content */}
  <motion.div
    className="relative z-20 text-center px-5"
    variants={fadeUp}
    initial="hidden"
    animate="visible"
  >
    <h1 className="text-5xl md:text-7xl font-extrabold text-teal-300 drop-shadow-xl">
      Hi, I'm Foridul Islam
    </h1>

    <div className="mt-4 text-xl md:text-2xl text-white/90">
      <Typewriter
        options={{ loop: true, delay: 35, deleteSpeed: 20 }}
        onInit={(tw) => {
          tw.typeString("MERN Stack Developer")
            .pauseFor(1200)
            .deleteAll()
            .typeString("Full-Stack Engineer")
            .pauseFor(1200)
            .deleteAll()
            .typeString("AI & API Specialist")
            .pauseFor(1200)
            .deleteAll()
            .typeString("Future Tech Entrepreneur")
            .pauseFor(1200)
            .start();
        }}
      />
    </div>

    <motion.p className="mt-5 max-w-2xl mx-auto text-white/90 text-lg md:text-xl">
      I blend clean design with powerful functionality to deliver exceptional digital experiences. My work combines modern innovation with traditional work ethics.
    </motion.p>

    {/* Call-to-Action Buttons */}
    <div className="mt-8 flex flex-col md:flex-row justify-center gap-4">
      <a
        href="#contact"
        className="px-6 py-3 bg-teal-300 text-black font-semibold rounded-lg hover:bg-teal-400 transition-colors"
      >
        Hire Me
      </a>
     <a
  href="/ForidulCV.pdf"        // root-relative path
  download="ForidulCV.pdf"    // sets the downloaded file name
  className="px-6 py-3 border border-teal-300 text-teal-300 font-semibold rounded-lg hover:bg-teal-300 hover:text-black transition-colors"
>
 Download my CV
</a>

    </div>
  </motion.div>
</section>


      {/* About Section */}
      <AboutSection sectionClass={sectionClass} fadeUp={fadeUp} />

      {/* Services Section */}
        <ServicesSection sectionClass={sectionClass} fadeUp={fadeUp} />

      {/* Blog Section */}
        <BlogSection sectionClass={sectionClass} fadeUp={fadeUp} />

      {/* Contact Section */}
      <ContactSection sectionClass={sectionClass} fadeUp={fadeUp} />

      {/* Footer */}
       <Footer />
    </div>
  );
}
