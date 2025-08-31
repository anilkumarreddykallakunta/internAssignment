import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyMindersKids from './components/WhyMindersKids';
import Programs from './components/Programs';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import PopupForm from './components/PopupForm';
import Button from './components/Button'; // Imported for the Hub section

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <div className="bg-white">
      <Navbar onOpenModal={handleOpenModal} />
      <main>
        <Hero onOpenModal={handleOpenModal} />
        <WhyMindersKids />
        <Programs />
        <Features />
        <Pricing />
        
        {/* Parent & Teacher Hub Section */}
        <div className="bg-purple-50 py-16 text-center">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl font-bold mb-4 text-brand-dark">Parent & Teacher Hub</h2>
                <p className="max-w-2xl mx-auto mb-6 text-gray-600">
                  Gain insights into your child's emotional well-being and track their progress through our dedicated hub.
                </p>
                <Button variant="secondary">Explore The Hub</Button>
            </div>
        </div>

        <Testimonials />
        <FAQ />
        <CTA onOpenModal={handleOpenModal} />
      </main>
      <Footer />

      {/* Conditionally render the modal */}
      {isModalOpen && <PopupForm onClose={handleCloseModal} />}
    </div>
  );
}

export default App;