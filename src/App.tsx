import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import Contact from './pages/Contact';
import FrequentlyAskedQuestions from './pages/FrequentlyAskedQuestions';
import InformationBank from './pages/InformationBank';
import InformationDetail from './pages/InformationDetail';
import PrivacyPolicy from './pages/PrivacyPolicy';
import ServiceDetail from './pages/ServiceDetail';
import MyCases from './pages/MyCases';

function App() {
  return (
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/iletisim" element={<Contact />} />
        <Route path="/sikca-sorulan-sorular" element={<FrequentlyAskedQuestions />} />
        <Route path="/bilgi-bankasi" element={<InformationBank />} />
        <Route path="/bilgi-bankasi/:slug" element={<InformationDetail />} />
        <Route path="/gizlilik-politikasi" element={<PrivacyPolicy />} />
        <Route path="/hizmetler/:slug" element={<ServiceDetail />} />
        <Route path="/vakalar" element={<MyCases />} />
      </Routes>
  );
}


export default App;