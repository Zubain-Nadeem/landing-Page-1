import React from "react";
import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="flex justify-between items-center px-10 py-6 backdrop-blur-lg bg-white/5 border-b border-white/10 sticky top-0 z-50"
    >
      <h1 className="text-2xl font-bold text-indigo-400">NeuralFlow</h1>
      <div className="hidden md:flex gap-8 text-gray-300">
        <a href="#features" className="hover:text-indigo-400">Features</a>
        <a href="#pricing" className="hover:text-indigo-400">Pricing</a>
        <a href="#contact" className="hover:text-indigo-400">Contact</a>
      </div>
      <button className="bg-indigo-600 px-5 py-2 rounded-xl hover:bg-indigo-700 transition">
        Get Started
      </button>
    </motion.nav>
  );
};

export default Navbar;
