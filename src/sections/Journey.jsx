import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import GlassCard from '../components/GlassCard';

const monthsData = [
  { id: 1, month: "Tháng 1", title: "Khởi động & Lên kế hoạch", desc: "Xác định mục tiêu, khảo sát hiện trạng sản phẩm và thiết lập định hướng thiết kế mới." },
  { id: 2, month: "Tháng 2", title: "Tái cấu trúc & Phác thảo", desc: "Khởi động dự án Web Trading Redesign và rà soát trải nghiệm hiện tại của ứng dụng iDragon." },
  { id: 3, month: "Tháng 3", title: "Nghiên cứu & Thiết kế", desc: "Tập trung nghiên cứu người dùng, xây dựng cấu trúc nền tảng cho bộ thư viện Design System." },
  { id: 4, month: "Tháng 4", title: "Phát hành Design System V2", desc: "Đồng bộ hóa thư viện UI/UX và chuẩn hóa quy trình Design QA để kiểm soát chất lượng đầu ra." },
  { id: 5, month: "Tháng 5", title: "Nâng cấp & Thử nghiệm", desc: "Tích hợp giao diện mới vào iDragon, tối ưu hóa các luồng giao dịch tài chính phức tạp." },
  { id: 6, month: "Tháng 6", title: "Đo lường, đồng hành & truyền cảm hứng", desc: "Đánh giá kết quả, hỗ trợ đội ngũ và lan tỏa động lực cho chặng đường tiếp theo" }
];

export default function Journey({ isActive }) {
  const [activeNode, setActiveNode] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isActive) return;

    const ctx = gsap.context(() => {
      // Fade in animations
      gsap.fromTo(".timeline-title", 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, duration: 0.8 }
      );
      gsap.fromTo(".timeline-nodes", 
        { opacity: 0 }, 
        { opacity: 1, duration: 1.0, delay: 0.2 }
      );
      gsap.fromTo(".timeline-card", 
        { opacity: 0, scale: 0.95 }, 
        { opacity: 1, scale: 1, duration: 0.6, delay: 0.4 }
      );
    }, containerRef);

    // Auto-advance active node every 8 seconds for interactive feel
    const interval = setInterval(() => {
      setActiveNode((prev) => (prev + 1) % monthsData.length);
    }, 8000);

    return () => {
      ctx.revert();
      clearInterval(interval);
    };
  }, [isActive]);

  return (
    <section 
      ref={containerRef}
      className="min-h-screen flex flex-col justify-start pt-28 pb-16 px-6 md:px-16 max-w-7xl mx-auto w-full"
    >
      <div className="text-center mb-10 timeline-title">
        <span className="text-primary tracking-widest font-bold text-xs uppercase">
          02 • HÀNH TRÌNH
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-3 mb-4 font-heading">
          Nền tảng vững chắc
        </h2>
        <p className="text-sm md:text-base text-slate-400 max-w-3xl mx-auto leading-relaxed">
          Sáu tháng đầu năm không chỉ là khoảng thời gian hoàn thành các dự án, mà còn là hành trình xây dựng nền tảng, hoàn thiện quy trình và trưởng thành của đội ngũ.
        </p>
      </div>

      {/* Horizontal Timeline Track */}
      <div className="relative w-full flex flex-col items-center justify-center timeline-nodes mb-12">
        {/* Connection line */}
        <div className="absolute top-6 left-[10%] right-[10%] h-[2px] bg-white/10 hidden md:block">
          <div 
            className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500 ease-out" 
            style={{ width: `${(activeNode / (monthsData.length - 1)) * 100}%` }}
          />
        </div>

        {/* Nodes */}
        <div className="flex flex-col md:flex-row justify-between w-full md:px-10 gap-4 md:gap-0 z-10">
          {monthsData.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setActiveNode(index)}
              className="flex md:flex-col items-center md:text-center group focus:outline-none cursor-pointer bg-transparent border-0 p-0"
            >
              <div 
                className={`w-12 h-12 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 border-2 font-heading ${
                  activeNode === index 
                    ? 'bg-primary border-primary text-white scale-110 shadow-[0_0_15px_rgba(0,165,76,0.5)]' 
                    : 'bg-brandbg/80 border-white/20 text-slate-400 group-hover:border-primary group-hover:text-primary'
                }`}
              >
                0{item.id}
              </div>
              <span 
                className={`ml-4 md:ml-0 md:mt-3 text-sm font-semibold transition-colors duration-200 font-sans ${
                  activeNode === index ? 'text-white font-bold' : 'text-slate-400 group-hover:text-slate-200'
                }`}
              >
                {item.month}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Detailed Card for Active Node */}
      <div className="w-full max-w-3xl mx-auto timeline-card">
        <GlassCard className="border-l-4 border-l-primary p-8 md:p-10 flex flex-col justify-center min-h-[160px]">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xl md:text-2xl font-bold text-white font-heading">
              {monthsData[activeNode].title}
            </h3>
            <span className="text-primary font-bold text-sm bg-primary/10 px-3 py-1 rounded-full font-heading uppercase tracking-wider">
              {monthsData[activeNode].month}
            </span>
          </div>
          <p className="text-sm md:text-base text-slate-300 leading-relaxed font-sans">
            {monthsData[activeNode].desc}
          </p>
        </GlassCard>
        
        {/* Bottom Message */}
        <p className="text-center text-xs md:text-sm text-slate-500 italic mt-8 tracking-wide">
          "Mỗi tháng đều để lại một dấu ấn và mỗi dấu ấn đều góp phần tạo nên chặng đường phía trước."
        </p>
      </div>
    </section>
  );
}
