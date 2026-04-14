import { motion } from "framer-motion";
import { FiBriefcase } from "react-icons/fi";

const sectionReveal = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const experiences = [
  {
    company: "Arlig Technologies, Bengaluru",
    role: "Salesforce Developer Intern",
    duration: "January 2026 - Present",
    domain: "Real Estate | Media & Consulting",
    responsibilities: [
      "Developing and maintaining Salesforce solutions using Lightning Web Components (LWC), Apex triggers, and admin configurations for Real Estate and Media & Consulting domain clients",
      "Building and managing integrations between Salesforce and external systems",
      "Contributing to CI/CD pipeline automation using GitHub Actions and Salesforce CLI, reducing manual deployment effort and improving release reliability",
      "Collaborating with cross-functional teams to deliver scalable Salesforce features tailored to client business workflows",
    ],
  },
  {
    company: "IIT Hyderabad",
    role: "Research Intern",
    duration: "2024",
    domain: "Medical Data | Machine Learning",
    responsibilities: [
      "Worked on medical data labeling platforms for research-driven machine learning workflows",
      "Prepared ML datasets with careful labeling, organization, and validation practices",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="bg-bg/80 px-6 py-20 md:px-16 lg:px-32">
      <motion.div
        variants={sectionReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="mx-auto max-w-6xl"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-accent">Career</p>
        <h2 className="mt-3 font-display text-[28px] font-semibold leading-tight text-primary md:text-[40px]">
          Work Experience
        </h2>
        <div className="mt-4 h-[3px] w-10 rounded-full bg-accent" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative mt-10 space-y-8 pl-8"
        >
          <div className="absolute left-[5px] top-0 h-full w-[3px] rounded-full bg-border" />

          {experiences.map((experience) => (
            <motion.article key={experience.company} variants={itemVariants} className="relative">
              <span className="absolute -left-[32px] top-2 flex h-6 w-6 items-center justify-center rounded-full bg-bg">
                <span className="h-3 w-3 rounded-full bg-primary" />
              </span>

              <motion.div
                whileHover={{ y: -6, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="rounded-xl border border-border bg-warmWhite p-6 shadow-soft transition-shadow hover:shadow-card"
              >
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-accent">
                        <FiBriefcase size={18} />
                      </span>
                      <div>
                        <h3 className="text-xl font-semibold text-text">{experience.company}</h3>
                        <p className="text-base font-medium text-primary">{experience.role}</p>
                      </div>
                    </div>
                    <p className="mt-4 text-sm font-medium uppercase tracking-[0.08em] text-accent">
                      {experience.domain}
                    </p>
                  </div>

                  <span className="w-fit rounded bg-surface px-3 py-1 text-xs font-medium text-accent">
                    {experience.duration}
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {experience.responsibilities.map((responsibility) => (
                    <li key={responsibility} className="flex gap-3 text-sm leading-relaxed text-text">
                      <span className="mt-[9px] h-2 w-2 flex-none rounded-full bg-accent" />
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Experience;


