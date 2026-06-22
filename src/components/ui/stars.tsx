"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface ShootingStar {
  id: number;
  left: number;
  top: number;
  angle: number;
  scale: number;
  speed: number;
  delay: number;
  length: number;
  distanceX: number;
  distanceY: number;
}

const createStar = (): ShootingStar => {
  const angle = 15 + Math.random() * 15; // 15 to 30 degrees
  const speed = 1.5 + Math.random() * 2.5;
  const distance = 2500; // massive travel distance to sweep the whole page
  return {
    id: Math.random(),
    left: -20 + Math.random() * 140, // spread wider, starting off-screen
    top: -20 + Math.random() * 120, // start higher
    angle: angle,
    scale: 0.5 + Math.random() * 1.5,
    speed: speed,
    delay: Math.random() * 10,
    length: 100 + Math.random() * 250,
    distanceX: distance * Math.cos((angle * Math.PI) / 180),
    distanceY: distance * Math.sin((angle * Math.PI) / 180),
  };
};

export const ShootingStars = () => {
  const [stars, setStars] = useState<ShootingStar[]>([]);

  useEffect(() => {
    setStars(Array.from({ length: 15 }, createStar)); // Less shooting stars
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none w-full h-full z-0 hidden dark:block">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          initial={{
            opacity: 0,
            x: 0,
            y: 0,
            scale: star.scale,
            rotate: star.angle,
          }}
          animate={{
            opacity: [0, 1, 0],
            x: star.distanceX,
            y: star.distanceY,
            rotate: star.angle,
          }}
          transition={{
            duration: star.speed * 4, // Slower travel over the longer distance
            repeat: Infinity,
            delay: star.delay,
            ease: "linear",
          }}
          className="absolute h-[2px] bg-gradient-to-r from-transparent to-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)] flex items-center justify-end"
          style={{ 
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.length}px`,
            transformOrigin: "left"
          }}
        >
          {/* Glowing head of the shooting star */}
          <div className="w-[3px] h-[3px] bg-white rounded-full shadow-[0_0_12px_4px_rgba(255,255,255,0.8)]" />
        </motion.div>
      ))}
    </div>
  );
};

export const StarsBackground = () => {
  const [stars, setStars] = useState<{ id: number, x: number, y: number, r: number, delay: number, duration: number }[]>([]);
  
  useEffect(() => {
    setStars(Array.from({ length: 70 }, () => ({ // Less background stars, more spread out
      id: Math.random(),
      x: Math.random() * 100,
      y: Math.random() * 100,
      r: 0.5 + Math.random() * 1.5,
      delay: Math.random() * 3,
      duration: 2 + Math.random() * 4,
    })));
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 hidden dark:block">
      <svg className="w-full h-full">
        <title>Stars Background</title>
        {stars.map((star) => (
          <motion.circle
            key={star.id}
            cx={`${star.x}%`}
            cy={`${star.y}%`}
            r={star.r}
            fill="currentColor"
            className="text-blue-900 dark:text-blue-100 opacity-20"
            initial={{ opacity: 0.1 }}
            animate={{ opacity: [0.1, 0.8, 0.1] }}
            transition={{
              duration: star.duration,
              repeat: Infinity,
              delay: star.delay,
            }}
          />
        ))}
      </svg>
    </div>
  );
};

export function StarsContainer({ children }: { children: React.ReactNode }) {
    return (
        <div className="relative w-full min-h-screen bg-slate-50 dark:bg-[#0a0a0a] overflow-hidden">
            <StarsBackground />
            <ShootingStars />
            <div className="relative z-10 w-full h-full">
                {children}
            </div>
        </div>
    )
}
