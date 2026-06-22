import React from "react";
import { motion } from "framer-motion";

export const DarkCSSAuroraBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 hidden dark:block bg-[#05050a]">
      {/* Subtle CSS Starfield Pattern */}
      <div 
        className="absolute inset-0 opacity-30" 
        style={{
          backgroundImage: `radial-gradient(circle at center, #ffffff 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
      
      {/* Aurora Blob 1: Deep Indigo */}
      <motion.div
        animate={{
          x: [0, 150, -100, 0],
          y: [0, -150, 100, 0],
          scale: [1, 1.2, 0.9, 1],
          rotate: [0, 90, 180, 360],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-indigo-600/20 rounded-[40%_60%_70%_30%] blur-[120px] mix-blend-screen"
      />

      {/* Aurora Blob 2: Vibrant Blue */}
      <motion.div
        animate={{
          x: [0, -100, 150, 0],
          y: [0, 150, -50, 0],
          scale: [1, 0.8, 1.3, 1],
          rotate: [360, 180, 90, 0],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-blue-600/20 rounded-[60%_40%_30%_70%] blur-[100px] mix-blend-screen"
      />

      {/* Aurora Blob 3: Soft Purple/Teal */}
      <motion.div
        animate={{
          x: [0, 100, -100, 0],
          y: [0, -100, 100, 0],
          scale: [0.9, 1.1, 1, 0.9],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[30%] left-[30%] w-[40vw] h-[40vw] bg-violet-600/20 rounded-full blur-[100px] mix-blend-screen"
      />
    </div>
  );
};
