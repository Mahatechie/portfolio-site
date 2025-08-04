import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const CatsVsDogs = () => {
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
        🐶🐱 Cats vs Dogs Classification
      </h1>

      <p className="text-gray-700 mb-4">
        A machine learning-based image classification model to differentiate between cats and dogs. The project uses feature extraction with HOG and a Support Vector Machine (SVM) for classification.
      </p>

      <ul className="list-disc list-inside text-gray-700 mb-4">
        <li>Dataset: Kaggle Cats vs Dogs</li>
        <li>Features: Histogram of Oriented Gradients (HOG)</li>
        <li>Model: SVM Classifier</li>
        <li>Tools: Python, OpenCV, scikit-learn</li>
      </ul>

      <a
        href="https://github.com/your-username/cats-vs-dogs-classification"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-4 px-5 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition"
      >
        🔗 View Code on GitHub
      </a>
    </motion.div>
  );
};

export default CatsVsDogs;
