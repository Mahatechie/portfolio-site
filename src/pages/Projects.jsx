// src/pages/Projects.jsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const projectList = [
  {
    title: "🥘 Canteen Waste & Food Analytics",
    description: "Analyze food usage and waste in college canteens using dashboards and reports.",
    path: "/projects/canteen-analytics",
  },
  {
    title: "🐶 Cats vs Dogs Classifier",
    description: "Classify images using HOG + SVM for pet recognition.",
    path: "/projects/cats-vs-dogs",
  },
  {
    title: "🧠 Customer Segmentation",
    description: "Segment customers using clustering techniques like K-Means.",
    path: "/projects/customer-segmentation",
  },
  {
    title: "🍕 Food Calorie Prediction",
    description: "Predict calories using Food-101 image dataset and visual features.",
    path: "/projects/food-calorie",
  },
  {
    title: "🖐️ Hand Gesture Recognition",
    description: "Recognize hand gestures using ML models and desktop GUI.",
    path: "/projects/hand-gesture",
  },
  {
    title: "🏡 House Price Prediction",
    description: "Predict house prices using regression models on real estate data.",
    path: "/projects/house-price-prediction",
  },
  {
    title: "🌊 Smart Waste Detection (YOLO)",
    description: "Detect plastics in water using YOLOv5 for pollution control.",
    path: "/projects/smart-waste-yolo",
  },
  {
    title: "📩 Spam Email Classifier",
    description: "Detect spam emails using NLP techniques and Streamlit app.",
    path: "/projects/spam-email-classifier",
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const Projects = () => {
  return (
    <section className="p-10 min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      <h1 className="text-4xl font-bold text-center text-cyan-400 mb-12">
        🚀 My Projects
      </h1>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projectList.map((proj, index) => (
          <motion.div
            key={index}
            custom={index}
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Link
              to={proj.path}
              className="block bg-gradient-to-br from-gray-800 to-gray-700 p-6 rounded-2xl shadow-lg border border-gray-600 hover:shadow-cyan-500/50 hover:scale-[1.03] transition-all duration-300"
            >
              <h3 className="text-xl font-bold mb-2 text-cyan-300">
                {proj.title}
              </h3>
              <p className="text-gray-300">{proj.description}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;




