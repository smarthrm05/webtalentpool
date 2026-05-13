import React from 'react';
import Navbar from './hireloop/Navbar';
import Hero from './hireloop/Hero';
import TrustedCompanies from './hireloop/TrustedCompanies';
import WhoWeAre from './hireloop/WhoWeAre';
import Industries from './hireloop/Industries';
import Process from './hireloop/Process';
import JobListings from './hireloop/JobListings';
import EmployerJobSeeker from './hireloop/EmployerJobSeeker';
import MobileApp from './hireloop/MobileApp';
import Testimonials from './hireloop/Testimonials';
import FAQ from './hireloop/FAQ';
import FinalCTA from './hireloop/FinalCTA';
import Footer from './hireloop/Footer';
import AuthModal from './hireloop/AuthModal';

const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#000926] font-sans antialiased">
      <Navbar />
      <Hero />
      <TrustedCompanies />
      <WhoWeAre />
      <Industries />
      <Process />
      <JobListings />
      <EmployerJobSeeker />
      <MobileApp />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Footer />
      <AuthModal />
    </div>
  );
};

export default AppLayout;
