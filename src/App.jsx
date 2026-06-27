import { useState, useEffect, useRef } from 'react';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Journey from './sections/Journey';
import Focus from './sections/Focus';
import Summary from './sections/Summary';
import Lessons from './sections/Lessons';
import Bottlenecks from './sections/Bottlenecks';
import Connect from './sections/Connect';
import Team from './sections/Team';
import Roadmap from './sections/Roadmap';
import Vision from './sections/Vision';
import Closing from './sections/Closing';
import SlideControls from './components/SlideControls';

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 11;
  const lastScrollTime = useRef(0);
  const touchStartY = useRef(0);

  // Sync url hash to slide state and vice versa
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash) {
        // Hỗ trợ cả định dạng #3 và #slide-3
        const cleanHash = hash.replace('#slide-', '').replace('#', '');
        const slideIndex = parseInt(cleanHash, 10) - 1;
        if (!isNaN(slideIndex) && slideIndex >= 0 && slideIndex < totalSlides) {
          setCurrentSlide(slideIndex);
        }
      }
    };

    handleHashChange(); // Read on mount

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const expectedHash = `#${currentSlide + 1}`;
    if (window.location.hash !== expectedHash) {
      window.location.hash = expectedHash;
    }
  }, [currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => Math.min(prev + 1, totalSlides - 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'Spacebar' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'Backspace') {
        e.preventDefault();
        prevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Mouse wheel and touch swipe scrolling have been disabled to support internal vertical scrolling of slides

  return (
    <div 
      className="relative w-screen h-screen overflow-hidden bg-brandbg"
    >
      {/* Dynamic Aurora background */}
      <div className="aurora-bg">
        <div className="aurora-glow glow-1" />
        <div className="aurora-glow glow-2" />
        <div className="aurora-glow glow-3" />
      </div>

      {/* Navbar */}
      <Navbar currentSlide={currentSlide} setSlide={setCurrentSlide} />

      {/* Slides Container */}
      <div className="w-full h-full">
        <div 
          className="flex h-full w-full transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {/* Slide 01: Hero */}
          <div className="w-screen h-screen flex-shrink-0 overflow-y-auto">
            <Hero isActive={currentSlide === 0} onStartClick={() => setCurrentSlide(1)} />
          </div>

          {/* Slide 02: Journey */}
          <div className="w-screen h-screen flex-shrink-0 overflow-y-auto">
            <Journey isActive={currentSlide === 1} />
          </div>

          {/* Slide 03: Focus */}
          <div className="w-screen h-screen flex-shrink-0 overflow-y-auto">
            <Focus isActive={currentSlide === 2} />
          </div>

          {/* Slide 04: Summary (Achievements) */}
          <div className="w-screen h-screen flex-shrink-0 overflow-y-auto">
            <Summary isActive={currentSlide === 3} />
          </div>

          {/* Slide 05: Lessons */}
          <div className="w-screen h-screen flex-shrink-0 overflow-y-auto">
            <Lessons isActive={currentSlide === 4} />
          </div>

          {/* Slide 06: Bottlenecks */}
          <div className="w-screen h-screen flex-shrink-0 overflow-y-auto">
            <Bottlenecks isActive={currentSlide === 5} />
          </div>

          {/* Slide 07: Connect */}
          <div className="w-screen h-screen flex-shrink-0 overflow-y-auto">
            <Connect isActive={currentSlide === 6} />
          </div>

          {/* Slide 08: Team */}
          <div className="w-screen h-screen flex-shrink-0 overflow-y-auto">
            <Team isActive={currentSlide === 7} />
          </div>

          {/* Slide 09: Roadmap */}
          <div className="w-screen h-screen flex-shrink-0 overflow-y-auto">
            <Roadmap isActive={currentSlide === 8} />
          </div>

          {/* Slide 10: Vision */}
          <div className="w-screen h-screen flex-shrink-0 overflow-y-auto">
            <Vision isActive={currentSlide === 9} />
          </div>

          {/* Slide 11: Closing */}
          <div className="w-screen h-screen flex-shrink-0 overflow-y-auto">
            <Closing isActive={currentSlide === 10} />
          </div>
        </div>
      </div>

      {/* Slide Controls */}
      <SlideControls 
        currentSlide={currentSlide} 
        totalSlides={totalSlides} 
        onNext={nextSlide} 
        onPrev={prevSlide} 
      />
    </div>
  );
}

export default App;
