import React from "react";
import { motion } from "framer-motion";

const plans = [
  {
    title: "Starter",
    price: "$19/mo",
    features: ["Basic analytics", "5 dashboards", "Email support"]
  },
  {
    title: "Pro",
    price: "$49/mo",
    features: ["Predictive AI", "Unlimited dashboards", "Priority support"]
  },
  {
    title: "Enterprise",
    price: "Custom",
    features: ["Dedicated AI model", "API access", "24/7 support"]
  },
];

const Pricing = () => (
  <section id="pricing" className="py-24 px-6 md:px-12 text-center">
    <h2 className="text-4xl font-semibold mb-12">Simple, Transparent Pricing</h2>
    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {plans.map((p, i) => (
        <motion.div
          key={i}
          whileHover={{ scale: 1.05 }}
          className={`p-8 rounded-2xl border backdrop-blur-md ${
            i === 1
              ? "bg-indigo-600 text-white border-indigo-400"
              : "bg-white/5 border-white/10"
          }`}
        >
          <h3 className="text-2xl font-semibold mb-2">{p.title}</h3>
          <p className="text-4xl font-bold mb-4">{p.price}</p>
          <ul className="space-y-2 mb-6 text-sm">
            {p.features.map((f, idx) => (
              <li key={idx}>{f}</li>
            ))}
          </ul>
          <button
            className={`px-6 py-2 rounded-full font-semibold ${
              i === 1
                ? "bg-white text-indigo-600 hover:bg-gray-200"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
          >
            Get Started
          </button>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Pricing;
