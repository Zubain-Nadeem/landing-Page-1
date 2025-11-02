import React from "react";
import { motion } from "framer-motion";

const stats = [
  { value: "98%", label: "Prediction Accuracy" },
  { value: "10x", label: "Faster Insights" },
  { value: "500+", label: "Enterprise Clients" },
  { value: "24/7", label: "Data Monitoring" },
];

const Stats = () => (
  <section className="py-20 bg-white/5 border-y border-white/10">
    <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 text-center gap-8 px-6">
      {stats.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.2 }}
        >
          <h3 className="text-3xl md:text-4xl font-bold text-indigo-400">{s.value}</h3>
          <p className="text-gray-400 text-sm mt-2">{s.label}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Stats;
