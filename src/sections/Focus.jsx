import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import GlassCard from '../components/GlassCard';
import { Monitor, Layers, Smartphone, GitMerge, Users, Compass } from 'lucide-react';

const focusData = [
  { id: 1, title: "Web Trading Redesign", desc: "Tái cấu trúc và thiết kế lại trải nghiệm giao dịch trên nền tảng Web, hướng đến sự hiện đại, trực quan và hiệu quả hơn.", icon: Monitor },
  { id: 2, title: "Design System V2", desc: "Chuẩn hóa hệ thống thiết kế, nâng cao tính nhất quán và tăng tốc quá trình thiết kế, phát triển sản phẩm.", icon: Layers },
  { id: 3, title: "Nâng cấp trải nghiệm iDragon", desc: "Liên tục cải tiến giao diện và trải nghiệm sử dụng, mang đến sự thuận tiện và mượt mà hơn cho người dùng.", icon: Smartphone },
  { id: 4, title: "Chuẩn hóa quy trình phối hợp", desc: "Xây dựng quy trình cộng tác xuyên suốt giữa BA, Design, Dev, QA và Stakeholder nhằm nâng cao chất lượng sản phẩm.", icon: GitMerge },
  { id: 5, title: "Phát triển đội ngũ UX/UI", desc: "Nâng cao tư duy Product Design, phát triển năng lực chuyên môn và thúc đẩy văn hóa học hỏi, chia sẻ trong đội ngũ.", icon: Users },
  { id: 6, title: "Đồng hành cùng các phòng ban", desc: "Hỗ trợ Nhân sự, Marketing và các đơn vị liên quan trong hoạt động truyền thông, tuyển dụng và phát triển sản phẩm.", icon: Compass }
];

export default function Focus({ isActive }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isActive) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(".focus-header", 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, duration: 0.8 }
      );
      gsap.fromTo(".focus-card", 
        { opacity: 0, y: 30 }, 
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, delay: 0.2 }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [isActive]);

  return (
    <section 
      ref={containerRef}
      className="min-h-screen flex flex-col justify-start pt-28 pb-16 px-6 md:px-16 max-w-7xl mx-auto w-full"
    >
      <div className="text-center mb-12 focus-header">
        <span className="text-primary tracking-widest font-bold text-xs uppercase">
          03 • Trọng tâm 6 tháng đầu năm 2026
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-3 mb-4 font-heading">
          Định hướng hoạt động
        </h2>
        <p className="text-sm md:text-base text-slate-400 max-w-2xl mx-auto">
          Trọng tâm này là nền tảng cho toàn bộ hoạt động của team UX/UI nói chung
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {focusData.map((item) => {
          const Icon = item.icon;
          return (
            <GlassCard 
              key={item.id} 
              className="focus-card flex flex-col items-start p-6 md:p-8 min-h-[180px] border border-white/5 transition-all duration-300"
            >
              <div className="p-3 bg-primary/10 rounded-2xl border border-primary/20 text-primary mb-5">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-white mb-2 font-heading">
                {item.title}
              </h3>
              <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-sans">
                {item.desc}
              </p>
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
}
