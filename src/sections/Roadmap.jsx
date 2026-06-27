import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import GlassCard from '../components/GlassCard';
import { Box, Wrench, Heart, Award } from 'lucide-react';

const roadmapData = [
  {
    id: 1,
    title: "Product (Sản phẩm)",
    desc: "Tập trung hoàn thiện trải nghiệm Web Trading, nâng cao hiệu quả giao dịch và cải tiến ứng dụng iDragon hướng tới dấu mốc 20 năm thành lập Rồng Việt.",
    icon: Box,
    items: ["Web Trading", "Design System"]
  },
  {
    id: 2,
    title: "Process (Quy trình)",
    desc: "Chuẩn hóa hoạt động Discovery giai đoạn đầu và giám sát chặt chẽ hoạt động Design QA trước khi release.",
    icon: Wrench,
    items: ["Discovery", "Design QA"]
  },
  {
    id: 3,
    title: "People (Đội ngũ)",
    desc: "Thúc đẩy các chương trình nghiên cứu người dùng UX Research thực chiến và ứng dụng trí tuệ nhân tạo (AI) vào quy trình.",
    icon: Heart,
    items: ["UX Research", "AI Integration"]
  },
  {
    id: 4,
    title: "Leadership (Dẫn dắt)",
    desc: "Tăng cường năng lực lập kế hoạch chiến lược và đồng hành dẫn dắt nâng cao chuyên môn cho từng cá nhân trong team.",
    icon: Award,
    items: ["Coaching", "Strategic Planning"]
  }
];

export default function Roadmap({ isActive }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isActive) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(".roadmap-header",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 }
      );
      gsap.fromTo(".roadmap-card",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, delay: 0.2 }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [isActive]);

  return (
    <section
      ref={containerRef}
      className="min-h-screen flex flex-col justify-start pt-28 pb-16 px-6 md:px-16 max-w-7xl mx-auto w-full"
    >
      <div className="text-center mb-12 roadmap-header">
        <span className="text-primary tracking-widest font-bold text-xs uppercase">
          09 • CHIẾN LƯỢC 6 THÁNG CUỐI NĂM 2026
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-3 mb-4 font-heading">
          Bốn trụ cột phát triển
        </h2>
        <p className="text-sm md:text-base text-slate-400 max-w-xl mx-auto">
          Xác định mục tiêu, nâng cao năng lực và mở rộng giá trị của Team UX/UI.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {roadmapData.map((item) => {
          const Icon = item.icon;
          return (
            <GlassCard
              key={item.id}
              className="roadmap-card flex flex-col justify-between p-6 min-h-[300px] border border-white/5 relative overflow-hidden group hover:border-primary/30"
            >
              <div>
                <div className="p-3 bg-primary/10 rounded-2xl border border-primary/20 text-primary mb-5 w-fit group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 font-heading leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-sans mb-6">
                  {item.desc}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {item.items.map((sub, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] md:text-xs font-bold text-slate-300 bg-white/5 border border-white/10 px-2 py-0.5 rounded-md font-heading uppercase tracking-wide"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
}
