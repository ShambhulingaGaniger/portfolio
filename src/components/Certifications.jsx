import { motion } from "framer-motion";
import { BsAwardFill } from "react-icons/bs";
import { FiArrowUpRight, FiPlus } from "react-icons/fi";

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
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const certifications = [
  {
    title: "Salesforce Developer Virtual Internship",
    issuer: "Salesforce / Trailhead",
    credentialUrl: "/documents/internship.pdf",
  },
  {
    title: "Copado AI Salesforce DevOps",
    issuer: "Copado",
  },
  {
    title: "Java Programming Masterclass",
    issuer: "Udemy",
    credentialUrl: "/documents/udemy-certificate.pdf",
  },
];

const resourceLinks = [
  { label: "Java Record", href: "/documents/java-programming.pdf" },
  { label: "MySQL Record", href: "/documents/mysql.pdf" },
  { label: "Agile Record", href: "/documents/agile.pdf" },
  { label: "UI/UX Record", href: "/documents/uiux.jpg" },
];

const Certifications = () => {
  return (
    <section id="certifications" className="bg-bg/80 px-6 py-20 md:px-16 lg:px-32">
      <motion.div
        variants={sectionReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="mx-auto max-w-6xl"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-accent">
          Credentials
        </p>
        <h2 className="mt-3 font-display text-[28px] font-semibold leading-tight text-primary md:text-[40px]">
          Certifications
        </h2>
        <div className="mt-4 h-[3px] w-10 rounded-full bg-accent" />

        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {certifications.map((certification) => (
            <motion.article
              key={certification.title}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="rounded-xl border border-border bg-warmWhite p-6 shadow-soft"
            >
              <BsAwardFill className="text-accent" size={32} />
              <h3 className="mt-5 text-[17px] font-semibold leading-snug text-text">
                {certification.title}
              </h3>
              <p className="mt-2 text-[13px] text-muted">{certification.issuer}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-surface px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
                  Certified
                </span>
                {certification.credentialUrl && (
                  <a
                    href={certification.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-accent underline-offset-4 hover:text-primary hover:underline"
                  >
                    View
                    <FiArrowUpRight size={13} />
                  </a>
                )}
              </div>
            </motion.article>
          ))}

          <motion.article
            variants={cardVariants}
            whileHover={{ y: -6, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="flex min-h-[210px] flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface/45 p-6 text-center text-muted"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-dashed border-accent/60 text-accent">
              <FiPlus size={24} />
            </span>
            <h3 className="mt-5 text-[17px] font-semibold text-text">Add New Certification</h3>
            <p className="mt-2 text-[13px] text-muted">Designed to scale as new credentials arrive.</p>
          </motion.article>
        </motion.div>

        <div className="mt-8 rounded-2xl border border-dashed border-border bg-surface/45 p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-accent">
            Repo Resources
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {resourceLinks.map((resource) => (
              <a
                key={resource.href}
                href={resource.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-warmWhite px-4 py-2 text-sm font-medium text-primary transition-colors hover:border-accent hover:text-accent"
              >
                {resource.label}
                <FiArrowUpRight size={14} />
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Certifications;


