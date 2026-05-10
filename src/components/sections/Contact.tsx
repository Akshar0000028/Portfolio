"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6 },
  },
};

export function Contact() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-[400px] bg-accent/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-8"
        >
          <motion.div
            variants={itemVariants}
            className="inline-block px-4 py-1.5 rounded-full border border-accent/30 bg-accent/10 text-accent text-sm font-medium font-mono mb-4"
          >
            04. What&apos;s Next?
          </motion.div>
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-6xl font-bold tracking-tight text-foreground"
          >
            Get In Touch
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto"
          >
            I&apos;m currently looking for new opportunities. Whether you have a question, a project idea, or just want to talk about AI agents and production systems, my inbox is always open.
          </motion.p>

          <motion.div variants={itemVariants} className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:aksharsavaliya597@gmail.com"
              className="px-8 py-4 rounded-md bg-accent text-accent-foreground font-semibold hover:bg-accent/90 transition-all flex items-center space-x-2 w-full sm:w-auto justify-center"
            >
              <Mail className="w-5 h-5" />
              <span>Say Hello</span>
            </a>
          </motion.div>

          <div className="flex items-center justify-center space-x-6 pt-12">
            <motion.a
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.4 }}
              whileHover={{ scale: 1.15, transition: { duration: 0.2 } }}
              href="https://github.com/Akshar0000028"
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-full bg-card border border-white/5 text-muted-foreground hover:text-accent hover:border-accent/30 transition-all"
            >
              <FaGithub className="w-6 h-6" />
              <span className="sr-only">GitHub</span>
            </motion.a>
            <motion.a
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.4 }}
              whileHover={{ scale: 1.15, transition: { duration: 0.2 } }}
              href="https://www.linkedin.com/in/akshar-savaliya-29a122258/"
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-full bg-card border border-white/5 text-muted-foreground hover:text-accent hover:border-accent/30 transition-all"
            >
              <FaLinkedin className="w-6 h-6" />
              <span className="sr-only">LinkedIn</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
