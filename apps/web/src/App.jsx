import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from '@/components/ScrollToTop';
import TrackingListener from '@/components/TrackingListener';
import { Toaster } from '@/components/ui/toaster';
import HomePage from '@/pages/HomePage';
import HairTreatmentsPage from '@/pages/HairTreatmentsPage';
import SkinTreatmentsPage from '@/pages/SkinTreatmentsPage';
import TreatmentDetail from '@/pages/TreatmentDetail';
import BeforeAfterGallery from '@/pages/BeforeAfterGallery';
import TeamPage from '@/pages/TeamPage';
import ContactPage from '@/pages/ContactPage';
import ThankYouPage from '@/pages/ThankYouPage';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <TrackingListener />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/hair-treatments" element={<HairTreatmentsPage />} />
        <Route path="/skin-treatments" element={<SkinTreatmentsPage />} />
        <Route path="/treatment/:id" element={<TreatmentDetail />} />
        <Route path="/before-after" element={<BeforeAfterGallery />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/thank-you" element={<ThankYouPage />} />
      </Routes>
      <Toaster />
    </Router>
  );
}

export default App;