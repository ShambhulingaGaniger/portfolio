import { AnimatePresence, motion } from "framer-motion";
import { useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const navItems = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Certifications", href: "#certifications", id: "certifications" },
  { label: "Contact", href: "#contact", id: "contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      let currentId = "home";

      navItems.forEach((item) => {
        const section = document.getElementById(item.id);
        if (section && section.offsetTop <= window.scrollY + 140) {
          currentId = item.id;
        }
      });

      setActiveSection(currentId);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const renderLink = (item) => {
    const isActive = activeSection === item.id;

    return (
      <a
        key={item.href}
        href={item.href}
        onClick={() => setIsOpen(false)}
        className={`group relative inline-flex py-1 text-sm font-medium transition-colors duration-300 ${
          isActive ? "text-primary" : "text-text hover:text-primary"
        }`}
      >
        {item.label}
        <span
          className={`absolute -bottom-1 left-0 h-[2px] w-full origin-left rounded-full bg-primary transition-transform duration-300 ${
            isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
          }`}
        />
      </a>
    );
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className="fixed left-0 top-0 z-50 w-full border-b border-primary/15 bg-bg/75 shadow-soft backdrop-blur-2xl"
    >
      <motion.div
        style={{ scaleX: progressScale }}
        className="absolute bottom-[-1px] left-0 h-[2px] w-full origin-left bg-gradient-to-r from-transparent via-primary to-transparent"
      />
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-16 lg:px-0">
        <a
          href="#home"
          aria-label="Shambhulinga Ganiger home"
          className="font-display text-[22px] font-bold leading-none text-primary"
        >
          SG
        </a>

        <div className="hidden items-center gap-7 md:flex">{navItems.map(renderLink)}</div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 bg-warmWhite/80 text-primary shadow-glow md:hidden"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
        </motion.button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="border-t border-primary/20 bg-warmWhite/95 px-6 py-5 shadow-soft backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-4">
              {navItems.map(renderLink)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
