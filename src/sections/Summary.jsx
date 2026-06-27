import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import GlassCard from '../components/GlassCard';
import { Award, ShieldAlert, Cpu, CheckCircle } from 'lucide-react';

const achievementsData = [
  {
    id: 1,
    title: "Sản phẩm",
    icon: Cpu,
    items: [
      { name: "Web Trading", desc: "Tái cấu trúc trải nghiệm giao dịch trên nền tảng Web theo hướng hiện đại, trực quan và hiệu quả hơn." },
      { name: "iDragon", desc: "Liên tục cải tiến trải nghiệm trên ứng dụng, tối ưu các tính năng cốt lõi và hành trình người dùng." },
      { name: "Hệ sinh thái số", desc: "Đồng hành xây dựng và cải tiến các sản phẩm, hệ thống số phục vụ hoạt động trong doanh nghiệp." }
    ]
  },
  {
    id: 2,
    title: "Quy trình",
    icon: Award,
    items: [
      { name: "Design Review", desc: "Chuẩn hóa hoạt động phản biện thiết kế nhằm nâng cao chất lượng và tính nhất quán." },
      { name: "Design QA", desc: "Thiết lập quy trình kiểm tra giao diện trước khi phát hành, giảm sai lệch giữa thiết kế và sản phẩm thực tế." },
      { name: "Cộng tác liên phòng ban", desc: "Tăng cường phối hợp giữa BA, PO, Developer, QA và Stakeholder trong suốt vòng đời sản phẩm." }
    ]
  },
  {
    id: 3,
    title: "Đội ngũ",
    icon: ShieldAlert,
    items: [
      { name: "Product Thinking", desc: "Chuyển dịch tư duy từ thiết kế giao diện sang giải quyết bài toán sản phẩm và người dùng." },
      { name: "Learning & Sharing", desc: "Duy trì văn hóa học hỏi, chia sẻ kiến thức và phản biện thiết kế trong đội ngũ." },
      { name: "AI & Công nghệ mới", desc: "Nghiên cứu, ứng dụng AI và các công nghệ mới nhằm nâng cao năng suất và chất lượng thiết kế." }
    ]
  }
];

export default function Summary({ isActive }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isActive) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(".summary-header", 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, duration: 0.8 }
      );
      gsap.fromTo(".summary-card", 
        { opacity: 0, y: 30 }, 
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.15, delay: 0.2 }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [isActive]);

  return (
    <section 
      ref={containerRef}
      className="min-h-screen flex flex-col justify-start pt-28 pb-16 px-6 md:px-16 max-w-7xl mx-auto w-full"
    >
      <div className="text-center mb-12 summary-header">
        <span className="text-primary tracking-widest font-bold text-xs uppercase">
          04 • THÀNH QUẢ NỔI BẬT
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-3 mb-4 font-heading">
          Giá trị mang lại
        </h2>
        <p className="text-sm md:text-base text-slate-400 max-w-xl mx-auto">
          Những dấu ấn đậm nét về Sản phẩm, Quy trình và Đội ngũ UX/UI Design
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {achievementsData.map((category) => {
          const Icon = category.icon;
          return (
            <GlassCard 
              key={category.id} 
              className="summary-card flex flex-col p-6 md:p-8 min-h-[400px] border border-white/5 relative overflow-hidden"
            >
              <div className="flex items-center space-x-4 mb-6 pb-4 border-b border-white/10">
                <div className="p-2.5 bg-primary/10 rounded-xl text-primary border border-primary/20">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-white font-heading">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-6 flex-grow">
                {category.items.map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-3">
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="text-sm md:text-base font-bold text-slate-200 mb-1 font-heading">
                        {item.name}
                      </h4>
                      <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-sans">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
}
