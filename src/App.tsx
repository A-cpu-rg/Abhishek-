import { Suspense, lazy } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Experience from "./components/sections/Experience";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skills";
import NavisSection from "./components/sections/NavisSection";
import Contact from "./components/sections/Contact";

const Scene3D = lazy(() => import("./components/3d/Scene3D"));

function App() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased overflow-x-hidden">
      {/* 3D Scene - lazy loaded */}
      <Suspense fallback={null}>
        <Scene3D />
      </Suspense>

      {/* Navigation */}
      <Navbar />

      {/* Sections */}
      <main>
        <Hero />
        <About />
        <Experience />
        <NavisSection />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}

export default App;
