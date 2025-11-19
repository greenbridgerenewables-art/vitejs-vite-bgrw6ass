import React from 'react';

interface SectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export const Section: React.FC<SectionProps> = ({ title, children, className = '' }) => {
  return (
    <div className={`bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-6 break-inside-avoid ${className}`}>
      <div className="bg-slate-100 px-6 py-3 border-b border-slate-200">
        <h2 className="text-lg font-bold text-slate-800 uppercase tracking-wide">{title}</h2>
      </div>
      <div className="p-6">
        {children}
      </div>
    </div>
  );
};