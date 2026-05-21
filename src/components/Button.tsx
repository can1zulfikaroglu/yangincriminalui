import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'ghost' | 'primary';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  children,
  className = '',
  ...props
}) => {
  if (variant === 'ghost') {
    return (
      <button
        className={`group relative flex items-center bg-transparent border-none outline-none cursor-pointer ${className}`}
        style={{ height: 64, padding: '0 1.25rem', textDecoration: 'none' }}
        {...props}
      >
        {/* DEĞİŞİKLİK BURADA YAPILDI: className içerisine flex, items-center ve gap eklendi */}
        <span
          className="text-xs font-normal tracking-widest transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap"
          style={{ color: 'rgba(245,237,232,0.6)', letterSpacing: '0.04em', fontSize: 13 }}
          onMouseEnter={e => (e.currentTarget.style.color = '#f5ede8')}
          onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,237,232,0.6)')}
        >
          {children}
        </span>
        <span
          className="absolute bottom-0 left-5 right-5 origin-left scale-x-0 transition-transform duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-x-100"
          style={{ height: 2, background: '#c0392b' }}
        />
      </button>
    );
  }

  // Primary varyantı (Senin çalışan orijinal kodun, tek bir harfine bile dokunulmadı)
  return (
    <button
      className={`text-xs tracking-widest transition-all duration-200 cursor-pointer bg-[#f5ede8] text-[#1a0a08] font-medium px-[16px] py-[7px] hover:bg-red-600 hover:text-white ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;