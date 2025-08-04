// src/pages/Contact.jsx

import React from "react";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-gray-900 text-gray-900 dark:text-white px-6 py-12 animate-fade-in-down">
      
      <h1 className="text-5xl font-bold mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-blue-500">
        📬 Contact Me
      </h1>

      <p className="text-lg text-center mb-10 max-w-2xl">
        I'd love to hear from you! Whether it’s a collaboration idea, project inquiry, or just a friendly hello 👋 — feel free to reach out!
      </p>

      <div className="flex space-x-10 text-4xl mb-10">
        <a
          href="mailto:maha.lakshmi.m.prof@gmail.com"
          className="text-red-500 hover:scale-110 transition transform duration-300 hover:text-red-600"
          aria-label="Email"
        >
          <FaEnvelope />
        </a>

        <a
          href="https://www.linkedin.com/in/maha-lakshmi-47b4a227b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:scale-110 transition transform duration-300 hover:text-blue-800"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>

        <a
          href="https://github.com/Mahatechie"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-700 dark:text-white hover:scale-110 transition transform duration-300 hover:text-purple-500"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>
      </div>

      <p className="text-center text-base text-gray-600 dark:text-gray-400">
        ✨ Let’s build something amazing together! ✨
      </p>
    </div>
  );
};

export default Contact;
