import React from "react";
import { motion } from "framer-motion";

const Showcase = () => {
  return (
    <section className="py-24 px-6 md:px-12 text-center relative">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-semibold mb-12"
      >
        Experience the Power of NeuralFlow
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="rounded-3xl bg-linear-to-r from-indigo-500/10 to-pink-500/10 p-6 backdrop-blur-lg border border-white/10 shadow-2xl max-w-5xl mx-auto"
      >
        <img
  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
  alt="Analytics Dashboard"
  className="rounded-2xl w-full"
/>

      </motion.div>
    </section>
  );
};

export default Showcase;
