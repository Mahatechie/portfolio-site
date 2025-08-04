import React from "react";
import { motion } from "framer-motion";
import { Tooltip } from "@mui/material";

const categories = [
  {
    title: "🐍 Programming Languages",
    skills: ["Python", "SQL"],
  },
  {
    title: "📊 Data Science & Analytics",
    skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn"],
    description: "Data analysis, visualization, preprocessing",
  },
  {
    title: "🧠 Machine Learning",
    skills: ["Scikit-learn", "Regression", "Classification", "Clustering (K-Means, DBSCAN)", "Model Evaluation"],
  },
  {
    title: "🤖 Deep Learning",
    skills: ["TensorFlow", "Keras", "CNNs", "RNNs", "LSTM models"],
  },
  {
    title: "🕶️ Computer Vision",
    skills: ["OpenCV", "HOG", "Object Detection using YOLO"],
  },
  {
    title: "🗣️ NLP (Natural Language Processing)",
    skills: ["NLTK", "Transformers (Basic)"]
  },
  {
    title: "📦 Model Deployment",
    skills: ["Streamlit (Basic) – Dashboards, GUI Apps"]
  },
  {
    title: "🛠️ Version Control & IDEs",
    skills: ["Git", "GitHub", "Jupyter Notebook", "Google Colab", "VS Code"]
  },
  {
    title: "☁️ Cloud & DevOps",
    skills: ["AWS", "DevOps"]
  },
  {
    title: "🎮 Game Development",
    skills: ["Unity"]
  }
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="w-full py-16 px-4 sm:px-8 bg-gradient-to-br from-gray-900 to-black text-white"
    >
      <div className="max-w-screen-xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-bold mb-12 text-center text-white"
        >
          🚀 My Skills
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-800 rounded-2xl shadow-lg p-6 hover:scale-[1.02] transition-transform duration-300"
            >
              <h3 className="text-xl font-semibold mb-4 text-emerald-300">
                {cat.title}
              </h3>
              <ul className="list-disc list-inside space-y-1 text-gray-200">
                {cat.skills.map((skill, i) => (
                  <li key={i} className="hover:text-yellow-300 transition-colors duration-200">
                    <Tooltip title={cat.description || ""} arrow placement="top">
                      <span>{skill}</span>
                    </Tooltip>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

