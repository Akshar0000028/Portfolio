"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const experiences = [
  {
    id: "weblineindia",
    company: "Weblineindia",
    role: "Project Trainee — Full Stack",
    date: "Dec 2025 – Present",
    details: [
      "Engineered responsive production-ready React UI components, improving cross-browser compatibility.",
      "Eliminated 60%+ repetitive workflows by deploying N8N automation pipelines with REST APIs and webhooks.",
      "Drove end-to-end feature ownership from requirements to deployment.",
    ],
  },
  {
    id: "corp8ai",
    company: "Corp8.AI",
    role: "Generative AI Engineer Intern",
    date: "May 2024 – Sept 2024",
    details: [
      "Shipped 3 production agentic workflows using LangGraph with conditional branching.",
      "Reduced external API integration time by ~40% by architecting MCP server frameworks.",
    ],
  },
];

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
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

const contentVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export function Experience() {
  const [activeTab, setActiveTab] = useState(experiences[0].id);
  const activeExperience = experiences.find((exp) => exp.id === activeTab);

  return (
    <section id="experience" className="py-24 bg-card/20">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2
            variants={headingVariants}
            className="text-3xl font-bold tracking-tight mb-12"
          >
            Professional <span className="text-accent">Experience</span>
          </motion.h2>

          <motion.div variants={contentVariants} className="flex flex-col md:flex-row gap-8 md:gap-12">
            <div className="flex md:flex-col overflow-x-auto md:overflow-visible pb-4 md:pb-0 hide-scrollbar md:w-48 shrink-0 relative">
              {experiences.map((exp) => (
                <button
                  key={exp.id}
                  onClick={() => setActiveTab(exp.id)}
                  className={cn(
                    "px-4 py-3 text-left whitespace-nowrap text-sm font-medium transition-all relative md:border-l-2 md:border-b-0 border-b-2",
                    activeTab === exp.id
                      ? "text-accent border-accent bg-accent/5 md:bg-transparent"
                      : "text-muted-foreground border-white/10 hover:text-foreground hover:bg-white/5"
                  )}
                >
                  {exp.company}
                </button>
              ))}
            </div>

            <div className="flex-1 min-h-[300px]">
              <AnimatePresence mode="wait">
                {activeExperience && (
                  <motion.div
                    key={activeExperience.id}
                    initial={{ opacity: 0, y: 15, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -15, filter: "blur(6px)" }}
                    transition={{ duration: 0.35 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-2xl font-semibold text-foreground">
                        {activeExperience.role} <span className="text-accent">@ {activeExperience.company}</span>
                      </h3>
                      <p className="text-sm font-mono text-muted-foreground mt-2">
                        {activeExperience.date}
                      </p>
                    </div>

                    <ul className="space-y-4">
                      {activeExperience.details.map((detail, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: -15 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1, duration: 0.4 }}
                          className="flex items-start"
                        >
                          <span className="text-accent mr-3 mt-1.5">▹</span>
                          <span className="text-muted-foreground leading-relaxed">{detail}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
