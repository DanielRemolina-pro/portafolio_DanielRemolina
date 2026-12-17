
import Hero from "./components/Hero";
import PortfolioSections from "./components/PortfolioSections";
import "./App.css";
import Education from "./components/Education";

function App() {
return (
  <>
    <div id="home">
      <Hero />
    </div>
    <Education />
    <PortfolioSections />
  </>
);
}

export default App;
