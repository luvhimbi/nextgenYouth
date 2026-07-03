import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Privacy from './components/Privacy';
import Terms from './components/Terms';
import ScrollToTop from './components/ScrollToTop';
import ScrollToHash from './components/ScrollToHash';
import SplashScreen from './components/SplashScreen';

import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import ContributePage from './pages/ContributePage';

function App() {
  return (
    <BrowserRouter>
      <SplashScreen />
      <ScrollToHash />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contribute" element={<ContributePage />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
        </Routes>
      </main>
      <Footer />
      <ScrollToTop />
    </BrowserRouter>
  );
}

export default App;
