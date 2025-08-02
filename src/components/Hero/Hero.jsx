import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="w-full bg-white border-b-4 border-black py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-black uppercase leading-tight">
            Simple Blog, Brutal Style
          </h1>
          <p className="mt-6 text-lg text-gray-800 max-w-2xl mx-auto font-mono">
            Built with React, Tailwind CSS and Framer Motion
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
