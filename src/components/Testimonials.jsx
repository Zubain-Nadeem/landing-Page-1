import React from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Ava Carter",
    role: "Data Lead, NovaTech",
    text: "NeuralFlow completely transformed how we forecast demand. It’s like seeing the future before it happens."
  },
  {
    name: "Ryan Lee",
    role: "CEO, BrightEdge",
    text: "The predictive models are scarily accurate. NeuralFlow is now our secret advantage."
  },
  {
    name: "Sofia Gomez",
    role: "Analytics Director, FinEdge",
    text: "Fast, beautiful, and incredibly smart. Our reports are now automated and twice as reliable."
  },
];

const Testimonials = () => (
  <section className="py-24 px-6 md:px-12 text-center">
    <h2 className="text-4xl font-semibold mb-12">What Our Clients Say</h2>
    <div className="grid md:grid-cols-3 gap-8">
      {testimonials.map((t, i) => (
        <motion.div
          key={i}
          whileHover={{ scale: 1.05 }}
          className="p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-lg"
        >
          <p className="text-gray-300 mb-4 text-sm italic">"{t.text}"</p>
          <h4 className="text-indigo-400 font-semibold">{t.name}</h4>
          <p className="text-gray-500 text-xs">{t.role}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Testimonials;
