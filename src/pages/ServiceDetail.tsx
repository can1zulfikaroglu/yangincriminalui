import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { APP_CONFIG } from "../constants";
import { useParams } from 'react-router-dom';

const ServicesBaseData = APP_CONFIG.SERVICES_DATA;

export default function ServiceDetail() {
  const { slug } = useParams();

  const item = ServicesBaseData.find((x) => x.slug === slug);

  if (!item) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
        <Navbar />
        <main className="flex-grow pt-24 text-center">
          <h1 className="text-2xl font-bold mt-10">Hizmet bulunamadı.</h1>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      <Navbar />
      <main className="flex-grow pt-24">
        <section className="relative w-full h-[400px] md:h-[500px] bg-slate-900 overflow-hidden">
  <img
    src={item.imageUrl}
    alt={item.title}
    className="w-full h-full object-cover opacity-60"
  />
  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />
  <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
    <span className="text-red-500 font-semibold tracking-wider uppercase text-sm bg-red-500/10 px-3 py-1 rounded-full border border-red-500/20">
      {item.category}
    </span>
    <h1 className="text-3xl md:text-5xl font-bold text-white mt-4 tracking-tight">
      <span className="text-[#f5ede8]">{item.title}</span>
    </h1>
  </div>
</section>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              <p className="text-xl text-slate-600 leading-relaxed font-light border-l-4 border-red-600 pl-4">
                {item.description}
              </p>
              <hr className="border-slate-200" />
              {item.sections?.map((section, sIndex) => (
                <div key={sIndex} className="space-y-4">
                  <h2 className="text-2xl font-bold text-slate-900">{section.heading}</h2>
                  <p className="text-slate-600 leading-relaxed">{section.text}</p>
                  {section.items && (
                    <div className="space-y-6 mt-6">
                      {section.items.map((subItem, subIndex) => (
                        <div key={subIndex} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 space-y-2">
                          <h3 className="text-lg font-semibold text-slate-950 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-red-600"></span>
                            {subItem.title}
                          </h3>
                          <p className="text-slate-600 leading-relaxed pl-4">
                            {subItem.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                  {section.quote && (
                    <blockquote className="border-l-4 border-slate-400 pl-4 italic text-slate-500 my-4 bg-slate-100/50 p-4 rounded-r-lg">
                      {section.quote}
                    </blockquote>
                  )}
                </div>
              ))}
            </div>
            <div className="space-y-6">
              <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-md sticky top-28">
                <h3 className="text-xl font-bold mb-4 pb-2 border-b border-slate-800">
                  Hizmet Özeti
                </h3>
                <dl className="space-y-4">
                  {item.sidebarInfo?.map((info, index) => (
                    <div key={index} className="flex flex-col border-b border-slate-800 pb-3 last:border-0 last:pb-0">
                      <dt className="text-xs text-slate-400 uppercase tracking-wider">{info.label}</dt>
                      <dd className="text-sm font-medium text-slate-200 mt-1">{info.value}</dd>
                    </div>
                  ))}
                </dl>
                <button className="w-full mt-6 bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-4 rounded-xl transition duration-200 shadow-lg shadow-red-600/20"
                 onClick={() => window.open('https://wa.me/905532845411', '_blank', 'noopener,noreferrer')}>
                  Uzmanla İletişime Geç
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}