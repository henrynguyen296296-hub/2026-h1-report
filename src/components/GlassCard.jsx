export default function GlassCard({ children, className = "" }) {
  return (
    <div className={`glass-effect glass-effect-hover p-8 rounded-[24px] backdrop-blur-lg ${className}`}>
      {children}
    </div>
  );
}
