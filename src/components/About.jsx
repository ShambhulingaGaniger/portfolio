import { motion } from "framer-motion";
import { FiBookOpen, FiCpu, FiGlobe, FiTool } from "react-icons/fi";
import { SiJavascript, SiPython, SiReact, SiSalesforce } from "react-icons/si";

const sectionReveal = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const cardContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const skillGroups = [
  {
    title: "Programming Languages",
    icon: SiJavascript,
    chips: ["Java", "Python", "C", "SQL", "Apex", "JavaScript"],
    className: "bg-surface text-primary border-border",
  },
  {
    title: "Salesforce",
    icon: SiSalesforce,
    chips: ["Apex", "Triggers", "LWC", "Custom Objects", "SOQL", "Integration"],
    className: "bg-primary/15 text-accent border-primary/30",
  },
  {
    title: "DevOps / Tools",
    icon: FiTool,
    chips: ["CI/CD", "Salesforce CLI", "Git", "GitHub Actions"],
    className: "bg-caramel text-text border-accent/30",
  },
  {
    title: "ML / AI",
    icon: SiPython,
    chips: ["MTCNN", "Pandas", "NumPy", "OpenCV", "DeepSeek (LLM)"],
    className: "bg-surface text-primary border-border",
  },
  {
    title: "Frontend",
    icon: SiReact,
    chips: ["React", "LWC", "Responsive UI", "Component Systems"],
    className: "bg-primary/15 text-accent border-primary/30",
  },
  {
    title: "Languages",
    icon: FiGlobe,
    chips: ["Kannada", "Hindi", "English"],
    className: "bg-caramel text-text border-accent/30",
  },
];

const activities = [
  "IEEE Member - Workshops & Technical Conferences",
  "Tech Ignite 1.0 - 2nd Place in Algorithm Optimization among 50 teams",
  "Tech Ignite 2.0 - Volunteer Coordinator for a 150+ participant event",
];

const About = () => {
  return (
    <section id="about" className="bg-bg/80 px-6 py-20 md:px-16 lg:px-32">
      <motion.div
        variants={sectionReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.9fr_1.1fr]"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-accent">
            Who I Am
          </p>
          <h2 className="mt-3 font-display text-[28px] font-semibold leading-tight text-primary md:text-[40px]">
            About Me
          </h2>
          <div className="mt-4 h-[3px] w-10 rounded-full bg-accent" />

          <p className="mt-8 text-base leading-[1.8] text-text">
            Computer Science undergraduate at Basaveshwar Engineering College (GPA: 8.42/10) with
            hands-on experience in Salesforce development, AI-powered applications, and full-stack
            engineering. Research intern at IIT Hyderabad, working on medical data labeling and ML
            dataset preparation.
          </p>

          <motion.div
            whileHover={{ y: -6, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="mt-8 rounded-xl border border-border bg-warmWhite p-5 shadow-soft"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-accent">
                <FiBookOpen size={18} />
              </span>
              <div>
                <h3 className="text-xl font-semibold text-text">
                  Basaveshwar Engineering College, Bagalkot
                </h3>
                <p className="text-sm font-medium text-accent">
                  BE Computer Science | GPA: 8.42/10
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-muted">2022 - June 2026 (Expected)</p>
            <p className="mt-4 border-t border-dashed border-border pt-4 text-sm leading-relaxed text-text">
              Jawahar Navodaya Vidyalaya, Haveri - CBSE XII: 80.50% | X: 77.50%
            </p>
          </motion.div>

          <div className="mt-8 rounded-xl border border-border/80 bg-surface/55 p-5">
            <div className="flex items-center gap-3 text-primary">
              <FiCpu size={18} />
              <h3 className="text-xl font-semibold text-text">Activities &amp; Achievements</h3>
            </div>
            <ul className="mt-4 space-y-3">
              {activities.map((activity) => (
                <li key={activity} className="flex gap-3 text-sm leading-relaxed text-text">
                  <span className="mt-[9px] h-2 w-2 flex-none rounded-full bg-accent" />
                  <span>{activity}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-accent">
            Technical Skills
          </p>
          <h3 className="mt-3 font-display text-[28px] font-semibold leading-tight text-primary md:text-[40px]">
            Skill Matrix
          </h3>
          <div className="mt-4 h-[3px] w-10 rounded-full bg-accent" />

          <motion.div
            variants={cardContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-8 grid gap-5 sm:grid-cols-2"
          >
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <motion.div
                  key={group.title}
                  variants={cardReveal}
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="rounded-2xl border border-border bg-warmWhite p-5 shadow-soft"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-accent">
                      <Icon size={16} />
                    </span>
                    <h3 className="text-base font-semibold text-text">{group.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.chips.map((chip) => (
                      <span
                        key={chip}
                        className={`rounded-full border px-4 py-1.5 text-[13px] font-medium ${group.className}`}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;

