import Hero from "./components/Hero";
import PortfolioSections from "./components/PortfolioSections";
import useScrollReveal from "./hooks/useScrollReveal";
import "./App.css";

function App() {
  useScrollReveal();

  return (
    <>
      <div id="home">
        <Hero />
      </div>

      <PortfolioSections />
    </>
  );
}

export default App;