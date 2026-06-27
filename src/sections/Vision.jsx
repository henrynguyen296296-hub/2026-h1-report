import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Vision({ isActive }) {
  const containerRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);

  useEffect(() => {
    if (!isActive) {
      gsap.set([line1Ref.current, line2Ref.current], { opacity: 0, y: 30 });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      
      tl.fromTo(line1Ref.current, 
        { opacity: 0, y: 40 }, 
        { opacity: 0.6, y: 0, duration: 1.0, delay: 0.2 }
      )
      .fromTo(line2Ref.current, 
        { opacity: 0, y: 50 }, 
        { opacity: 1, y: 0, duration: 1.2 },
        "-=0.5"
      );
    }, containerRef);

    return () => ctx.revert();
  }, [isActive]);

  return (
    <section 
      ref={containerRef}
      className="min-h-screen flex flex-col justify-center items-center px-6 text-center pt-24 pb-16 bg-[#020911] relative w-full"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[140px]" />
      </div>

      <div className="z-10 max-w-4xl mx-auto flex flex-col items-center">
        <p className="text-primary tracking-[0.3em] font-bold text-xs uppercase mb-12">
          10 • TẦM NHÌN PHÁT TRIỂN
        </p>
        
        <p 
          ref={line1Ref}
          className="text-2xl sm:text-3xl md:text-5xl font-medium text-slate-400 tracking-tight leading-relaxed mb-6 font-heading"
        >
          Chúng ta không hướng đến việc tạo ra nhiều sản phẩm hơn.
        </p>
        
        <p 
          ref={line2Ref}
          className="text-3xl sm:text-4xl md:text-6xl font-black text-white tracking-tight leading-snug font-heading"
        >
          Chúng ta hướng đến việc tạo ra những sản phẩm{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent relative inline-block">
            TỐT HƠN.
          </span>
        </p>
      </div>
    </section>
  );
}
