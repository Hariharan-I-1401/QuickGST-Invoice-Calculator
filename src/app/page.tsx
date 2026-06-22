"use client";

import { Hero } from "@/components/ui/animated-hero";
import InvoiceCalculator from "@/components/InvoiceCalculator";

import { ClientOnly } from "@/components/ClientOnly";
import DigitalLoomBackground from "@/components/ui/digital-loom-background";
import { RealisticStarfield } from "@/components/ui/custom-backgrounds";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      className="flex min-h-screen flex-col w-full bg-slate-50 dark:bg-[#0a0a0a] relative overflow-hidden transition-colors duration-700 ease-in-out"
    >
      
      <ClientOnly>
        {/* Light Mode: Digital Loom Background (Wind Styling) */}
        <div className="no-print absolute inset-0 z-0">
          <DigitalLoomBackground 
            backgroundColor="#ffffff" 
            fadeColor="rgba(255, 255, 255, 0.15)" 
            threadColor="rgba(148, 163, 184, 0.3)" 
            threadCount={15} 
          />
        </div>

        {/* Dark Mode: Realistic Stars that shoot into comets */}
        <div className="no-print absolute inset-0 z-0 hidden dark:block">
          <RealisticStarfield />
        </div>

        <div className="w-full flex flex-col items-center justify-start min-h-screen relative z-10 pointer-events-none">
          <div className="w-full pointer-events-auto flex flex-col items-center">
            {/* Top Hero Section */}
            <section className="w-full relative z-10 no-print">
              <Hero />
            </section>

            {/* Calculator Section */}
            <section className="w-full flex-1 flex flex-col items-center justify-start py-10 pb-24 px-4 z-10">
            
            <div className="text-center mb-16 no-print">
              <h2 className="text-4xl font-semibold text-slate-900 dark:text-white">
                Generate professional invoices with <br />
                <span className="text-5xl md:text-[5rem] font-bold mt-2 leading-none text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
                  Unmatched Precision
                </span>
              </h2>
            </div>

            <div className="w-full max-w-5xl mx-auto drop-shadow-2xl">
              <InvoiceCalculator />
            </div>

          </section>
          </div>
        </div>
      </ClientOnly>

    </motion.main>
  );
}
