import { motion } from "framer-motion";
import { useState } from "react";
import { FiDownload, FiGithub, FiLinkedin, FiMail, FiPhone } from "react-icons/fi";
import profileImage from "../assets/profile.jpg";

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const Hero = () => {
  const [imageLoaded, setImageLoaded] = useState(Boolean(profileImage));

  return (
    <section
      id="home"
      className="relative min-h-screen bg-bg/80 bg-paper-radial px-6 pb-20 pt-28 md:px-16 lg:px-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[minmax(0,0.58fr)_minmax(360px,0.42fr)]">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative z-10"
        >
          <motion.p
            variants={fadeUp}
            className="mb-4 text-[13px] font-semibold uppercase tracking-[0.18em] text-accent"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="bg-gradient-to-r from-primary via-accent to-text bg-clip-text font-display text-[36px] font-bold leading-[1.04] text-transparent drop-shadow-[0_0_22px_rgba(70,250,228,0.18)] md:text-[64px]"
          >
            Shambhulinga Ganiger
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-5 flex flex-wrap items-center gap-2 text-lg font-medium text-accent md:text-xl"
          >
            <span>Salesforce Developer &middot; AI &amp; Full Stack Enthusiast</span>
            <motion.span
              aria-hidden="true"
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 1.05, repeat: Infinity, ease: "easeInOut" }}
              className="inline-block h-6 w-[2px] rounded-full bg-accent"
            />
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-[460px] text-base leading-[1.8] text-text"
          >
            I build scalable Salesforce solutions and AI-driven applications that solve real-world
            problems. Currently pursuing BE in Computer Science at BEC Bagalkot.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-7 flex flex-col gap-3 text-sm text-text sm:flex-row sm:flex-wrap sm:gap-6"
          >
            <a
              href="mailto:shambhulingaganager@gmail.com"
              className="inline-flex items-center gap-2 transition-colors hover:text-primary"
            >
              <FiMail className="text-accent" size={16} />
              shambhulingaganager@gmail.com
            </a>
            <a
              href="tel:+917795221426"
              className="inline-flex items-center gap-2 transition-colors hover:text-primary"
            >
              <FiPhone className="text-accent" size={16} />
              +91 7795221426
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-lg bg-primary px-7 py-3 text-[15px] font-semibold text-coffeeDark shadow-glow transition-colors hover:bg-accent"
            >
              View Projects
            </motion.a>
            <motion.a
              href="/documents/shambhulinga-ganiger-resume.md"
              download
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-lg border-[1.5px] border-primary/70 bg-primary/5 px-7 py-3 text-[15px] font-semibold text-primary shadow-soft transition-colors hover:bg-primary hover:text-coffeeDark"
            >
              <FiDownload size={16} />
              Download Resume
            </motion.a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-6 flex gap-4">
            {[
              {
                label: "LinkedIn",
                href: "https://www.linkedin.com/in/shambhuling-n-g",
                icon: FiLinkedin,
              },
              {
                label: "GitHub",
                href: "https://github.com/ShambhulingaGaniger",
                icon: FiGithub,
              },
            ].map((social) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-accent transition-colors hover:text-primary"
                >
                  <Icon size={22} />
                </motion.a>
              );
            })}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
          className="relative mx-auto flex w-full max-w-[460px] justify-center lg:justify-end"
        >
          <div
            className="absolute -right-5 -top-8 h-56 w-56 rounded-full opacity-70"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(70,250,228,0.42) 1.5px, transparent 1.5px)",
              backgroundSize: "18px 18px",
            }}
            aria-hidden="true"
          />

          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            className="absolute inset-4 rounded-[34px] border border-primary/20"
          />
          <motion.div
            aria-hidden="true"
            animate={{ rotate: -360 }}
            transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
            className="absolute inset-10 rounded-[30px] border border-accent/10"
          />

          <motion.svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-4 bottom-8 h-24 w-24 text-accent/25"
            fill="none"
          >
            <path
              d="M30 48h48v22a18 18 0 0 1-18 18H48a18 18 0 0 1-18-18V48Z"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M78 55h8a11 11 0 0 1 0 22h-8"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path d="M40 34c0-9 8-9 8-18" stroke="currentColor" strokeWidth="5" />
            <path d="M60 34c0-9 8-9 8-18" stroke="currentColor" strokeWidth="5" />
          </motion.svg>

          <motion.div
            animate={{ y: [0, -12, 0], rotate: [0, 0.6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.025, rotate: 0 }}
            className="relative h-[430px] w-full max-w-[380px]"
          >
            <div className="absolute -inset-6 rounded-[34px] bg-primary/20 blur-3xl" />
            <motion.div
              animate={{ x: [0, 8, 0], y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-4 top-4 h-full w-full rounded-[30px] border-[3px] border-dashed border-accent/70"
            />
            <div className="relative h-full w-full overflow-hidden rounded-[30px] border border-primary/35 bg-gradient-to-br from-surface via-border to-primary shadow-glow">
              {imageLoaded ? (
                <img
                  src={profileImage}
                  alt="Portrait of Shambhulinga Ganiger"
                  onError={() => setImageLoaded(false)}
                  className="h-full w-full object-cover object-center contrast-110 saturate-125"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-display text-[80px] font-bold text-coffeeDark/40">
                  SG
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-primary/10" />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-primary/20 bg-bg/55 px-4 py-3 text-sm text-text shadow-soft backdrop-blur-xl">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                  Salesforce + AI
                </span>
                <span className="mt-1 block text-muted">Building calm, useful systems from complex ideas.</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
