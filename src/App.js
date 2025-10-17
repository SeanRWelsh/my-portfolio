import React, { useState, useEffect } from "react";
import Navigation from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
	const [darkMode, setDarkMode] = useState(false);

	useEffect(() => {
		document.body.className = darkMode ? "bg-dark text-light" : "bg-light text-dark";
	}, [darkMode]);

  return (
    <>
      <Navigation  darkMode={darkMode} setDarkMode={setDarkMode} />
      <Hero darkMode={darkMode}/>
      <About darkMode={darkMode}/>
      <Projects darkMode={darkMode}/>
      <Contact darkMode={darkMode}/>
    </>
  );
}

export default App;
