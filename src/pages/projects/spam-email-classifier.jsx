import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const SpamEmailClassifier = () => {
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

      <h1 className="text-4xl font-bold text-red-600 mb-4">
        📧 Spam Email Classifier
      </h1>

      <p className="text-gray-700 mb-4">
        A machine learning model that classifies emails as spam or not spam using natural language processing and classification algorithms.
      </p>

      <ul className="list-disc list-inside text-gray-700 mb-4">
        <li>Text Preprocessing: Tokenization, Stopword Removal, Lemmatization</li>
        <li>Vectorization: TF-IDF</li>
        <li>Model: Naive Bayes / SVM</li>
        <li>Evaluation: Accuracy, Precision, Recall</li>
        <li>Interface: Streamlit UI for user input</li>
      </ul>

      <a
        href="https://github.com/your-username/spam-email-classifier"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-4 px-5 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition"
      >
        🔗 View Code on GitHub
      </a>
    </motion.div>
  );
};

export default SpamEmailClassifier;
