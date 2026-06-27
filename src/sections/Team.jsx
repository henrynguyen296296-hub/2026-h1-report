import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import GlassCard from '../components/GlassCard';
import { ThumbsUp, ArrowUpRight, Check, Award } from 'lucide-react';

const strengths = [
  { id: 1, title: "Product Thinking", desc: "Đội ngũ không chỉ vẽ giao diện mà tư duy dưới góc độ vòng đời sản phẩm và giá trị kinh doanh." },
  { id: 2, title: "Tính chủ động", desc: "Tự đề xuất các phương án cải tiến thiết kế mà không đợi yêu cầu từ các phòng ban khác." },
  { id: 3, title: "Tinh thần hỗ trợ", desc: "Tương tác nội bộ xuất sắc, sẵn sàng chia sẻ gánh nặng công việc để đảm bảo deadline chung." }
];

const growthAreas = [
  { id: 1, title: "UX Research chuyên sâu", desc: "Tăng cường nghiên cứu người dùng, phân tích thị trường và đối thủ để đưa ra quyết định thiết kế dựa trên insight." },
  { id: 2, title: "Nâng cao năng lực đa nhiệm", desc: "Rèn luyện khả năng quản lý nhiều dự án song song, xác định mức độ ưu tiên và xử lý công việc hiệu quả." },
  { id: 3, title: "Quản lý thời gian & công việc", desc: "Xây dựng kỹ năng lập kế hoạch, phân bổ thời gian và quản lý task hợp lý nhằm đảm bảo tiến độ và chất lượng." }
];

export default function Team({ isActive }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isActive) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(".team-header",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 }
      );
      gsap.fromTo(".team-col-left",
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.8, delay: 0.2 }
      );
      gsap.fromTo(".team-col-right",
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 0.8, delay: 0.2 }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [isActive]);

  return (
    <section
      ref={containerRef}
      className="min-h-screen flex flex-col justify-start pt-28 pb-16 px-6 md:px-16 max-w-7xl mx-auto w-full"
    >
      <div className="text-center mb-12 team-header">
        <span className="text-primary tracking-widest font-bold text-xs uppercase">
          08 • ĐỘI NGŨ THIẾT KẾ
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-3 mb-4 font-heading">
          Nội lực & Phát triển
        </h2>
        <p className="text-sm md:text-base text-slate-400 max-w-xl mx-auto">
          Phân tích trung thực năng lực hiện tại của đội ngũ UI/UX Design.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto w-full">
        {/* Left Column: Strengths */}
        <div className="team-col-left">
          <GlassCard className="h-full border-t-4 border-t-primary p-6 md:p-8 flex flex-col min-h-[380px] bg-primary/[0.01]">
            <div className="flex items-center space-x-3 mb-6 pb-2 border-b border-white/5">
              <ThumbsUp className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-bold text-white font-heading">
                Điểm mạnh cốt lõi
              </h3>
            </div>

            <div className="space-y-6">
              {strengths.map((item) => (
                <div key={item.id} className="flex items-start space-x-3">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5 text-primary">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-sm md:text-base font-bold text-slate-200 mb-1 font-heading">
                      {item.title}
                    </h4>
                    <p className="text-xs md:text-sm text-slate-400 font-sans leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Right Column: Growth areas */}
        <div className="team-col-right">
          <GlassCard className="h-full border-t-4 border-t-accent p-6 md:p-8 flex flex-col min-h-[380px] bg-accent/[0.01]">
            <div className="flex items-center space-x-3 mb-6 pb-2 border-b border-white/5">
              <ArrowUpRight className="w-5 h-5 text-accent" />
              <h3 className="text-xl font-bold text-white font-heading">
                Tiếp tục hoàn thiện
              </h3>
            </div>

            <div className="space-y-6">
              {growthAreas.map((item) => (
                <div key={item.id} className="flex items-start space-x-3">
                  <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5 text-accent">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-sm md:text-base font-bold text-slate-200 mb-1 font-heading">
                      {item.title}
                    </h4>
                    <p className="text-xs md:text-sm text-slate-400 font-sans leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
