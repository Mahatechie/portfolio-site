import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const FoodCalorie = () => {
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
        🍱 Food Calorie Estimation
      </h1>

      <p className="text-gray-700 mb-4">
        This project uses image classification and calorie estimation to identify food items and predict their calorie content using the Food-101 dataset. The pipeline includes feature extraction using HOG + SVM and future extensions to deep learning.
      </p>

      <ul className="list-disc list-inside text-gray-700 mb-4">
        <li>Food Recognition using classical ML (HOG + SVM)</li>
        <li>Calorie Estimation based on known values</li>
        <li>Dataset: Food-101</li>
        <li>Tools: Python, OpenCV, scikit-learn, Jupyter/Colab</li>
      </ul>

      <a
        href="https://github.com/your-username/food-calorie-estimation"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-4 px-5 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition"
      >
        🔗 View Code on GitHub
      </a>
    </motion.div>
  );
};

export default FoodCalorie;
