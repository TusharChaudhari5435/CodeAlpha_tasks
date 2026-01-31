import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Workshops from './components/Workshops';
import Achievements from './components/Achievements';
import Interests from './components/Interests';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Workshops />
        <Achievements />
        <Interests />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
