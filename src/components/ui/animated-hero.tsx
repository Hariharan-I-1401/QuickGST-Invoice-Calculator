"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

function Hero() {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => ["fast", "accurate", "simple", "beautiful", "smart"],
    []
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <div className="w-full">
      <div className="container mx-auto">
        <div className="flex gap-8 py-20 lg:py-40 items-center justify-center flex-col">
          <div className="flex gap-4 flex-col w-full items-center">
            <h1 className="text-5xl md:text-7xl w-full max-w-6xl tracking-tighter text-center font-regular flex flex-col xl:flex-row flex-wrap justify-center items-center gap-x-3 gap-y-2">
              <span className="text-slate-900 dark:text-white font-bold whitespace-nowrap">Invoicing made</span>
              <span className="relative flex overflow-hidden text-center h-[1.2em] items-center justify-center">
                <AnimatePresence mode="popLayout">
                  <motion.span
                    key={titles[titleNumber]}
                    className="font-bold text-blue-600 dark:text-blue-500 whitespace-nowrap"
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 50 }}
                    transition={{ type: "spring", stiffness: 50 }}
                  >
                    {titles[titleNumber]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>

            <p className="text-lg md:text-xl leading-relaxed tracking-tight text-slate-600 dark:text-slate-400 max-w-2xl text-center mt-4">
              Managing business taxes today is already tough. Avoid further
              complications by ditching outdated, tedious spreadsheet methods. Our
              goal is to streamline GST trade, making it easier and faster than
              ever.
            </p>
          </div>
          <div className="flex flex-row gap-4 mt-4">
            <Button size="lg" className="gap-4 rounded-xl px-8 shadow-lg hover:shadow-xl transition-all" onClick={() => {
              window.scrollBy({ top: 600, behavior: 'smooth' });
            }}>
              Calculate Now <Calculator className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export { Hero };
