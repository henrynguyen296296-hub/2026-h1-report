export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/8 bg-brandbg/40 backdrop-blur-xl px-6 md:px-16 py-4 flex justify-between items-center transition-all duration-300">
      <div className="flex flex-col">
        <span className="text-[9px] md:text-[10px] tracking-[0.2em] text-primary font-semibold uppercase">
          Phòng Phát Triển Sản Phẩm
        </span>
        <span className="text-lg md:text-xl font-bold tracking-tight text-white font-heading mt-0.5">
          HÀNH TRÌNH KIẾN TẠO
        </span>
      </div>
      
      <div className="hidden md:flex items-center space-x-8">
        <a href="#summary" className="text-sm font-medium text-slate-300 hover:text-primary transition-colors duration-200">
          Tổng quan
        </a>
        <a href="#lessons" className="text-sm font-medium text-slate-300 hover:text-primary transition-colors duration-200">
          Bài học
        </a>
        <a href="#team" className="text-sm font-medium text-slate-300 hover:text-primary transition-colors duration-200">
          Đội ngũ
        </a>
        <a href="#roadmap" className="text-sm font-medium text-slate-300 hover:text-primary transition-colors duration-200">
          Lộ trình
        </a>
      </div>
      
      <div className="md:hidden">
        <span className="text-xs font-semibold px-3 py-1 rounded-full border border-white/10 bg-white/5 text-slate-300">
          H1/2026
        </span>
      </div>
    </nav>
  );
}
