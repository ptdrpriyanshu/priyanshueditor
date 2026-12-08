import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { InstagramShowcase } from './sections/InstagramShowcase';
import { About } from './sections/About';
import { Services } from './sections/Services';
import { Portfolio } from './sections/Portfolio';
import { Skills } from './sections/Skills';
import { Testimonials } from './sections/Testimonials';
import { TechStack } from './sections/TechStack';
import { Contact } from './sections/Contact';
import { Footer } from './components/Footer';

import { AdminLogin } from './admin/AdminLogin';
import { AdminDashboard } from './admin/AdminDashboard';
import { VideoForm } from './admin/VideoForm';

// Public Landing Page Component
function PortfolioHome() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sectionIds = ['home', 'about', 'services', 'portfolio', 'skills', 'testimonial', 'tools', 'contact'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0B12] text-[#F8FAFC] selection:bg-[#8B5CF6]/30 selection:text-[#38BDF8] flex flex-col font-sans">
      <Navbar activeSection={activeSection} />
      <main className="flex-grow">
        <Hero />
        <InstagramShowcase />
        <About />
        <Services />
        <Portfolio />
        <Skills />
        <Testimonials />
        <TechStack />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

// Protected Route Guard
function ProtectedRoute({ children }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0B0B12] flex flex-col items-center justify-center space-y-3">
        <div className="w-8 h-8 border-2 border-[#8B5CF6] border-t-transparent rounded-full animate-spin"></div>
        <span className="text-xs font-mono text-[#A1A1AA]">Verifying Admin Authorization...</span>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}

// Wrapper to pass editId param to VideoForm
function EditVideoWrapper() {
  const { id } = useParams();
  return <VideoForm editId={id} />;
}

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Portfolio */}
          <Route path="/" element={<PortfolioHome />} />

          {/* Admin CMS Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/videos/new"
            element={
              <ProtectedRoute>
                <VideoForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/videos/edit/:id"
            element={
              <ProtectedRoute>
                <EditVideoWrapper />
              </ProtectedRoute>
            }
          />

          {/* Catch-all fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
