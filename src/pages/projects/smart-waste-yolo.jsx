import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const SmartWasteYolo = () => {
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

      <h1 className="text-4xl font-bold text-lime-600 mb-4">
        🟢 Smart Waste Segregation using YOLO
      </h1>

      <p className="text-gray-700 mb-4">
        An object detection-based project that identifies and classifies waste floating in water bodies (plastic, metal, etc.) using YOLOv5.
      </p>

      <ul className="list-disc list-inside text-gray-700 mb-4">
        <li>Dataset created using images of floating waste in rivers/lakes</li>
        <li>Annotated using LabelImg</li>
        <li>Model trained using YOLOv5 on custom classes</li>
        <li>Live video feed detection using OpenCV</li>
        <li>Future integration with automated waste removal system</li>
      </ul>

      <a
        href="https://github.com/your-username/smart-waste-yolo"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-4 px-5 py-2 bg-lime-600 text-white rounded-xl hover:bg-lime-700 transition"
      >
        🔗 View Code on GitHub
      </a>
    </motion.div>
  );
};

export default SmartWasteYolo;

