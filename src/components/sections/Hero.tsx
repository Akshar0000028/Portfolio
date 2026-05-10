"use client";

import { motion } from "framer-motion";
import { Terminal, MapPin, Clock, Activity } from "lucide-react";
import { useState, useEffect } from "react";
import { GridBackground } from "@/components/ui/GridBackground";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7 },
  },
};

export function Hero() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Kolkata",
          hour12: true,
          hour: "numeric",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-10 overflow-hidden isolate">
      <GridBackground />
      <div className="container relative z-10 mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          <div className="space-y-4">
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl font-bold tracking-tighter"
            >
              Akshar <br />
              <span className="text-accent">Savaliya</span>
            </motion.h1>
            <motion.h2
              variants={itemVariants}
              className="text-xl md:text-2xl font-medium text-muted-foreground"
            >
              AI/ML Engineer · Agentic Systems · RAG Pipelines
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-lg text-muted-foreground max-w-lg leading-relaxed"
            >
              Building production-grade LLM systems, agentic workflows, and GenAI products.
            </motion.p>
          </div>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4">
            <a
              href="#projects"
              className="px-6 py-3 rounded-md bg-foreground text-background font-medium hover:bg-foreground/90 transition-colors"
            >
              View Work
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-md border border-white/10 hover:bg-white/5 transition-colors font-medium"
            >
              Contact Me
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative lg:ml-auto w-full max-w-md"
        >
          <div className="rounded-xl border border-white/10 bg-card overflow-hidden shadow-2xl">
            <div className="bg-white/5 px-4 py-3 border-b border-white/10 flex items-center space-x-2">
              <Terminal className="w-4 h-4 text-muted-foreground" />
              <span className="text-xs font-mono text-muted-foreground">the-pulse.sys</span>
            </div>
            <div className="p-6 font-mono text-sm space-y-4">
              <div className="flex items-start space-x-3">
                <Activity className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <div className="text-muted-foreground">Status</div>
                  <div className="text-foreground">Building AI Agents</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <div className="text-muted-foreground">Location</div>
                  <div className="text-foreground">Gujarat, India</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <div className="text-muted-foreground">Local Time</div>
                  <div className="text-foreground">{time || "Loading..."}</div>
                </div>
              </div>
              <div className="pt-4 border-t border-white/10">
                <div className="text-foreground">
                  <span className="opacity-50">&gt;</span> System optimal. All pipelines running.
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
