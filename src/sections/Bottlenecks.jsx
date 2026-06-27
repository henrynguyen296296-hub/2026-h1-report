import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import GlassCard from '../components/GlassCard';
import { ArrowRight, AlertTriangle, Lightbulb } from 'lucide-react';

const bottlenecksData = [
  { id: 1, issue: "Requirement thay đổi", solution: "Thống nhất yêu cầu nghiệp vụ", desc: "Làm rõ và thống nhất phạm vi, yêu cầu nghiệp vụ trước khi triển khai thiết kế chi tiết." },
  { id: 2, issue: "Stakeholder tham gia muộn", solution: "Trao đổi liên phòng ban từ sớm", desc: "Trao đổi với các bên liên quan ngay từ giai đoạn đầu nhằm làm rõ yêu cầu và hạn chế thay đổi trong quá trình triển khai." },
  { id: 3, issue: "Review nhiều vòng", solution: "Rà soát thiết kế định kỳ", desc: "Thực hiện các buổi rà soát thiết kế theo từng giai đoạn để phát hiện sớm vấn đề và hạn chế chỉnh sửa nhiều lần." },
  { id: 4, issue: "Dev hiểu khác Design", solution: "Rà soát sản phẩm trước go-live", desc: "Designer phối hợp kiểm tra sản phẩm sau khi phát triển nhằm đảm bảo sản phẩm triển khai đúng với thiết kế trước khi go-live." }
];

export default function Bottlenecks({ isActive }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isActive) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(".bottlenecks-header", 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, duration: 0.8 }
      );
      gsap.fromTo(".bottleneck-row", 
        { opacity: 0, y: 15 }, 
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, delay: 0.2 }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [isActive]);

  return (
    <section 
      ref={containerRef}
      className="min-h-screen flex flex-col justify-start pt-28 pb-16 px-6 md:px-16 max-w-7xl mx-auto w-full"
    >
      <div className="text-center mb-10 bottlenecks-header">
        <span className="text-primary tracking-widest font-bold text-xs uppercase">
          06 • ĐIỂM NGHẼN & GIẢI PHÁP
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-3 mb-4 font-heading">
          Vượt qua thách thức
        </h2>
        <p className="text-sm md:text-base text-slate-400 max-w-xl mx-auto">
          Nhìn nhận thẳng thắn các khó khăn trong quy trình và giải pháp khắc phục triệt để.
        </p>
      </div>

      <div className="w-full max-w-4xl mx-auto overflow-hidden">
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-white/10 text-xs md:text-sm font-semibold tracking-wider text-slate-400 uppercase font-heading">
          <div className="col-span-5 flex items-center space-x-2">
            <AlertTriangle className="w-4 h-4 text-accent" />
            <span>Điểm nghẽn</span>
          </div>
          <div className="col-span-1"></div>
          <div className="col-span-6 flex items-center space-x-2">
            <Lightbulb className="w-4 h-4 text-primary" />
            <span>Giải pháp khắc phục</span>
          </div>
        </div>

        {/* Table Body */}
        <div className="divide-y divide-white/5">
          {bottlenecksData.map((item) => (
            <div 
              key={item.id} 
              className="bottleneck-row grid grid-cols-12 gap-4 items-center px-6 py-5 transition-all duration-300 hover:bg-white/[0.02]"
            >
              {/* Bottleneck column */}
              <div className="col-span-5 text-sm md:text-base font-semibold text-accent font-heading">
                {item.issue}
              </div>

              {/* Arrow transition */}
              <div className="col-span-1 flex justify-center text-slate-500">
                <ArrowRight className="w-4 h-4" />
              </div>

              {/* Solution column */}
              <div className="col-span-6">
                <span className="inline-block text-xs font-bold text-primary bg-primary/10 border border-primary/20 px-2.5 py-0.5 rounded-full mb-1 font-heading uppercase tracking-wide">
                  {item.solution}
                </span>
                <p className="text-xs md:text-sm text-slate-400 font-sans leading-relaxed mt-1">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
