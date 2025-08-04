// src/pages/Home.jsx
import React from "react";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center px-8 h-[80vh] bg-gradient-to-br from-yellow-100 via-white to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-all duration-500">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-bold mb-4 text-indigo-700 dark:text-indigo-300"
      >
        👋 Hi, I'm Mahalakshmi
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="text-lg max-w-2xl text-gray-800 dark:text-gray-300"
      >
        🎓 AI & Data Science student | 🚀 Aspiring{" "}
        <span className="font-semibold text-indigo-600 dark:text-indigo-400">
          AI/ML Engineer
        </span>{" "}
        passionate about building data-driven solutions using Python, Machine
        Learning, data analytics and Deep Learning. 💡 Explore my portfolio to see how I turn
        ideas into impactful projects!
      </motion.p>
    </div>
  );
};

export default Home;








