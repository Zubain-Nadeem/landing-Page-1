import React from "react";
import { motion } from "framer-motion";
import HeroImage from "../assets/images/hero.png"

const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center relative px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
          Analytics that <span className="text-indigo-500">Predict the Future</span>
        </h1>
        <p className="text-gray-400 max-w-xl mx-auto mb-8">
          NeuralFlow uses advanced AI to forecast trends, detect patterns, and help you make data-driven decisions before your competitors do.
        </p>
        <button className="bg-indigo-600 px-8 py-3 rounded-full hover:bg-indigo-700 transition">
          Get Early Access
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="mt-16 w-[90%] md:w-[70%] rounded-3xl bg-linear-to-r from-indigo-500/10 to-pink-500/10 p-6 backdrop-blur-lg border border-white/10 shadow-2xl"
      >
   <img
  src={HeroImage}
  alt="Dashboard Preview"
  className="rounded-2xl"
/>

      </motion.div>
    </section>
  );
};

export default Hero;
