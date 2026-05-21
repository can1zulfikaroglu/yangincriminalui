import { useState, useEffect, useRef } from "react"; // useRef ve useEffect ekledik
import { useNavigate } from "react-router-dom";
import { FaWhatsapp, FaChevronDown, FaBars, FaTimes } from "react-icons/fa";
import { APP_CONFIG } from "../constants";
import Button from "./Button";
import Logo from '/assets/logonavbar.png';

function Navbar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [activeSubMenu, setActiveSubMenu] = useState<string | number | null>(null);
  const [desktopActiveMenu, setDesktopActiveMenu] = useState<string | number | null>(null);
  const navbarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navbarRef.current && !navbarRef.current.contains(event.target as Node)) {
        setDesktopActiveMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleSubMenu = (itemId: string | number) => {
    if (activeSubMenu === itemId) {
      setActiveSubMenu(null);
    } else {
      setActiveSubMenu(itemId);
    }
  };

  const handleDesktopMenuClick = (itemId: string | number, hasSubItems: boolean, path: string) => {
    if (hasSubItems) {
      setDesktopActiveMenu(desktopActiveMenu === itemId ? null : itemId);
    } else {
      setDesktopActiveMenu(null);
      navigate(path);
    }
  };

  const handleMobileNav = (path: string) => {
    setIsOpen(false);
    setActiveSubMenu(null);
    navigate(path);
  };

  return (
    <nav ref={navbarRef} className="relative w-full overflow-x-clip z-50" style={{ background: '#1a0a08' }}>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(255,255,255,0.012) 0px, rgba(255,255,255,0.012) 1px, transparent 1px, transparent 60px)',
        }}
      />
      <div className="relative flex items-center justify-between px-4 md:px-8" style={{ height: 64 }}>
        <div className="flex items-center gap-0 h-full flex-grow">
          <a href="/" className="flex flex-shrink-0 items-center gap-2.5 no-underline">
            <img src={Logo} alt="Logo" className="flex items-center justify-center" style={{ width: 120, height: 55 }} />
          </a>
          <div className="hidden md:block mx-8 flex-shrink-0" style={{ width: 1, height: 20, background: 'rgba(255,255,255,0.12)' }} />
          <div className="hidden md:flex items-center gap-1 h-full">
            {APP_CONFIG.NAV_ITEMS.MAIN_MENU.map((item) => {
              const hasSubItems = item.subItems && item.subItems.length > 0;
              const isDesktopOpen = desktopActiveMenu === item.id;
              return (
                <div
                  key={item.id}
                  className="relative group h-full flex items-center"
                  onMouseLeave={() => setDesktopActiveMenu(null)}
                >
                  <Button
                    variant="ghost"
                    onClick={() => handleDesktopMenuClick(item.id, !!hasSubItems, item.path)}
                  >
                    {item.title}
                    {hasSubItems && (
                      <FaChevronDown 
                        size={10} 
                        className={`text-gray-400 transition-transform duration-300 ml-1 ${
                          isDesktopOpen ? 'rotate-180' : 'group-hover:rotate-180'
                        }`} 
                      />
                    )}
                  </Button>
                  {hasSubItems && (
                    <div 
                      className={`absolute top-[60px] left-0 w-64 bg-[#1a0a08] border border-white/10 rounded-xl shadow-2xl p-2 transition-all duration-300 z-50 ${
                        isDesktopOpen 
                          ? 'opacity-100 pointer-events-auto translate-y-0' 
                          : 'opacity-0 pointer-events-none translate-y-2 group-hover:opacity-100 group-hover:pointer-events-auto group-hover:translate-y-0'
                      }`}
                    >
                      <div className="space-y-1">
                        {item.subItems?.map((subItem, index) => (
                          <button
                            key={index}
                            onClick={() => {
                              setDesktopActiveMenu(null);
                              navigate(subItem.path);
                            }}
                            className="w-full text-left px-4 py-2.5 text-sm font-medium text-gray-300 hover:text-white hover:bg-red-950/40 rounded-lg transition-all duration-200 block border-l-2 border-transparent hover:border-red-600 pl-3"
                          >
                            {subItem.title}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <div className="hidden md:flex flex-shrink-0 items-center justify-end h-full">
          <Button
            variant="primary"
            onClick={() => window.open('https://wa.me/905532845411', '_blank', 'noopener,noreferrer')}
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '8px', 
              height: '36px', 
              lineHeight: '1',
              whiteSpace: 'nowrap'
            }}
          >
            <FaWhatsapp size={18} style={{ display: 'inline-block', verticalAlign: 'middle' }} />
            <span style={{ display: 'inline-block', verticalAlign: 'middle' }}>Whatsapp İletişim Hattı</span>
          </Button>
        </div>
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-300 hover:text-white focus:outline-none p-2 transition-colors duration-200"
            aria-label="Menü"
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

      </div>
      <div 
        className={`md:hidden bg-[#1a0a08] border-t border-white/10 absolute left-0 w-full z-50 shadow-2xl transition-all duration-300 ease-in-out ${
          isOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <div className="px-4 py-4 space-y-2 flex flex-col">
          {APP_CONFIG.NAV_ITEMS.MAIN_MENU.map((item) => {
            const hasSubItems = item.subItems && item.subItems.length > 0;
            const isSubMenuOpen = activeSubMenu === item.id;

            return (
              <div key={item.id} className="w-full flex flex-col">
                <button
                  type="button"
                  onClick={() => hasSubItems ? toggleSubMenu(item.id) : handleMobileNav(item.path)}
                  className="w-full flex items-center justify-between px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-red-950/20 rounded-lg transition-all duration-200"
                >
                  <span>{item.title}</span>
                  {hasSubItems && (
                    <FaChevronDown 
                      size={12} 
                      className={`text-gray-400 transition-transform duration-300 ${isSubMenuOpen ? 'rotate-180' : ''}`} 
                    />
                  )}
                </button>
                {hasSubItems && (
                  <div 
                    className={`pl-4 overflow-hidden transition-all duration-300 space-y-1 mt-1 ${
                      isSubMenuOpen 
                        ? 'max-h-[400px] opacity-100 py-1 pointer-events-auto' 
                        : 'max-h-0 opacity-0 pointer-events-none'
                    }`}
                  >
                    {item.subItems?.map((subItem, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleMobileNav(subItem.path)}
                        className="w-full text-left px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-red-950/40 rounded-md block border-l-2 border-transparent hover:border-red-600 pl-3 transition-all duration-150"
                      >
                        {subItem.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          <div className="pt-4 border-t border-white/10 mt-2">
            <Button
              variant="primary"
              onClick={() => {
                setIsOpen(false);
                window.open('https://wa.me/905532845411', '_blank', 'noopener,noreferrer');
              }}
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                gap: '8px', 
                width: '100%',
                height: '40px',
              }}
            >
              <FaWhatsapp size={18} />
              <span>Whatsapp İletişim Hattı</span>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;