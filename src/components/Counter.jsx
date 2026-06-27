import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function Counter({ target, duration = 1.5, suffix = "" }) {
  const elementRef = useRef(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const obj = { val: 0 };
    
    const anim = gsap.to(obj, {
      val: target,
      duration: duration,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 90%', // Triggers slightly before element enters center viewport
        toggleActions: 'play none none none',
      },
      onUpdate: () => {
        if (el) {
          el.textContent = Math.ceil(obj.val) + suffix;
        }
      }
    });

    return () => {
      anim.kill();
      if (anim.scrollTrigger) {
        anim.scrollTrigger.kill();
      }
    };
  }, [target, duration, suffix]);

  return (
    <span ref={elementRef} className="tabular-nums font-bold text-primary font-sans">
      0{suffix}
    </span>
  );
}
