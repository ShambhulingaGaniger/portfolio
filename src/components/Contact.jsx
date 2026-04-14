import { motion } from "framer-motion";
import { useState } from "react";
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiPhone, FiSend } from "react-icons/fi";

const sectionReveal = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const contactItems = [
  {
    label: "Email",
    value: "shambhulingaganager@gmail.com",
    href: "mailto:shambhulingaganager@gmail.com",
    icon: FiMail,
  },
  {
    label: "Phone",
    value: "+91 7795221426",
    href: "tel:+917795221426",
    icon: FiPhone,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/shambhuling-n-g",
    href: "https://www.linkedin.com/in/shambhuling-n-g",
    icon: FiLinkedin,
  },
  {
    label: "GitHub",
    value: "github.com/ShambhulingaGaniger",
    href: "https://github.com/ShambhulingaGaniger",
    icon: FiGithub,
  },
  {
    label: "Location",
    value: "Bagalkot, Karnataka, India",
    icon: FiMapPin,
  },
];

const fieldClasses =
  "mt-2 w-full rounded-lg border border-border bg-bg/55 px-4 py-3 text-[15px] text-text outline-none transition placeholder:text-muted/70 focus:border-accent focus:ring-4 focus:ring-accent/15";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-bg/80 px-6 py-20 md:px-16 lg:px-32">
      <motion.div
        variants={sectionReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="mx-auto max-w-6xl"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-accent">
          Get In Touch
        </p>
        <h2 className="mt-3 font-display text-[28px] font-semibold leading-tight text-primary md:text-[40px]">
          Contact Me
        </h2>
        <div className="mt-4 h-[3px] w-10 rounded-full bg-accent" />

        <div className="mt-10 grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="max-w-xl text-base leading-[1.8] text-text">
              I&apos;m open to internship opportunities, full-time roles, and exciting
              collaborations. Feel free to reach out!
            </p>

            <div className="mt-8 rounded-2xl border border-border bg-warmWhite p-6 shadow-soft">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const content = (
                  <>
                    <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-surface text-accent">
                      <Icon size={18} />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                        {item.label}
                      </span>
                      <span className="mt-1 block break-words text-[15px] font-medium text-text">
                        {item.value}
                      </span>
                    </span>
                  </>
                );

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    className="flex gap-3 border-b border-dashed border-border py-3 transition-colors last:border-b-0 hover:text-primary"
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    key={item.label}
                    className="flex gap-3 border-b border-dashed border-border py-3 last:border-b-0"
                  >
                    {content}
                  </div>
                );
              })}
            </div>
          </div>

          <motion.form
            onSubmit={handleSubmit}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 250, damping: 22 }}
            className="rounded-2xl border border-border bg-warmWhite p-6 shadow-soft md:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-primary">
                Your Name
                <input className={fieldClasses} type="text" placeholder="Shambhulinga..." />
              </label>
              <label className="block text-sm font-semibold text-primary">
                Your Email
                <input className={fieldClasses} type="email" placeholder="you@example.com" />
              </label>
            </div>
            <label className="mt-5 block text-sm font-semibold text-primary">
              Subject
              <input className={fieldClasses} type="text" placeholder="Opportunity or collaboration" />
            </label>
            <label className="mt-5 block text-sm font-semibold text-primary">
              Message
              <textarea
                className={fieldClasses}
                rows="5"
                placeholder="I'd like to discuss..."
              />
            </label>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3 text-[15px] font-semibold text-coffeeDark shadow-glow transition-colors hover:bg-accent"
            >
              <FiSend size={16} />
              Send Message
            </motion.button>

            {submitted && (
              <p className="mt-4 rounded-lg border border-border bg-surface px-4 py-3 text-sm text-primary">
                This form is UI-only for now. Please use the email link for a real message.
              </p>
            )}
          </motion.form>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;

