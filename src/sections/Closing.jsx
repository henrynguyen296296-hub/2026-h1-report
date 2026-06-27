import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Closing({ isActive }) {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const quoteRef = useRef(null);
  const footerRef = useRef(null);

  useEffect(() => {
    if (!isActive) {
      gsap.set([titleRef.current, quoteRef.current, footerRef.current], { opacity: 0, y: 15 });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(titleRef.current,
        { opacity: 0, scale: 0.9, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 1.0, delay: 0.2 }
      )
        .fromTo(quoteRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.4"
        )
        .fromTo(footerRef.current,
          { opacity: 0, y: 10 },
          { opacity: 0.5, y: 0, duration: 0.6 },
          "-=0.2"
        );
    }, containerRef);

    return () => ctx.revert();
  }, [isActive]);

  return (
    <section
      ref={containerRef}
      className="min-h-screen flex flex-col justify-center items-center px-6 text-center pt-24 pb-16 relative w-full"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute top-10 right-10 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px] animate-pulse" />
      </div>

      <div className="z-10 max-w-3xl mx-auto flex flex-col items-center">
        <h1
          ref={titleRef}
          className="text-6xl md:text-8xl font-black tracking-tight text-white mb-6 font-heading"
        >
          CẢM ƠN
        </h1>

        <p
          ref={quoteRef}
          className="text-base sm:text-lg md:text-2xl text-slate-300 max-w-xl font-medium leading-relaxed mb-16 italic font-sans"
        >
          "Mỗi bước cải tiến hôm nay sẽ tạo nên những trải nghiệm tốt hơn cho ngày mai."
        </p>

        <div
          ref={footerRef}
          className="text-[10px] md:text-xs tracking-[0.25em] text-slate-400 font-bold uppercase"
        >
          HIEN.HTT - 2026        </div>
      </div>
    </section>
  );
}
