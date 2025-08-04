// src/components/ProjectCard.jsx

import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProjectCard = ({ title, description, path }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(path);
  };

  return (
    <div
      onClick={handleClick}
      className="bg-white p-6 rounded-2xl shadow-md cursor-pointer hover:shadow-xl transition duration-300 border border-gray-200"
    >
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

export default ProjectCard;
