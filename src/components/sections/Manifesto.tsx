"use client";

import { motion } from "framer-motion";

const manifestoLines = [
  "/Agents over chains — always.",
  "/Production-grade or it doesn't count.",
  "/Latency is a user experience problem.",
  "/RAG without evaluation is just guessing.",
  "/Automate the boring. Amplify the thinking.",
];

export function Manifesto() {
  return (
    <section className="py-24 bg-card/50 border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto space-y-6 font-mono">
          {manifestoLines.map((line, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.12, duration: 0.6 }}
              className="text-lg md:text-2xl text-muted-foreground hover:text-accent transition-colors cursor-default"
            >
              {line}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
