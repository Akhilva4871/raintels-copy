import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ClientMarquee from './components/ClientMarquee';
import Services from "./components/Services";
import './App.css';

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <ClientMarquee />
      <Services />
    </div>
  );
}

export default App;