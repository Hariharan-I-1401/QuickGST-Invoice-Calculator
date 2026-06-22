"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

// --- LIGHT THEME: Wind Effect ---
interface WindData {
  id: number;
  left: number;
  top: number;
  angle: number;
  speed: number;
  length: number;
  distanceX: number;
  distanceY: number;
  delay: number;
}

const generateWind = (): WindData => {
  const angle = 15 + Math.random() * 15;
  const speed = 2.5 + Math.random() * 3.5;
  const distance = 3000;
  return {
    id: Math.random(),
    left: -20 + Math.random() * 140,
    top: -20 + Math.random() * 120,
    angle,
    speed,
    length: 300 + Math.random() * 500, // Very long streaks for wind
    distanceX: distance * Math.cos((angle * Math.PI) / 180),
    distanceY: distance * Math.sin((angle * Math.PI) / 180),
    delay: Math.random() * 5,
  };
};

export const WindBackground = () => {
  const [winds] = useState<WindData[]>(() => Array.from({ length: 45 }, generateWind));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 block dark:hidden">
      {winds.map((wind) => (
        <motion.div
          key={wind.id}
          className="absolute h-[2px] bg-gradient-to-r from-transparent to-slate-400 flex items-center justify-end"
          initial={{
            opacity: 0,
            x: 0,
            y: 0,
            rotate: wind.angle,
          }}
          animate={{
            opacity: [0, 1, 0],
            x: wind.distanceX,
            y: wind.distanceY,
            rotate: wind.angle,
          }}
          transition={{
            duration: wind.speed * 2.5,
            repeat: Infinity,
            delay: wind.delay,
            ease: "easeInOut",
          }}
          style={{
            left: `${wind.left}%`,
            top: `${wind.top}%`,
            width: `${wind.length}px`,
            transformOrigin: "left",
          }}
        />
      ))}
    </div>
  );
};

// --- DARK THEME: Realistic Stars that become Comets ---
interface StarData {
  id: number;
  left: number;
  top: number;
  angle: number;
  distance: number;
  idleTime: number; 
  shootTime: number; 
  delayTime: number;
  restingOpacity: number;
}

const generateStar = (): StarData => {
  const idle = 5 + Math.random() * 15;
  const shoot = 2 + Math.random() * 2;
  return {
    id: Math.random(),
    left: -20 + Math.random() * 140, // Spread far beyond the screen
    top: -20 + Math.random() * 140, // Spread far beyond the screen
    angle: 15 + Math.random() * 20,
    distance: 3000 + Math.random() * 1000, // Massive travel distance
    idleTime: idle, 
    shootTime: shoot,
    delayTime: Math.random() * (idle + shoot),
    restingOpacity: 0.1 + Math.random() * 0.7,
  };
};

export const RealisticStarfield = () => {
  const [stars] = useState<StarData[]>(() => Array.from({ length: 80 }, generateStar));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 hidden dark:block">
      {stars.map((star) => {
        const totalDuration = star.idleTime + star.shootTime;
        const idleRatio = star.idleTime / totalDuration;
        const distXPx = star.distance * Math.cos((star.angle * Math.PI) / 180);
        const distYPx = star.distance * Math.sin((star.angle * Math.PI) / 180);

        return (
          <motion.div
            key={star.id}
            className="absolute flex items-center justify-end"
            initial={{
              x: 0,
              y: 0,
              width: "2px",
              height: "2px",
              opacity: star.restingOpacity, // Use the stored random opacity
              rotate: star.angle,
            }}
            animate={{
              x: [0, 0, distXPx],
              y: [0, 0, distYPx],
              width: ["2px", "2px", "800px"], // MASSIVE 800px trail
              opacity: [0.8, 1, 0], 
            }}
            transition={{
              duration: totalDuration,
              repeat: Infinity,
              ease: [0.32, 0, 0.67, 0], // Starts slow, accelerates super fast
              times: [0, idleRatio, 1],
              delay: star.delayTime, // Synced delay
            }}
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              transformOrigin: "left",
            }}
          >
            {/* The resting star dot - completely static, no glow */}
            <div className="w-[2px] h-[2px] bg-slate-300 rounded-full absolute right-0" />

            {/* The shooting star elements - they fade in ONLY during the shooting phase */}
            <motion.div
              className="absolute left-0 top-0 w-full h-full flex items-center justify-end"
              animate={{ opacity: [0, 0, 1] }}
              transition={{
                duration: totalDuration,
                repeat: Infinity,
                ease: "linear",
                times: [0, idleRatio, idleRatio + 0.05], // Glow turns on instantly when shooting begins
                delay: star.delayTime, // MUST match parent exactly
              }}
            >
              {/* Massive Glowing Tail */}
              <div className="w-full h-full bg-gradient-to-r from-transparent via-blue-500 to-blue-300 absolute left-0 top-0 drop-shadow-[0_0_15px_rgba(59,130,246,1)]" />
              
              {/* Super Glowing Head */}
              <div className="w-[4px] h-[4px] bg-white rounded-full absolute right-0 shadow-[0_0_20px_8px_rgba(255,255,255,1)]" />
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
};
