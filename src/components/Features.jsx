import React from "react";
import { motion } from "framer-motion";
import { Brain, LineChart, Shield, Zap } from "lucide-react";

const features = [
  { icon: <Brain size={32} />, title: "AI Forecasting", desc: "Get insights before they happen with predictive AI." },
  { icon: <LineChart size={32} />, title: "Real-time Analytics", desc: "Live data dashboards that update instantly." },
  { icon: <Shield size={32} />, title: "Secure & Private", desc: "Your data is encrypted and always under your control." },
  { icon: <Zap size={32} />, title: "Fast & Scalable", desc: "Designed to handle massive datasets effortlessly." },
];

const Features = () => (
  <section id="features" className="py-24 px-6 md:px-12 text-center">
    <h2 className="text-4xl font-semibold mb-12">Powerful Features</h2>
    <div className="grid md:grid-cols-4 gap-10">
      {features.map((f, i) => (
        <motion.div
          key={i}
          whileHover={{ scale: 1.05 }}
          className="p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-lg"
        >
          <div className="flex justify-center mb-4 text-indigo-400">{f.icon}</div>
          <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
          <p className="text-gray-400 text-sm">{f.desc}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Features;
