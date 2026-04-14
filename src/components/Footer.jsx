import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

const socials = [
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
  {
    label: "Email",
    href: "mailto:shambhulingaganager@gmail.com",
    icon: FiMail,
  },
];

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-primary/20 bg-bg px-6 py-8 text-center text-text">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10" aria-hidden="true" />
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-2">
          <a href="#home" className="relative font-display text-[28px] font-bold leading-none text-primary">
            SG
          </a>
          <p className="relative text-sm text-muted">Built with React &amp; Tailwind</p>
        </div>

        <div className="relative mt-6 flex justify-center gap-4">
          {socials.map((social) => {
            const Icon = social.icon;
            return (
              <motion.a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={social.label}
                whileHover={{ y: -3, scale: 1.12 }}
                whileTap={{ scale: 0.95 }}
                className="text-accent transition-colors hover:text-primary"
              >
                <Icon size={20} />
              </motion.a>
            );
          })}
        </div>

        <p className="relative mt-6 text-[13px] text-muted">
          &copy; 2025 Shambhulinga Ganiger. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
