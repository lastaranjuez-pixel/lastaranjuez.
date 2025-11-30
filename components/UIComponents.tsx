import React from 'react';
import { Activity, ShieldCheck, Trophy, ArrowRight } from 'lucide-react';

export const SectionTitle: React.FC<{ title: string; subtitle?: string; align?: 'left' | 'center' }> = ({ title, subtitle, align = 'center' }) => (
  <div className={`mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`}>
    <h2 className="text-3xl md:text-5xl font-extrabold text-brand-blue mb-6 uppercase tracking-tight">
      {title}
    </h2>
    {subtitle && (
      <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto font-light leading-relaxed">
        {subtitle}
      </p>
    )}
    <div className={`h-1.5 w-20 bg-brand-orange mt-6 ${align === 'center' ? 'mx-auto' : ''} rounded-full opacity-80`}></div>
  </div>
);

export const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; text: string }> = ({ icon, title, text }) => (
  <div className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/60 hover:shadow-2xl hover:shadow-slate-300/60 transition-all duration-300 border border-slate-100 group">
    <div className="text-brand-orange mb-6 w-14 h-14 flex items-center justify-center bg-orange-50 rounded-2xl group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-brand-blue mb-3 group-hover:text-brand-orange transition-colors">{title}</h3>
    <p className="text-gray-500 leading-relaxed font-medium">{text}</p>
  </div>
);

export const Button: React.FC<{ onClick?: () => void; children: React.ReactNode; variant?: 'primary' | 'secondary' | 'outline'; disabled?: boolean }> = ({ onClick, children, variant = 'primary', disabled }) => {
  const baseStyles = "px-8 py-4 rounded-full font-bold transition-all duration-300 flex items-center justify-center gap-2 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none";
  
  const variants = {
    primary: "bg-brand-orange text-white hover:bg-orange-700 shadow-xl shadow-orange-900/20",
    secondary: "bg-brand-blue text-white hover:bg-slate-800 shadow-xl shadow-slate-900/20",
    outline: "border-2 border-brand-orange text-brand-orange hover:bg-orange-50"
  };

  return (
    <button onClick={onClick} disabled={disabled} className={`${baseStyles} ${variants[variant]}`}>
      {children}
    </button>
  );
};