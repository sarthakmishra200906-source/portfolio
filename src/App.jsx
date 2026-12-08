import "./App.css";
import Navbar from "./component/Navbar";
import HeroSection from "./component/HeroSection";
import Footer from "./component/Footer";
import About from "./component/About";
import Project from "./component/Project";


function App() {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <About />
        <Project />
        
      </main>
      <Footer />
    </div>
  );
}
export default App;
