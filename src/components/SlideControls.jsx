export default function SlideControls({ currentSlide, totalSlides, onNext, onPrev }) {
  const pad = (num) => String(num).padStart(2, '0');

  return (
    <div className="fixed bottom-8 right-8 z-50 flex items-center space-x-4 glass-effect px-5 py-2.5 rounded-full select-none">
      <button
        onClick={onPrev}
        disabled={currentSlide === 0}
        className={`p-1.5 rounded-full transition-all duration-200 ${
          currentSlide === 0
            ? 'opacity-30 cursor-not-allowed text-slate-500'
            : 'opacity-85 hover:opacity-100 hover:bg-white/10 text-white cursor-pointer'
        }`}
        aria-label="Slide trước"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <div className="flex items-center space-x-1.5 text-xs md:text-sm font-semibold tracking-wider font-heading">
        <span className="text-primary">{pad(currentSlide + 1)}</span>
        <span className="text-slate-500">/</span>
        <span className="text-slate-400">{pad(totalSlides)}</span>
      </div>

      <button
        onClick={onNext}
        disabled={currentSlide === totalSlides - 1}
        className={`p-1.5 rounded-full transition-all duration-200 ${
          currentSlide === totalSlides - 1
            ? 'opacity-30 cursor-not-allowed text-slate-500'
            : 'opacity-85 hover:opacity-100 hover:bg-white/10 text-white cursor-pointer'
        }`}
        aria-label="Slide sau"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
