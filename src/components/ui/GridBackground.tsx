"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function GridBackground() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  if (!mounted) return null;

  const isDark = resolvedTheme === "dark";
  const dotColor = isDark ? "rgba(255, 255, 255, 0.15)" : "rgba(0, 0, 0, 0.15)";
  const spotlightColor = isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(0, 0, 0, 0.03)";

  return (
    <div className="absolute inset-0 -z-20 h-full w-full bg-background overflow-hidden">
      {/* Base Dot Grid */}
      <div 
        className="absolute inset-0 h-full w-full"
        style={{
          backgroundImage: `radial-gradient(${dotColor} 1px, transparent 1px)`,
          backgroundSize: "24px 24px"
        }}
      />
      
      {/* Mouse Spotlight */}
      <div
        className="absolute inset-0 h-full w-full pointer-events-none transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, ${spotlightColor}, transparent 40%)`,
        }}
      />

      {/* Radial fade to center to blend with the edges */}
      <div className="absolute inset-0 bg-background pointer-events-none [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
    </div>
  );
}
