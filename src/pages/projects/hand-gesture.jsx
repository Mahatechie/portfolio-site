import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const HandGesture = () => {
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
        ✋ Hand Gesture Recognition
      </h1>

      <p className="text-gray-700 mb-4">
        This project uses machine learning to classify hand gestures from images
        using the LeapGestRecog dataset. It's built with classical ML techniques
        and deployed as a desktop GUI using Tkinter.
      </p>

      <ul className="list-disc list-inside text-gray-700 mb-4">
        <li>Dataset: LeapGestRecog (Kaggle)</li>
        <li>Tech: HOG + SVM, Tkinter GUI</li>
        <li>Python Libraries: OpenCV, scikit-learn, PIL</li>
        <li>Use Case: Gesture-based control systems</li>
      </ul>

      <a
        href="https://github.com/your-username/hand-gesture-recognition"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-4 px-5 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition"
      >
        🔗 View Code on GitHub
      </a>
    </motion.div>
  );
};

export default HandGesture;
