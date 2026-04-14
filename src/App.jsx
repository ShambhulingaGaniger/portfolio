import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const Divider = () => (
  <div className="px-6 md:px-16 lg:px-32" aria-hidden="true">
    <div className="section-divider mx-auto max-w-6xl border-t border-dashed border-border/70" />
  </div>
);

const AmbientBackground = () => (
  <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
    <motion.div
      animate={{ x: [0, 42, -24, 0], y: [0, -28, 34, 0], scale: [1, 1.12, 0.94, 1] }}
      transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      className="absolute left-[-8rem] top-24 h-72 w-72 rounded-full bg-primary/15 blur-3xl"
    />
    <motion.div
      animate={{ x: [0, -36, 30, 0], y: [0, 34, -18, 0], scale: [1, 0.9, 1.16, 1] }}
      transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
      className="absolute right-[-7rem] top-1/3 h-80 w-80 rounded-full bg-accent/10 blur-3xl"
    />
    <div
      className="absolute inset-0 opacity-[0.08]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(70,250,228,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(70,250,228,0.4) 1px, transparent 1px)",
        backgroundSize: "72px 72px",
      }}
    />
  </div>
);

const App = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-bg bg-aurora-dark text-text">
      <AmbientBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Divider />
        <About />
        <Divider />
        <Experience />
        <Divider />
        <Projects />
        <Divider />
        <Certifications />
        <Divider />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
