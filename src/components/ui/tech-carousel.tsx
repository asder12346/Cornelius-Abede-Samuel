import React from 'react';
import { motion } from 'framer-motion';

const technologies = [
  { name: "React", color: "text-[#61DAFB]", bg: "bg-[#61DAFB]/10", border: "border-[#61DAFB]/20" },
  { name: "Next.js", color: "text-foreground", bg: "bg-foreground/5", border: "border-foreground/10" },
  { name: "TypeScript", color: "text-[#3178C6]", bg: "bg-[#3178C6]/10", border: "border-[#3178C6]/20" },
  { name: "Tailwind", color: "text-[#06B6D4]", bg: "bg-[#06B6D4]/10", border: "border-[#06B6D4]/20" },
  { name: "Node.js", color: "text-[#339933]", bg: "bg-[#339933]/10", border: "border-[#339933]/20" },
  { name: "Python", color: "text-[#3776AB]", bg: "bg-[#3776AB]/10", border: "border-[#3776AB]/20" },
  { name: "PostgreSQL", color: "text-[#4169E1]", bg: "bg-[#4169E1]/10", border: "border-[#4169E1]/20" },
  { name: "Supabase", color: "text-[#3ECF8E]", bg: "bg-[#3ECF8E]/10", border: "border-[#3ECF8E]/20" },
  { name: "Figma", color: "text-[#F24E1E]", bg: "bg-[#F24E1E]/10", border: "border-[#F24E1E]/20" },
  { name: "Docker", color: "text-[#2496ED]", bg: "bg-[#2496ED]/10", border: "border-[#2496ED]/20" },
  { name: "AWS", color: "text-[#FF9900]", bg: "bg-[#FF9900]/10", border: "border-[#FF9900]/20" },
];

export function TechCarousel() {
  // Duplicate the array to create a seamless loop
  const duplicatedTech = [...technologies, ...technologies];

  return (
    <div className="w-full overflow-hidden relative py-10">
      {/* Gradient masks for smooth fade out at edges */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>
      
      <motion.div
        className="flex w-max"
        animate={{
          x: ["0%", "-50%"],
        }}
        transition={{
          ease: "linear",
          duration: 30,
          repeat: Infinity,
        }}
      >
        {duplicatedTech.map((tech, index) => (
          <div 
            key={`${tech.name}-${index}`}
            className={`flex items-center justify-center px-8 py-4 rounded-full border ${tech.bg} ${tech.border} backdrop-blur-sm shrink-0 hover:scale-105 transition-transform cursor-default mr-6`}
          >
            <span className={`text-xl font-bold ${tech.color}`}>
              {tech.name}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
