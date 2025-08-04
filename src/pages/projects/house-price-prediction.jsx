import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const HousePricePrediction = () => {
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

      <h1 className="text-4xl font-bold text-emerald-600 mb-4">
        🏡 House Price Prediction
      </h1>

      <p className="text-gray-700 mb-4">
        A regression-based machine learning project that predicts house prices based on various features like area, number of rooms, location, etc.
      </p>

      <ul className="list-disc list-inside text-gray-700 mb-4">
        <li>Data Cleaning & EDA using Pandas and Seaborn</li>
        <li>Feature Engineering and Encoding</li>
        <li>Models: Linear Regression, Decision Trees, Random Forest</li>
        <li>Evaluation Metrics: MAE, RMSE, R² Score</li>
        <li>Deployed using Streamlit for interactive prediction</li>
      </ul>

      <a
        href="https://github.com/your-username/house-price-prediction"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-4 px-5 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition"
      >
        🔗 View Code on GitHub
      </a>
    </motion.div>
  );
};

export default HousePricePrediction;
