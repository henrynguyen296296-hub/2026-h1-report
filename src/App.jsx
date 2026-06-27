import ScrollWrapper from './components/ScrollWrapper';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Summary from './sections/Summary';

function App() {
  return (
    <ScrollWrapper>
      {/* Dynamic Aurora background */}
      <div className="aurora-bg">
        <div className="aurora-glow glow-1" />
        <div className="aurora-glow glow-2" />
        <div className="aurora-glow glow-3" />
      </div>

      {/* Main interface */}
      <div className="relative z-10 min-h-screen">
        <Navbar />
        <main>
          <Hero />
          <Summary />
        </main>
      </div>
    </ScrollWrapper>
  );
}

export default App;
