"use client";

import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { cn } from "@/lib/utils";

const projects = [
  {
    title: "Axio — Agentic AutoML SaaS Platform",
    featured: true,
    description: "Reduced manual ML effort by ~70% with end-to-end AutoML pipeline automation. Features a dynamic model-selection engine that improved baseline performance by 20–30%, backed by an async FastAPI backend with live metrics visualization at sub-second latency.",
    tech: ["FastAPI", "LangGraph", "Scikit-learn", "XGBoost", "React", "TypeScript", "Python"],
    github: "#",
    live: "#",
    placeholder: "gradient-1",
  },
  {
    title: "Syllabus.Flow — Curriculum Intelligence Agent",
    featured: true,
    description: "Compressed curriculum prep from 3+ hours to under 2 minutes. Uses ChromaDB-backed semantic retrieval with sub-second topic lookup and a modular LangChain pipeline handling PDF, DOCX, and plain-text inputs.",
    tech: ["FastAPI", "LangChain", "Gemini", "ChromaDB", "React", "TypeScript", "Python"],
    github: "#",
    live: "#",
    placeholder: "gradient-2",
  },
  {
    title: "Apex — Autonomous Coding Agent",
    featured: false,
    description: "Fully autonomous coding agent that parses tasks, generates code, and self-corrects. Caught ~80% of syntax/logic errors before surfacing output to users with <3s code generation latency.",
    tech: ["Python", "FastAPI", "LangGraph", "LangChain", "LLM Tool-Calling", "HTML", "JS"],
    github: "#",
    live: "#",
  },
  {
    title: "MarketSpark — GenAI Market Intelligence Platform",
    featured: false,
    description: "Autonomous agent aggregating data from websites, YouTube, and LinkedIn using a multi-source pipeline (web scraping + video analysis + LLM summarization).",
    tech: ["FastAPI", "LangGraph", "NVIDIA LLMs", "Firecrawl", "Python"],
    github: "#",
    live: "#",
  },
];

const headingVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6 },
  },
};

export function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.h2
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-3xl font-bold tracking-tight mb-12"
        >
          Selected <span className="text-accent">Projects</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className={cn(
                "group relative rounded-xl border border-white/10 bg-card overflow-hidden flex flex-col h-full",
                project.featured ? "md:col-span-2 lg:col-span-2" : "col-span-1"
              )}
            >
              {project.featured && (
                <div className={cn(
                  "h-48 md:h-64 w-full bg-gradient-to-br",
                  project.placeholder === "gradient-1" ? "from-foreground/5 to-foreground/20" : "from-foreground/20 to-foreground/5"
                )}>
                  <div className="w-full h-full flex items-center justify-center opacity-30">
                    <span className="font-mono text-sm tracking-widest uppercase">Project Preview</span>
                  </div>
                </div>
              )}

              <div className="p-6 md:p-8 flex flex-col flex-grow">
                {!project.featured && (
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-accent font-mono text-xs font-semibold">Project 0{idx + 1}</div>
                    <div className="flex space-x-3">
                      <a href={project.github} className="text-muted-foreground hover:text-accent transition-colors"><FaGithub className="w-5 h-5" /></a>
                    </div>
                  </div>
                )}

                <h3 className={cn("font-bold text-foreground mb-3 group-hover:text-accent transition-colors", project.featured ? "text-2xl" : "text-xl")}>
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                  {project.tech.map((t, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-md bg-white/5 text-xs font-mono text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>

                {project.featured && (
                  <div className="flex space-x-4 pt-4 border-t border-white/5">
                    <a href={project.github} className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-accent transition-colors">
                      <FaGithub className="w-4 h-4" />
                      <span>Source</span>
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
