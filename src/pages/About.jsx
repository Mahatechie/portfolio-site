import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const About = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-16 bg-gradient-to-br from-purple-100 via-white to-indigo-100 dark:bg-black">
      <motion.div
        className="max-w-4xl w-full bg-white dark:bg-gray-900 p-10 rounded-3xl shadow-xl transition-all duration-500"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <h1 className="text-4xl font-bold text-center text-indigo-700 dark:text-indigo-300 mb-6">
          About Me
        </h1>
        <p className="text-lg text-gray-800 dark:text-gray-200 mb-4 leading-relaxed">
          Hi, I'm <span className="font-semibold">Maha Lakshmi</span>, an aspiring{" "}
          <span className="text-indigo-600 dark:text-indigo-300">AI/ML Engineer</span> passionate about building intelligent solutions. I'm pursuing a degree in{" "}
          <span className="italic">B.Tech in Artificial Intelligence and Data Science (Hons.)</span> under Anna University and have hands-on experience in machine learning, deep learning, computer vision, and data analysis.
        </p>
        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
          I enjoy working with Python, Scikit-learn, TensorFlow, OpenCV, and building impactful projects that solve real-world problems. I’m also familiar with tools like Git, MySQL, and Streamlit.
        </p>
        <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
          I'm continuously learning and exploring new technologies to improve my skills and contribute meaningfully to the tech community.
        </p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-between mt-8 gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          viewport={{ once: true }}
        >
          <a
            href="https://mahalakshmi-resume-link.com"
            download
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-all shadow-md hover:scale-105"
          >
            Download Resume
          </a>

          <div className="flex gap-6 text-3xl text-gray-600 dark:text-gray-300">
            <a
              href="https://github.com/Mahatechie"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black dark:hover:text-white transition-colors"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/maha-lakshmi-47b4a227b"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
            >
              <FaLinkedin />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default About;



