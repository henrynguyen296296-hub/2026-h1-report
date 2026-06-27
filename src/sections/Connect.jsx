import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import GlassCard from '../components/GlassCard';
import { ArrowRight, HelpCircle, Users, Link2, Target } from 'lucide-react';

export default function Connect({ isActive }) {
  const [modelType, setModelType] = useState('current'); // 'current' or 'new'
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isActive) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(".connect-header",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 }
      );
      gsap.fromTo(".connect-toggle",
        { opacity: 0 },
        { opacity: 1, duration: 0.6, delay: 0.2 }
      );
      gsap.fromTo(".connect-stage",
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.8, delay: 0.3 }
      );
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, [isActive]);

  return (
    <section
      ref={containerRef}
      className="min-h-screen flex flex-col justify-start pt-28 pb-16 px-6 md:px-16 max-w-7xl mx-auto w-full"
    >
      <div className="text-center mb-10 connect-header">
        <span className="text-primary tracking-widest font-bold text-xs uppercase">
          07 • KẾT NỐI & HỢP TÁC
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-6 mb-4 font-heading">
          Mô hình phối hợp
        </h2>
        <p className="text-sm md:text-base text-slate-400 max-w-xl mx-auto">
          Tái thiết lập cơ chế tương tác liên phòng ban nhằm đưa sản phẩm tới đích nhanh nhất.
        </p>
      </div>

      {/* Model toggle buttons */}
      <div className="flex justify-center mb-12 connect-toggle">
        <div className="bg-white/5 border border-white/10 rounded-full p-1 flex space-x-1">
          <button
            onClick={() => setModelType('current')}
            className={`px-6 py-2 rounded-full text-xs md:text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer ${modelType === 'current'
              ? 'bg-accent/20 text-accent font-bold shadow-[0_0_10px_rgba(219,171,39,0.2)] border border-accent/30'
              : 'text-slate-400 hover:text-white'
              }`}
          >
            Mô hình Hiện tại
          </button>
          <button
            onClick={() => setModelType('new')}
            className={`px-6 py-2 rounded-full text-xs md:text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer ${modelType === 'new'
              ? 'bg-primary/20 text-primary font-bold shadow-[0_0_10px_rgba(0,165,76,0.2)] border border-primary/30'
              : 'text-slate-400 hover:text-white'
              }`}
          >
            Định hướng mới
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto w-full connect-stage">
        {/* Left Column: Visual description */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          {modelType === 'current' ? (
            <div className="space-y-4">
              <span className="text-xs font-bold  text-accent font-heading uppercase tracking-widest bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                Mô hình tuần tự (Waterfall)
              </span>
              <h3 className="text-2xl font-bold mt-3 text-white font-heading">
                Phối hợp kiểu cũ
              </h3>
              <p className="text-sm md:text-base text-slate-400 leading-relaxed font-sans">
                Thông tin được bàn giao tuần tự từ bộ phận này sang bộ phận khác. Sự thiếu kết nối trực tiếp tạo ra nhiều hiểu lầm, kéo dài thời gian phát triển và dẫn đến tỉ lệ sửa đổi rất cao ở giai đoạn cuối.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <span className="text-xs font-bold text-primary font-heading uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                Mô hình Hội tụ (Co-creation)
              </span>
              <h3 className="text-2xl font-bold mt-3 text-white font-heading">
                Đồng hành xuyên suốt
              </h3>
              <p className="text-sm md:text-base text-slate-400 leading-relaxed font-sans">
                Đặt Stakeholder ở trung tâm. Tất cả các vai trò BA, Design, Dev, QA thiết lập kết nối đa chiều, đồng hành phản biện lẫn nhau ngay từ khâu ý tưởng. Rút ngắn 50% thời gian duyệt và đồng bộ sản phẩm thực tế.
              </p>
            </div>
          )}
        </div>

        {/* Right Column: Dynamic SVG Schema */}
        <div className="lg:col-span-7 flex justify-center items-center relative min-h-[320px] md:min-h-[400px]">
          {modelType === 'current' ? (
            /* Current waterfall visualization */
            <div className="flex flex-col space-y-4 items-center w-full max-w-sm">
              {['BA', 'Design', 'Dev', 'QA', 'Stakeholder'].map((node, index, arr) => (
                <div key={node} className="flex flex-col items-center w-full">
                  <div className="glass-effect border-white/10 px-6 py-2.5 rounded-xl w-48 text-center text-sm font-bold text-slate-300 font-heading tracking-wide">
                    {node}
                  </div>
                  {index < arr.length - 1 && (
                    <div className="w-[1px] h-6 border-l border-dashed border-slate-500 my-1 animate-pulse"></div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            /* New orbital visualization */
            <div className="relative w-72 h-72 md:w-80 md:h-80 flex items-center justify-center">
              {/* Stakeholder Center */}
              <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-primary/10 border-2 border-primary flex flex-col items-center justify-center text-center shadow-[0_0_25px_rgba(0,165,76,0.3)] z-20 animate-pulse">
                <Target className="w-5 h-5 text-primary mb-1" />
                <span className="text-xs md:text-sm font-black text-white font-heading uppercase tracking-wider leading-none">
                  Stakeholder
                </span>
              </div>

              {/* Orbital connections */}
              <div className="absolute inset-0 rounded-full border border-white/5 border-dashed pointer-events-none"></div>

              {/* BA Node */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 glass-effect border-primary/30 w-16 h-16 rounded-full flex flex-col items-center justify-center z-10">
                <span className="text-xs font-black text-primary font-heading">BA</span>
              </div>

              {/* Design Node */}
              <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 glass-effect border-primary/30 w-16 h-16 rounded-full flex flex-col items-center justify-center z-10">
                <span className="text-xs font-black text-primary font-heading">Design</span>
              </div>

              {/* Dev Node */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 glass-effect border-primary/30 w-16 h-16 rounded-full flex flex-col items-center justify-center z-10">
                <span className="text-xs font-black text-primary font-heading">Dev</span>
              </div>

              {/* QA Node */}
              <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 glass-effect border-primary/30 w-16 h-16 rounded-full flex flex-col items-center justify-center z-10">
                <span className="text-xs font-black text-primary font-heading">QA</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
