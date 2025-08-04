// src/pages/ProjectDetail.jsx
import React from 'react';
import { useParams } from 'react-router-dom';

const ProjectDetail = () => {
  const { id } = useParams();

  const projectData = {
    'canteen-analytics': {
      title: '🍽️ Canteen Analytics',
      description: 'Analyze food usage and waste in college canteens using dashboards and reports.',
    },
    'cats-vs-dogs': {
      title: '🐶 Cats vs Dogs (SVM)',
      description: 'Classify images using HOG + SVM for pet recognition.',
    },
    'customer-segmentation': {
      title: '🧠 Customer Segmentation',
      description: 'Segment customers using clustering techniques like K-Means.',
    },
    'food-calorie': {
      title: '🍕 Food Calorie Estimation',
      description: 'Predict calories using Food-101 image dataset and visual features.',
    },
    'hand-gesture': {
      title: '🖐️ Hand Gesture Recognition',
      description: 'Recognize hand gestures using ML models and desktop GUI.',
    },
    'house-price-prediction': {
      title: '🏠 House Price Prediction',
      description: 'Predict house prices using regression models on real estate data.',
    },
    'smart-waste-yolo': {
      title: '🌊 Smart Waste Segregation',
      description: 'Detect plastics in water using YOLOv5 for pollution control.',
    },
    'spam-email-classifier': {
      title: '📧 Spam Email Classifier',
      description: 'Detect spam emails using NLP techniques and Streamlit app.',
    },
  };

  const project = projectData[id];

  if (!project) {
    return <div className="text-center text-xl text-red-500">Project not found</div>;
  }

  return (
    <div className="p-6 md:p-12 lg:p-20 max-w-4xl mx-auto">
      <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-center">{project.title}</h1>
      <p className="text-lg sm:text-xl text-gray-700 text-center">{project.description}</p>
    </div>
  );
};

export default ProjectDetail;
