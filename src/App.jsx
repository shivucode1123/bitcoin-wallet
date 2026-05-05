import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Components
import Navbar from './components/Navbar';

// Pages
import Home from './pages/Home';
import Guides from './pages/Guides';
import ArticleDetail from './pages/ArticleDetail';
import Support from './pages/Support';

// Wrapper for animated route transitions
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/guides" element={<Guides />} />
        <Route path="/guides/:slug" element={<ArticleDetail />} />
        <Route path="/support" element={<Support />} />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => {
  return (
    <Router>
      <div className="bg-[#0B0B0F] min-h-screen font-sans selection:bg-brand-purple/30">
        <Navbar />
        <AnimatedRoutes />
      </div>
    </Router>
  );
};

export default App;
