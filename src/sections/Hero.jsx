import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero({ isActive, onStartClick }) {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const subtitleRef = useRef(null);
  const eyebrowRef = useRef(null);
  const footerRef = useRef(null);

  useEffect(() => {
    if (!isActive) {
      gsap.set([eyebrowRef.current, textRef.current, subtitleRef.current, footerRef.current], { opacity: 0, y: 20 });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(eyebrowRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.2 }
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
        )
        .fromTo(footerRef.current,
          { opacity: 0 },
          { opacity: 0.5, duration: 0.6 },
          "-=0.4"
        );
    }, containerRef);

    return () => ctx.revert();
  }, [isActive]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center items-center px-6 text-center pt-28 pb-16 overflow-hidden"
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
          className="text-3xl sm:text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.15] mb-8 font-heading"
        >
          Kiến tạo sản phẩm tốt hơn.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-emerald-400 to-accent">
            Xây dựng đội ngũ vững mạnh.
          </span>
        </h1>

        <p
          ref={subtitleRef}
          className="text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl leading-relaxed mb-12"
        >
          Nhìn lại những giá trị Team UX/UI đã tạo ra, những bài học đã tích lũy và những định hướng cho chặng đường phía trước.
        </p>

        <button
          onClick={onStartClick}
          className="group relative inline-flex items-center justify-center p-0.5 mb-2 mr-2 overflow-hidden text-sm font-medium text-white rounded-full group bg-gradient-to-br from-primary to-accent group-hover:from-primary group-hover:to-accent hover:text-white focus:ring-4 focus:outline-none focus:ring-green-800 transition-all duration-300 cursor-pointer"
        >
          <span className="relative px-6 py-3 transition-all ease-in duration-75 bg-brandbg rounded-full group-hover:bg-opacity-0">
            Bắt đầu hành trình
          </span>
        </button>

        {/* Footer info */}
        <div
          ref={footerRef}
          className="absolute bottom-10 text-[9px] md:text-[10px] tracking-widest text-slate-500 font-semibold uppercase"
        >
          HIEN.HTT - 2026        </div>
      </div>
    </section>
  );
}
