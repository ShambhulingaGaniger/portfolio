import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";

const sectionReveal = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const projects = [
  {
    accent: "bg-primary",
    badge: "Full Stack + AI",
    title: "Smart Attendance System",
    description:
      "An automated campus-wide face recognition system that eliminates manual attendance. Built with a 4-member team, it uses MTCNN for face detection and OpenCV for real-time processing.",
    tech: ["React", "Flask", "MongoDB", "OpenCV", "MTCNN", "Python"],
    codeUrl: "https://github.com/Akshaygb/MiniPRO",
    actionLabel: "View Code",
    detailsUrl: "https://github.com/Akshaygb/MiniPRO",
  },
  {
    accent: "bg-accent",
    badge: "Salesforce + AI",
    title: "AI Interview Management System",
    description:
      "End-to-end interview automation integrating Salesforce CRM with a locally hosted DeepSeek LLM. Apex triggers manage candidates, while the LLM conducts AI-driven interview interactions. Automated result syncing and email notifications significantly reduce HR manual effort.",
    tech: ["Salesforce", "Apex", "LWC", "LLM", "DeepSeek", "Integration"],
    codeUrl: "https://github.com/ShambhulingaGaniger",
    actionLabel: "View Details",
    detailsUrl: "#contact",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="bg-bg/80 px-6 py-20 md:px-16 lg:px-32">
      <motion.div
        variants={sectionReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="mx-auto max-w-6xl"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-accent">
          What I&apos;ve Built
        </p>
        <h2 className="mt-3 font-display text-[28px] font-semibold leading-tight text-primary md:text-[40px]">
          Projects
        </h2>
        <div className="mt-4 h-[3px] w-10 rounded-full bg-accent" />

        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-10 grid gap-7 lg:grid-cols-2"
        >
          {projects.map((project) => (
            <motion.article
              key={project.title}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="group overflow-hidden rounded-2xl border border-border bg-warmWhite shadow-soft transition-shadow hover:shadow-card"
            >
              <div className={`h-1.5 w-full ${project.accent}`} />
              <div className="p-7">
                <span className="rounded-full bg-surface px-3 py-1 text-xs font-medium uppercase tracking-[0.08em] text-primary">
                  {project.badge}
                </span>
                <h3 className="mt-5 text-xl font-semibold text-text">{project.title}</h3>
                <p className="mt-4 text-sm leading-[1.8] text-text">{project.description}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border bg-bg px-3 py-1 text-xs font-medium text-accent"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex items-center justify-between gap-4 border-t border-dashed border-border pt-5">
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    <FiGithub size={17} />
                    {project.actionLabel}
                  </a>
                  <a
                    href={project.detailsUrl}
                    target={project.detailsUrl.startsWith("#") ? undefined : "_blank"}
                    rel={project.detailsUrl.startsWith("#") ? undefined : "noreferrer"}
                    aria-label={`${project.title} external link`}
                    className="text-accent transition-colors hover:text-primary"
                  >
                    <FiExternalLink size={20} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Projects;

