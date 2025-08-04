import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaMoon, FaSun, FaGithub, FaLinkedin } from "react-icons/fa";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(() =>
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <nav className="flex flex-wrap justify-between items-center px-6 py-4 shadow-md bg-white dark:bg-gray-900 dark:text-white fixed top-0 w-full z-50">
      <h1 className="text-2xl font-bold text-purple-600 dark:text-purple-300 animate-fade-in">
        💻 Maha's Portfolio
      </h1>

      <ul className="flex flex-wrap items-center gap-4 text-base sm:text-lg">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/skills">Skills</Link></li> {/* ✅ Skills visible now */}
        <li><Link to="/projects">Projects</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>

        <li>
          <a href="https://github.com/Mahatechie" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FaGithub className="text-xl hover:text-gray-600 dark:hover:text-white" />
          </a>
        </li>
        <li>
          <a href="https://www.linkedin.com/in/maha-lakshmi-47b4a227b" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedin className="text-xl hover:text-blue-600 dark:hover:text-blue-400" />
          </a>
        </li>

        <li>
          <a
            href="/resume.pdf"
            download
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1.5 rounded-full hover:scale-105 transform transition duration-300 text-sm sm:text-base"
          >
            💾 Download Resume
          </a>
        </li>

        <li>
          <button onClick={toggleDarkMode} className="focus:outline-none">
            {darkMode ? (
              <FaSun className="text-yellow-400 text-xl" />
            ) : (
              <FaMoon className="text-gray-800 dark:text-white text-xl" />
            )}
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;


