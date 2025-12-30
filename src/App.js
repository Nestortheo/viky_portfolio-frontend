import './App.css';
import { Routes, Route } from 'react-router-dom';
import Navbar from "./components/Navbar";
import Packaging from './components/Packaging';
import Printing from './components/Printing';
import Contact from './components/Contact';
import Home from './components/Home';  // Import the Home component
import Albeta from './components/Albeta';
import Zorzis from './components/Zorzis';
import Footer from './components/Footer'
import ContactTypeScript from "./components/ContactTypeScript";

function App() {
  return (
<div className="d-flex flex-column min-vh-100">
      <Navbar />
      <div className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/packaging" element={<Packaging />} />
          <Route path="/printing" element={<Printing />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/albeta" element={<Albeta />} />
          <Route path="/zorzis-flag" element={<Zorzis />} />
          <Route path="/contact-ts" element={<ContactTypeScript />} />
        </Routes>
      </div>
      <Footer /> {/* ✅ Show on every route */}
    </div>
  );
}

export default App;