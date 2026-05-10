"use client";

import { motion } from "framer-motion";

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const headingVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6 },
  },
};

const paragraphVariants = {
  hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7 },
  },
};

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2
            variants={headingVariants}
            className="text-3xl font-bold tracking-tight mb-8"
          >
            About <span className="text-accent">Me</span>
          </motion.h2>
          <div className="prose prose-invert max-w-none text-lg text-muted-foreground leading-relaxed">
            <motion.p variants={paragraphVariants} className="mb-6">
              I am an AI/ML Engineer specializing in production-grade LLM systems, agentic workflows, and RAG pipelines. 
              With hands-on internship experience, I&apos;ve successfully shipped 4 GenAI products to production.
            </motion.p>
            <motion.p variants={paragraphVariants}>
              My expertise lies in architecting autonomous multi-agent systems using LangGraph and MCP servers, 
              as well as building end-to-end AutoML platforms. I believe in bridging the gap between cutting-edge AI 
              research and robust, scalable software engineering.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
