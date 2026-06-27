import GlassCard from '../components/GlassCard';
import Counter from '../components/Counter';

const summaryData = [
  { id: 1, target: 12, label: "Dự án triển khai", suffix: "" },
  { id: 2, target: 31, label: "Tính năng phát triển", suffix: "" },
  { id: 3, target: 6, label: "Chương trình trọng điểm", suffix: "" },
  { id: 4, target: 95, label: "Phiên Review & Design QA", suffix: "" },
  { id: 5, target: 4, label: "Luồng phối hợp liên phòng", suffix: "" },
  { id: 6, target: 100, label: "Mục tiêu cho H2", suffix: "%" }
];

export default function Summary() {
  return (
    <section id="summary" className="py-24 px-6 md:px-16 max-w-7xl mx-auto relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="text-center mb-16">
        <span className="text-primary tracking-widest font-bold text-xs uppercase">
          TỔNG QUAN
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-3 mb-4 font-heading">
          Bức tranh 6 tháng đầu năm
        </h2>
        <p className="text-sm md:text-base text-slate-400 max-w-xl mx-auto">
          Những con số nổi bật mở đầu cho hành trình nhìn lại H1/2026.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {summaryData.map((item) => (
          <GlassCard key={item.id} className="flex flex-col justify-between items-start min-h-[160px]">
            <div className="text-4xl md:text-5xl font-black mb-3">
              <Counter target={item.target} suffix={item.suffix} />
            </div>
            <div className="text-slate-300 font-medium text-sm md:text-base">
              {item.label}
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
