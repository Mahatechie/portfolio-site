import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const CustomerSegmentation = () => {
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

      <h1 className="text-4xl font-bold text-blue-700 mb-4">
        📊 Customer Segmentation using K-Means
      </h1>

      <p className="text-gray-700 mb-4">
        This project clusters retail customers based on their purchasing behavior to help businesses understand and target different customer groups more effectively.
      </p>

      <ul className="list-disc list-inside text-gray-700 mb-4">
        <li>Algorithm: K-Means Clustering</li>
        <li>Dataset: Mall Customers Dataset</li>
        <li>Features: Age, Annual Income, Spending Score</li>
        <li>Visualization: 2D/3D cluster plots using matplotlib and seaborn</li>
      </ul>

      <a
        href="https://github.com/your-username/customer-segmentation"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-4 px-5 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
      >
        🔗 View Code on GitHub
      </a>
    </motion.div>
  );
};

export default CustomerSegmentation;
