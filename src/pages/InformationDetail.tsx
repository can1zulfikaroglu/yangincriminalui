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
                                className="text-blue-600 hover:text-blue-800 hover:underline transition-colors duration-200"
                            >
                                Bilgi Bankası
                            </Link>

                            <span className="text-gray-300">•</span>
                            <span className="text-gray-500 font-medium">Detaylı İnceleme</span>
                        </div>
                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
                            {item.title}
                        </h1>
                        <p className="mt-3 text-sm text-gray-400 font-medium">
                            Detaylı bilgi ve teknik açıklamalar
                        </p>
                    </header>
                    <section className="mb-10">
                        <p className="text-lg text-gray-600 font-medium leading-relaxed border-l-4 border-blue-500 pl-4 py-1">
                            {item.description}
                        </p>
                    </section>
                    <article className="space-y-8 text-gray-700 leading-relaxed text-base md:text-lg">
                        {item.content ? (
                            <div className="whitespace-pre-line">{item.content}</div>
                        ) : (
                            <>
                                <section className="space-y-3">
                                    <h2 className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight">
                                        Genel Bakış
                                    </h2>
                                    <p className="text-gray-600">
                                        Bu alan daha sonra detaylı teknik açıklamalar ile doldurulacaktır. İlgili konunun temel prensipleri ve çerçevesi bu başlık altında ele alınır.
                                    </p>
                                </section>
                                <section className="space-y-3">
                                    <h2 className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight">
                                        Teknik Değerlendirme
                                    </h2>
                                    <p className="text-gray-600">
                                        Burada ilgili konunun analiz, yöntem ve uygulama detayları yer alacaktır. Altyapı gereksinimleri, performans kriterleri ve operasyonel metrikler bu bölümde listelenecektir.
                                    </p>
                                </section>
                                <section className="space-y-3">
                                    <h2 className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight">
                                        Sonuç
                                    </h2>
                                    <p className="text-gray-600">
                                        Bu bölüm sonuç, değerlendirme ve özet bilgileri içerecektir. Geleceğe dönük planlamalar ve çıkarımlar burada özetlenecektir.
                                    </p>
                                </section>
                            </>
                        )}
                    </article>
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default InformationDetail;