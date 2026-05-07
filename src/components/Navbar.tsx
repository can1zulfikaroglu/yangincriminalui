import React from 'react';
import { APP_CONFIG } from '../constants';
import Button from './Button';
import { FaWhatsapp } from 'react-icons/fa';
import Logo from '../assets/logonavbar.png';
import { useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  return (
    <nav className="relative w-full overflow-hidden" style={{ background: '#1a0a08' }}>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(255,255,255,0.012) 0px, rgba(255,255,255,0.012) 1px, transparent 1px, transparent 60px)',
        }}
      />
      <div className="relative flex items-center gap-0 px-8" style={{ height: 64 }}>
        <a href="/" className="flex flex-shrink-0 items-center gap-2.5 no-underline">
          <img src={Logo} alt="Logo" className="flex items-center justify-center" style={{ width: 120, height: 55 }} />
        </a>
        <div className="mx-8 flex-shrink-0" style={{ width: 1, height: 20, background: 'rgba(255,255,255,0.12)' }} />
        <div className="hidden md:flex flex-1 items-center">
          {APP_CONFIG.NAV_ITEMS.MAIN_MENU.map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              onClick={() => navigate(item.path)}
            >
              {item.title}
            </Button>
          ))}
        </div>
        <div className="ml-auto flex flex-shrink-0 items-center gap-3">
           {APP_CONFIG.NAV_ITEMS.MAIN_MENU2.map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              onClick={() => navigate(item.path)}
            >
              {item.title}
            </Button>
          ))}

          {/* Whatsapp dış link olduğu için window.open kullanıyoruz */}
          <Button
            variant="primary"
            className="flex items-center gap-2"
            onClick={() => window.open('https://wa.me/905532845411', '_blank', 'noopener,noreferrer')}
          >
            <FaWhatsapp size={18} />
            Whatsapp İletişim Hattı
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;