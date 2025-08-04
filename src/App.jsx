// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Projects from "./pages/Projects";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Skills from './components/Skills';


// Import each project detail page 👇
import CanteenAnalytics from "./pages/projects/canteen-analytics";
import CatsVsDogs from "./pages/projects/cats-vs-dogs";
import CustomerSegmentation from "./pages/projects/customer-segmentation";
import FoodCalorie from "./pages/projects/food-calorie";
import HandGesture from "./pages/projects/hand-gesture";
import HousePricePrediction from "./pages/projects/house-price-prediction";
import SmartWasteYolo from "./pages/projects/smart-waste-yolo";
import SpamEmailClassifier from "./pages/projects/spam-email-classifier";

const App = () => {
  return (
    <Router>
      <div className="dark:bg-gray-900 bg-white min-h-screen text-gray-900 dark:text-white overflow-y-auto">
        <Navbar />
        <div className="pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/skills" element={<Skills />} />

            {/* Project detail routes */}
            <Route path="/projects/canteen-analytics" element={<CanteenAnalytics />} />
            <Route path="/projects/cats-vs-dogs" element={<CatsVsDogs />} />
            <Route path="/projects/customer-segmentation" element={<CustomerSegmentation />} />
            <Route path="/projects/food-calorie" element={<FoodCalorie />} />
            <Route path="/projects/hand-gesture" element={<HandGesture />} />
            <Route path="/projects/house-price-prediction" element={<HousePricePrediction />} />
            <Route path="/projects/smart-waste-yolo" element={<SmartWasteYolo />} />
            <Route path="/projects/spam-email-classifier" element={<SpamEmailClassifier />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
