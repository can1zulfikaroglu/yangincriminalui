import { useParams, Link } from "react-router-dom";
import { APP_CONFIG } from '../constants';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
const knowledgeBaseData = APP_CONFIG.KNOWLEDGEBASEDATA;

function InformationDetail() {
    const { slug } = useParams();
    const item = knowledgeBaseData.find((x) => x.slug === slug);

    if (!item) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">İçerik bulunamadı</h1>
                    <Link to="/" className="text-blue-600 hover:underline text-sm">Anasayfaya Dön</Link>
                </div>
            </div>
        );
    }
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col antialiased">
            <Navbar />
            <div className="w-full h-[280px] md:h-[400px] relative overflow-hidden">
                <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transform scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-gray-50/30" />
            </div>
            <main className="flex-grow max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 -mt-20 md:-mt-32 relative z-10 pb-16">
                <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 p-6 md:p-12 border border-gray-100">
                    <header className="mb-8 pb-8 border-b border-gray-100">
                        <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider mb-3">
                            <Link
                                to="/bilgi-bankasi"
                                className="text-[#1a0a08] hover:text-[#3a1a12] hover:underline transition-colors duration-200"
                            >
                                {APP_CONFIG.INFORMANTİON_DETAILTEXT.BACK_LINK}
                            </Link>
                            <span className="text-gray-300">•</span>
                            <span className="text-gray-500 font-medium">{APP_CONFIG.INFORMANTİON_DETAILTEXT.DETAIL_REVIEW}</span>
                        </div>
                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1a0a08] tracking-tight leading-tight">
                            {item.title}
                        </h1>
                    </header>
                    <section className="mb-10">
                        <p className="text-lg text-[#1a0a08] font-medium leading-relaxed border-l-4 border-red-600 pl-4 py-1">
                            {item.description}
                        </p>
                    </section>
                    <article className="space-y-10 text-gray-700 leading-relaxed text-base md:text-lg">
                        {item.sections && item.sections.length > 0 ? (
                            item.sections.map((section, index) => (
                                <section key={index} className="space-y-4">
                                    {section.heading && (
                                        <h2 className="text-xl md:text-2xl font-bold text-[#1a0a08] tracking-tight border-b pb-2 border-gray-100">
                                            {section.heading}
                                        </h2>
                                    )}
                                    {section.text && (
                                        <p className="text-gray-600 leading-relaxed">
                                            {section.text}
                                        </p>
                                    )}
                                    {section.items && section.items.length > 0 && (
                                        <ul className="space-y-4 pl-2 mt-4">
                                            {section.items.map((subItem, subIndex) => (
                                                <li key={subIndex} className="bg-red-100/40 p-5 rounded-xl border border-red-100/60 shadow-sm transition-all duration-300 hover:bg-red-50/60">
                                                    <strong className="text-[#1a0a08] block text-base md:text-md mb-1.5 font-semibold flex items-start">
                                                        <span className="text-red-600 mr-2 select-none">•</span>
                                                        {subItem.title}
                                                    </strong>
                                                    <span className="text-gray-600 text-sm md:text-base block pl-4 leading-relaxed">
                                                        {subItem.desc}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                    {section.quote && (
                                        <div className="bg-red-100/40 border-l-4 border-red-500 p-4 rounded-r-xl my-4 text-sm md:text-base text-gray-700 italic">
                                            {section.quote}
                                        </div>
                                    )}
                                </section>
                            ))
                        ) : (
                            <div className="whitespace-pre-line">içerik yüklenemedi bir hata oluştu</div>
                        )}
                    </article>
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default InformationDetail;