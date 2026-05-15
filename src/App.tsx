import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import Contact from './pages/Contact';
import FrequentlyAskedQuestions from './pages/FrequentlyAskedQuestions';
import InformationBank from './pages/InformationBank';
import InformationDetail from './pages/InformationDetail';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/iletisim" element={<Contact />} />
        <Route path="/sikca-sorulan-sorular" element={<FrequentlyAskedQuestions />} />
        <Route path="/bilgi-bankasi" element={<InformationBank />} />
        <Route path="/bilgi-bankasi/:slug" element={<InformationDetail />} />
        
      </Routes>
    </Router>
  );
}

export default App;