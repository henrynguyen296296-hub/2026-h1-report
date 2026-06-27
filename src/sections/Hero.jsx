import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const subtitleRef = useRef(null);
  const eyebrowRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      
      tl.fromTo(eyebrowRef.current, 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, duration: 0.8, delay: 0.3 }
      )
      .fromTo(textRef.current, 
        { opacity: 0, y: 30 }, 
        { opacity: 1, y: 0, duration: 1.0 },
        "-=0.5"
      )
      .fromTo(subtitleRef.current, 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, duration: 0.8 },
        "-=0.6"
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center items-center px-6 text-center pt-20 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px]" />
      </div>

      <div className="z-10 max-w-5xl mx-auto flex flex-col items-center">
        <p 
          ref={eyebrowRef}
          className="text-primary tracking-[0.25em] font-bold text-[10px] md:text-xs uppercase mb-6"
        >
          Báo Cáo Tổng Kết • 6 Tháng Đầu Năm 2026
        </p>
        
        <h1 
          ref={textRef}
          className="text-3xl sm:text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-8 font-heading"
        >
          Kiến tạo sản phẩm tốt hơn.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-emerald-400 to-accent">
            Xây dựng đội ngũ vững mạnh hơn.
          </span>
        </h1>
        
        <p 
          ref={subtitleRef}
          className="text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl leading-relaxed mb-12"
        >
          Báo cáo tương tác về kết quả hoạt động, bài học kinh nghiệm, những điểm cần cải thiện và định hướng phát triển của Phòng Phát triển Sản phẩm.
        </p>

        <a 
          href="#summary"
          className="group relative inline-flex items-center justify-center p-0.5 mb-2 mr-2 overflow-hidden text-sm font-medium text-white rounded-full group bg-gradient-to-br from-primary to-accent group-hover:from-primary group-hover:to-accent hover:text-white focus:ring-4 focus:outline-none focus:ring-green-800 transition-all duration-300"
        >
          <span className="relative px-6 py-3 transition-all ease-in duration-75 bg-brandbg rounded-full group-hover:bg-opacity-0">
            Bắt đầu hành trình
          </span>
        </a>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 flex flex-col items-center animate-bounce">
          <span className="text-[10px] tracking-widest text-slate-400 uppercase mb-2">
            Cuộn để tiếp tục
          </span>
          <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
