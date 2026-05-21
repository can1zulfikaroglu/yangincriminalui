import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { APP_CONFIG } from '../constants';
import { Link } from 'react-router-dom';

const knowledgeBaseData = APP_CONFIG.KNOWLEDGEBASEDATA;

export default function KnowledgeBase() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />
            <main className="flex-grow container mx-auto px-4 py-12 pb-20">
                <div className="max-w-7xl mx-auto mb-16 text-center flex flex-col items-center">
                    <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
                        {APP_CONFIG.KNOWLEDGEBASETEXT.HERO_TITLE}
                    </h1>
                    <p className="text-lg text-slate-600 max-w-2xl text-center leading-relaxed">
                        {APP_CONFIG.KNOWLEDGEBASETEXT.HERO_SUBTITLE}
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {knowledgeBaseData.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white rounded-2xl shadow-sm border border-slate-200 transition-all duration-300 overflow-hidden hover:shadow-md flex flex-col"
                        >
                            <div className="relative h-48 w-full overflow-hidden">
                                <img
                                    src={item.imageUrl}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/5"></div>
                            </div>

                            <div className="p-8 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold text-slate-800 mb-2">
                                    {item.title}
                                </h3>

                                <p className="text-slate-500 text-sm mb-4">
                                    {item.description}
                                </p>

                                <div className="mt-auto pt-4">
                                    <Link
                                        to={`/bilgi-bankasi/${item.slug}`}
                                        className="flex items-center text-red-600 font-medium text-sm hover:underline"
                                    >
                                        {APP_CONFIG.KNOWLEDGEBASETEXT.DETAIL_BUTTON}

                                        <svg
                                            className="w-4 h-4 ml-1"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M9 5l7 7-7 7"
                                            />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
            <Footer />
        </div>
    );
}