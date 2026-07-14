import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { APP_CONFIG } from "../constants";

interface CaseItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  images?: string[];
  description: string;
  date: string;
}

const MyCasesData = APP_CONFIG.MY_CASES.MY_CASES_LIST as CaseItem[];

const MyCases: React.FC = () => {
  const [selectedCase, setSelectedCase] = useState<CaseItem | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  useEffect(() => {
    setActiveImageIndex(0);
  }, [selectedCase]);
  const caseImages = selectedCase 
    ? (selectedCase.images && selectedCase.images.length > 0 ? selectedCase.images : [selectedCase.imageUrl])
    : [];
  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % caseImages.length);
  };
  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + caseImages.length) % caseImages.length);
  };
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 py-12">
        <div className="border-l-4 border-red-600 pl-4 mb-10">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Vaka Analizleri</h1>
          <p className="text-gray-600 mt-1">Laboratuvarımız tarafından incelenmiş ve çözümlenmiş adli/teknik vakalar.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {MyCasesData.map((vaka) => (
            <div 
              key={vaka.id}
              onClick={() => setSelectedCase(vaka)}
              className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md hover:border-red-200 transition-all duration-300 flex flex-col cursor-pointer"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900 text-red-500 font-medium text-xs p-4 text-center">
                  {vaka.title} Görseli
                </div>
                <img 
                  src={vaka.imageUrl} 
                  alt={vaka.title} 
                  className="relative z-10 object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                <span className="absolute top-3 left-3 z-20 bg-red-600 text-white text-xs font-semibold px-2.5 py-1 rounded-md shadow-sm">
                  {vaka.category}
                </span>
              </div>
              <div className="p-4 flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-xs text-gray-400 font-medium">{vaka.date}</span>
                  <h3 className="font-bold text-gray-800 mt-1 line-clamp-1 group-hover:text-red-600 transition-colors duration-200">
                    {vaka.title}
                  </h3>
                  <p className="text-gray-600 text-sm mt-2 line-clamp-3 leading-relaxed">
                    {vaka.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-50 flex items-center text-xs font-semibold text-red-600 group-hover:text-red-700">
                  Detayları Gör
                </div>
              </div>
            </div>
          ))}
        </div>
        {selectedCase && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm transition-opacity"
            onClick={() => setSelectedCase(null)}
          >
            <div 
              className="bg-white rounded-2xl overflow-hidden max-w-4xl w-full shadow-2xl relative animate-in fade-in zoom-in-95 duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedCase(null)}
                className="absolute top-4 right-4 z-40 bg-black/60 hover:bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold transition-colors shadow-md"
              >
                ✕
              </button>
              <div className="relative w-full bg-gray-950 flex items-center justify-center overflow-hidden p-2 h-[50vh] md:h-[60vh]">
                <div className="absolute inset-0 flex items-center justify-center text-gray-500 text-sm">
                  Görsel Yüklenemedi
                </div>
                <img 
                  src={caseImages[activeImageIndex]} 
                  alt={`${selectedCase.title} - ${activeImageIndex + 1}`} 
                  className="relative z-10 max-h-full max-w-full object-contain rounded-lg transition-all duration-300"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                {caseImages.length > 1 && (
                  <>
                    <button 
                      onClick={handlePrevImage}
                      className="absolute left-4 z-30 bg-black/50 hover:bg-black/80 text-white w-10 h-10 rounded-full flex items-center justify-center transition-all"
                    >
                      ❮
                    </button>
                    <button 
                      onClick={handleNextImage}
                      className="absolute right-4 z-30 bg-black/50 hover:bg-black/80 text-white w-10 h-10 rounded-full flex items-center justify-center transition-all"
                    >
                      ❯
                    </button>

                    <div className="absolute bottom-4 right-4 z-35 bg-black/70 text-white text-xs px-3 py-1 rounded-full">
                      {activeImageIndex + 1} / {caseImages.length}
                    </div>
                  </>
                )}
                <span className="absolute bottom-4 left-4 z-20 bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded-md shadow-sm">
                  {selectedCase.category}
                </span>
              </div>
              {caseImages.length > 1 && (
                <div className="flex gap-2 p-3 bg-gray-900 overflow-x-auto justify-center border-t border-gray-800">
                  {caseImages.map((imgUrl, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveImageIndex(index)}
                      className={`relative w-16 h-12 rounded overflow-hidden border-2 transition-all flex-shrink-0 ${
                        index === activeImageIndex ? 'border-red-500 scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={imgUrl} className="w-full h-full object-cover" alt="" />
                    </button>
                  ))}
                </div>
              )}
              <div className="p-6 bg-white">
                <span className="text-xs text-gray-400 font-medium">{selectedCase.date}</span>
                <h2 className="text-xl font-bold text-gray-900 mt-1 border-b border-gray-100 pb-3">
                  {selectedCase.title}
                </h2>
                <p className="text-gray-700 text-sm mt-4 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100">
                  {selectedCase.description}
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default MyCases;