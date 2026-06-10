import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useLocation } from 'react-router-dom';
import { APP_CONFIG } from '../constants';

type TabType = 'gizlilik' | 'kullanimsartlari' | 'cerezpolitikasi';

interface LegalSection {
  heading: string;
  text: string;
}

interface LegalDataRaw {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  slug: string;
  sections: LegalSection[];
}

const legalData = APP_CONFIG.LEGAL_DATA as LegalDataRaw[];

const PrivacyPolicy: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('gizlilik');
  const location = useLocation();

  useEffect(() => {
    const hash = location.hash.replace('#', '') as TabType;
    
    if (hash === 'gizlilik' || hash === 'kullanimsartlari' || hash === 'cerezpolitikasi') {
      setActiveTab(hash);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.hash]);
  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    window.history.pushState(null, '', `#${tab}`);
  };
  const currentData = legalData.find((item) => item.slug === activeTab);
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans antialiased selection:bg-red-500 selection:text-white">
      <Navbar />
      
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-12 md:py-16">
        <div className="mb-10 w-full flex flex-col">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-center">
            <span className="text-red-600">Yasal Mevzuat</span>
          </h1>
          <p className="mt-4 text-gray-500 text-sm md:text-base leading-relaxed text-left w-full">
            Yangın Kriminal veri platformu yasal haklarınızı korur. Platform kuralları, çerez yönetimi ve veri güvenliği politikalarımızı aşağıdan inceleyebilirsiniz.
          </p>
        </div>
        <div className="flex border-b border-gray-200 mb-8 bg-white rounded-t-xl shadow-sm overflow-hidden p-1">
          <button
            onClick={() => handleTabChange('gizlilik')}
            className={`flex-1 py-4 text-center font-semibold text-sm transition-all duration-200 rounded-lg ${
              activeTab === 'gizlilik'
                ? 'bg-red-50 text-red-600 border-b-2 border-red-600 shadow-sm'
                : 'text-gray-500 hover:text-red-600 hover:bg-gray-50'
            }`}
          >
            Gizlilik & KVKK
          </button>
          <button
            onClick={() => handleTabChange('kullanimsartlari')}
            className={`flex-1 py-4 text-center font-semibold text-sm transition-all duration-200 rounded-lg ${
              activeTab === 'kullanimsartlari'
                ? 'bg-red-50 text-red-600 border-b-2 border-red-600 shadow-sm'
                : 'text-gray-500 hover:text-red-600 hover:bg-gray-50'
            }`}
          >
            Kullanım Şartları
          </button>
          <button
            onClick={() => handleTabChange('cerezpolitikasi')}
            className={`flex-1 py-4 text-center font-semibold text-sm transition-all duration-200 rounded-lg ${
              activeTab === 'cerezpolitikasi'
                ? 'bg-red-50 text-red-600 border-b-2 border-red-600 shadow-sm'
                : 'text-gray-500 hover:text-red-600 hover:bg-gray-50'
            }`}
          >
            Çerez Politikası
          </button>
        </div>
        <div className="bg-white rounded-b-xl rounded-t-none md:rounded-xl shadow-md border border-gray-100 p-6 md:p-10 transition-all duration-300">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center border-b border-gray-100 pb-4 mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-gray-800">
              {currentData?.title}
            </h2>
            <span className="text-xs font-medium text-gray-400 mt-2 md:mt-0 bg-gray-100 px-3 py-1 rounded-full w-fit">
              Son Güncelleme: Güncel
            </span>
          </div>
          <div className="space-y-6">
            {currentData?.sections.map((item, index) => (
              <section key={index} className="group">
                <h3 className="text-base md:text-lg font-semibold text-gray-900 group-hover:text-red-600 transition-colors duration-200 mb-2">
                  {item.heading}
                </h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed text-justify">
                  {item.text}
                </p>
              </section>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-gray-100 bg-red-50/50 p-4 rounded-lg flex items-start gap-3">
            <span className="text-red-600 font-bold text-lg leading-none">⚠️</span>
            <p className="text-xs text-red-800/80 leading-normal">
              Bu sayfada yer alan politikalar <strong>Yangın Kriminal UI</strong> altyapısının güncel veri işleme protokollerine uygun olarak düzenlenmiştir. Haklarınızla ilgili detaylı bilgi ve talepleriniz için iletişim formu üzerinden veri sorumlusuna ulaşabilirsiniz.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;