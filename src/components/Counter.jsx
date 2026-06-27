import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Counter({ target, duration = 1.5, suffix = "", isActive = false }) {
  const elementRef = useRef(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    // Reset to 0 when slide is not active
    if (!isActive) {
      el.textContent = "0" + suffix;
      return;
    }

    const obj = { val: 0 };
    
    const anim = gsap.to(obj, {
      val: target,
      duration: duration,
      ease: 'power2.out',
      onUpdate: () => {
        if (el) {
          el.textContent = Math.ceil(obj.val) + suffix;
        }
      }
    });

    return () => {
      anim.kill();
    };
  }, [target, duration, suffix, isActive]);

  return (
    <span ref={elementRef} className="tabular-nums font-bold text-primary font-sans">
      0{suffix}
    </span>
  );
}
