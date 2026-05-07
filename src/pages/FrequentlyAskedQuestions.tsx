import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { APP_CONFIG } from '../constants';

interface FAQData {
    id: number;
    question: string;
    answer: string;
}

const faqData: FAQData[] = APP_CONFIG.FAQDATA;

interface FAQItemProps {
    faq: FAQData;
    isOpen: boolean;
    onToggle: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ faq, isOpen, onToggle }) => {
  return (
    <div className="border border-slate-200 rounded-lg mb-4 bg-white shadow-sm overflow-hidden transition-all duration-200">
      <button
        className="w-full flex justify-between items-center p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="font-medium text-slate-800 text-lg">{faq.question}</span>
        <svg
          className={`w-6 h-6 text-red-600 transform transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
          ></path>
        </svg>
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="p-5 pt-0 text-slate-600 leading-relaxed border-t border-slate-100">
            {faq.answer}
          </div>
        </div>
      </div>
    </div>
  );
};

const FAQPage: React.FC = () => {
  const [openId, setOpenId] = useState<number | null>(1);
  const handleToggle = (id: number) => {
    setOpenId((prevId) => (prevId === id ? null : id));
  };
  return (
    <>
      <Navbar />
      <section className="bg-slate-50 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mb-4">
                {APP_CONFIG.FREQUENTLY_ASKED_QUESTIONS_TEXT.FREQUENTLYASKEDQUESTIONS}
            </h1>
            <p className="text-lg text-slate-600">
              {APP_CONFIG.FREQUENTLY_ASKED_QUESTIONS_TEXT.HERO_SUBTITLE}
            </p>
          </div>
          <div className="space-y-2">
            {faqData.map((faq) => (
              <FAQItem
                key={faq.id}
                faq={faq}
                isOpen={openId === faq.id}
                onToggle={() => handleToggle(faq.id)}
              />
            ))}
          </div>
          <div className="mt-12 text-center">
            <p className="text-slate-600">
             {APP_CONFIG.FREQUENTLY_ASKED_QUESTIONS_TEXT.HERO_SUBTITLEBOTTOM}
            </p>
            <a
              href="/iletisim"
              className="inline-block mt-4 text-red-600 font-semibold hover:text-red-700 transition-colors"
            >
              {APP_CONFIG.FREQUENTLY_ASKED_QUESTIONS_TEXT.HERO_SUBTITLEBOTTOM2} &rarr;
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default FAQPage;