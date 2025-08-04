import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const CanteenAnalytics = () => {
  return (
    <motion.div
      className="p-8 min-h-screen bg-white"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Link
        to="/projects"
        className="text-indigo-600 hover:underline mb-6 inline-block"
      >
        ← Back to Projects
      </Link>

      <h1 className="text-4xl font-bold text-indigo-800 mb-4">
        🥘 Canteen Waste & Food Analytics
      </h1>

      <p className="text-gray-700 mb-4">
        This project analyzes food usage and waste data from a college canteen. It provides insights into consumption patterns and helps optimize resource allocation using data visualization and reporting.
      </p>

      <ul className="list-disc list-inside text-gray-700 mb-4">
        <li>Dataset: College Canteen Food Usage & Waste</li>
        <li>Tools: Excel, Power BI, Python (Pandas, Matplotlib)</li>
        <li>Outputs: Summary Report, Interactive Dashboard</li>
        <li>Goal: Minimize waste and improve efficiency</li>
      </ul>

      <a
        href="https://github.com/your-username/canteen-analytics"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-4 px-5 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition"
      >
        🔗 View Code on GitHub
      </a>
    </motion.div>
  );
};

export default CanteenAnalytics;
