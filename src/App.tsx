import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
function App() {
  return (
    <div className="bg-[#FFFBDE] min-h-screen pt-16">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;
