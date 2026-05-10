"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "AI/ML & Agents",
    skills: ["LangChain", "LangGraph", "RAG Pipelines", "Agentic Workflows", "MCP Servers", "Prompt Engineering", "NLP", "Scikit-learn", "XGBoost", "Machine Learning", "Deep Learning"],
  },
  {
    title: "LLMs & Embeddings",
    skills: ["Google Gemini", "NVIDIA LLMs", "OpenAI APIs", "FAISS", "ChromaDB"],
  },
  {
    title: "Backend & Data",
    skills: ["FastAPI", "PostgreSQL", "Pydantic", "REST APIs", "Python", "Pandas", "NumPy"],
  },
  {
    title: "Dev Tools",
    skills: ["Git", "GitHub", "Cursor", "Claude", "Lovable", "Replit", "Antigravity"],
  },
  {
    title: "Frontend",
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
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

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-card/10">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.h2
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-3xl font-bold tracking-tight mb-12"
        >
          Technical <span className="text-accent">Arsenal</span>
        </motion.h2>

        <div className="space-y-10">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: idx * 0.12, duration: 0.5 }}
            >
              <h3 className="text-lg font-semibold text-foreground mb-4 border-b border-white/5 pb-2">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.03, duration: 0.3 }}
                    whileHover={{ scale: 1.08, transition: { duration: 0.2 } }}
                    className="px-4 py-2 rounded-lg bg-card border border-white/5 text-sm font-medium text-muted-foreground hover:text-accent hover:border-accent/50 transition-colors cursor-default"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
