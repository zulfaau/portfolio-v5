import { BrowserRouter, Routes, Route } from "react-router-dom";
import React, { useState, useEffect } from "react";
import "./index.css";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Portofolio from "./Pages/Portofolio";
import ContactPage from "./Pages/Contact";
import ProjectDetails from "./components/ProjectDetail";
import WelcomeScreen from "./Pages/WelcomeScreen";
import AnimatedBackground from "./components/Background";
import Navbar from "./components/Navbar";
import NotFoundPage from "./Pages/404";

import { AnimatePresence } from "framer-motion";

const Footer = () => (
  <footer>
    <center>
      <hr className="my-3 border-gray-400 opacity-15 sm:mx-auto lg:my-6" />
      <span className="block text-sm pb-4 text-gray-500 text-center">
        © 2026{" "}
        <a href="https://www.eki.my.id" className="hover:underline">
          Zulfa™
        </a>
        . All Rights Reserved.
      </span>
    </center>
  </footer>
);

const LandingPage = ({ showWelcome, setShowWelcome }) => (
  <>
    <AnimatePresence mode="wait">
      {showWelcome && (
        <WelcomeScreen
          onLoadingComplete={() => {
            sessionStorage.setItem("welcomeShown", "true");
            setShowWelcome(false);
          }}
        />
      )}
    </AnimatePresence>

    {!showWelcome && (
      <>
        <Navbar />
        <AnimatedBackground />
        <Home />
        <About />
        <Portofolio />
        <ContactPage />
        <Footer />
      </>
    )}
  </>
);

const ProjectPageLayout = () => (
  <>
    <ProjectDetails />
    <Footer />
  </>
);

function App() {
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem("welcomeShown");
    if (!alreadyShown) {
      setShowWelcome(true);
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <LandingPage
              showWelcome={showWelcome}
              setShowWelcome={setShowWelcome}
            />
          }
        />
        <Route path="/project/:id" element={<ProjectPageLayout />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;