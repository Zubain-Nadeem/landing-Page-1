import React from "react";
import { motion } from "framer-motion";

const CTA = () => (
  <section className="py-24 text-center bg-linear-to-r from-indigo-700/20 to-pink-700/20 border-t border-white/10">
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-4xl font-semibold mb-6"
    >
      Ready to See the Future of Analytics?
    </motion.h2>
    <motion.button
      whileHover={{ scale: 1.1 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="bg-indigo-600 px-10 py-3 rounded-full hover:bg-indigo-700 transition"
    >
      Request a Demo
    </motion.button>
  </section>
);

export default CTA;
