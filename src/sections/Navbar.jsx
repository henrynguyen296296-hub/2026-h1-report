export default function Navbar({ currentSlide, setSlide }) {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/8 bg-brandbg/40 backdrop-blur-xl px-6 md:px-16 py-4 flex justify-between items-center transition-all duration-300">
      <button 
        onClick={() => setSlide(0)}
        className="flex flex-col items-start cursor-pointer focus:outline-none text-left bg-transparent border-0 p-0"
      >
        <span className="text-[9px] md:text-[10px] tracking-[0.2em] text-primary font-semibold uppercase">
          Phòng Phát Triển Sản Phẩm
        </span>
        <span className="text-lg md:text-xl font-bold tracking-tight text-white font-heading mt-0.5">
          KIẾN TẠO GIÁ TRỊ
        </span>
      </button>
      
      <div className="hidden md:flex items-center space-x-8">
        <button
          onClick={() => setSlide(0)}
          className={`text-sm font-medium transition-colors duration-200 cursor-pointer bg-transparent border-0 p-0 ${
            currentSlide === 0 ? 'text-primary' : 'text-slate-300 hover:text-primary'
          }`}
        >
          Khởi động
        </button>
        <button
          onClick={() => setSlide(1)}
          className={`text-sm font-medium transition-colors duration-200 cursor-pointer bg-transparent border-0 p-0 ${
            currentSlide >= 1 && currentSlide <= 3 ? 'text-primary' : 'text-slate-300 hover:text-primary'
          }`}
        >
          Nhìn lại
        </button>
        <button
          onClick={() => setSlide(4)}
          className={`text-sm font-medium transition-colors duration-200 cursor-pointer bg-transparent border-0 p-0 ${
            currentSlide >= 4 && currentSlide <= 5 ? 'text-primary' : 'text-slate-300 hover:text-primary'
          }`}
        >
          Bài học & Thách thức
        </button>
        <button
          onClick={() => setSlide(6)}
          className={`text-sm font-medium transition-colors duration-200 cursor-pointer bg-transparent border-0 p-0 ${
            currentSlide >= 6 && currentSlide <= 7 ? 'text-primary' : 'text-slate-300 hover:text-primary'
          }`}
        >
          Đội ngũ & Kết nối
        </button>
        <button
          onClick={() => setSlide(8)}
          className={`text-sm font-medium transition-colors duration-200 cursor-pointer bg-transparent border-0 p-0 ${
            currentSlide >= 8 && currentSlide <= 10 ? 'text-primary' : 'text-slate-300 hover:text-primary'
          }`}
        >
          Định hướng
        </button>
      </div>
      
      <div className="md:hidden">
        <span className="text-xs font-semibold px-3 py-1 rounded-full border border-white/10 bg-white/5 text-slate-300">
          Slide {currentSlide + 1}
        </span>
      </div>
    </nav>
  );
}
