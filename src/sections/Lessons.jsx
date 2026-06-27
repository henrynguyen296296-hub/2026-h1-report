import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import GlassCard from '../components/GlassCard';
import { HelpCircle } from 'lucide-react';

const lessonsData = [
  { id: "01", title: "Requirement rõ ràng quyết định tiến độ", desc: "Mọi sự thay đổi về yêu cầu nghiệp vụ ở giai đoạn muộn đều nhân đôi thời gian chỉnh sửa của cả đội ngũ thiết kế lẫn phát triển." },
  { id: "02", title: "Thiết kế đẹp chưa đủ, cần đúng nhu cầu", desc: "Thẩm mỹ cao cấp chỉ thực sự phát huy giá trị khi giải quyết đúng bài toán pain point của người dùng." },
  { id: "03", title: "Design System cần được sử dụng thống nhất", desc: "Tính nhất quán của thương hiệu phụ thuộc hoàn toàn vào ý chí đồng bộ các UI components giữa thiết kế và đội ngũ phát triển front-end." },
  { id: "04", title: "Giao tiếp sớm giúp giảm rework", desc: "Tăng cường các buổi trao đổi giữa BA, Design, Dev, QA và Stakeholder ngay từ giai đoạn đầu nhằm phát hiện sớm rủi ro, thống nhất giải pháp." }
];

export default function Lessons({ isActive }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isActive) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(".lessons-header", 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, duration: 0.8 }
      );
      gsap.fromTo(".lesson-item", 
        { opacity: 0, x: -30 }, 
        { opacity: 1, x: 0, duration: 0.6, stagger: 0.12, delay: 0.2 }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [isActive]);

  return (
    <section 
      ref={containerRef}
      className="min-h-screen flex flex-col justify-start pt-28 pb-16 px-6 md:px-16 max-w-7xl mx-auto w-full"
    >
      <div className="text-center mb-12 lessons-header">
        <span className="text-primary tracking-widest font-bold text-xs uppercase">
          05 • BÀI HỌC KINH NGHIỆM
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-3 mb-4 font-heading">
          Đúc kết hành trình
        </h2>
        <p className="text-sm md:text-base text-slate-400 max-w-xl mx-auto">
          Những trải nghiệm quý giá được rút ra từ các dự án lớn trong nửa đầu năm 2026.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto w-full">
        {lessonsData.map((lesson) => (
          <GlassCard 
            key={lesson.id} 
            className="lesson-item flex items-start p-6 md:p-8 space-x-5 border border-white/5 relative overflow-hidden"
          >
            <div className="text-3xl md:text-4xl font-extrabold font-heading text-primary/30 tracking-tight">
              {lesson.id}
            </div>
            
            <div className="flex-grow">
              <h3 className="text-base md:text-lg font-bold text-white mb-2 font-heading leading-snug">
                {lesson.title}
              </h3>
              <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-sans">
                {lesson.desc}
              </p>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
