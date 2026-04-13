import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Skin from './pages/Skin';
import Hair from './pages/Hair';
import Laser from './pages/Laser';
import Aesthetic from './pages/Aesthetic';
import GalleryPage from './pages/GalleryPage';
import Contact from './pages/Contact';
import './App.css';

function App() {
  return (
    <Router>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skin" element={<Skin />} />
          <Route path="/hair" element={<Hair />} />
          <Route path="/laser" element={<Laser />} />
          <Route path="/aesthetic" element={<Aesthetic />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
