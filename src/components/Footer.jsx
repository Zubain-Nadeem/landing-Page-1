import React from "react";

const Footer = () => (
  <footer className="py-10 text-center text-gray-500 text-sm border-t border-white/10">
    <p>&copy; {new Date().getFullYear()} NeuralFlow. All rights reserved.</p>
    <div className="flex justify-center gap-6 mt-4">
      <a href="#" className="hover:text-indigo-400">Privacy Policy</a>
      <a href="#" className="hover:text-indigo-400">Terms</a>
      <a href="#" className="hover:text-indigo-400">Support</a>
    </div>
  </footer>
);

export default Footer;
