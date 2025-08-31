import { CheckCircle } from 'lucide-react';
import Button from './Button';

const Hero = ({ onOpenModal }) => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-brand-dark leading-tight mb-6">
          Mindfulness & Meditation <br/> for Kids (4-12)
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
          Empowering the next generation with tools for emotional well-being, focus, and resilience.
        </p>
        <div className="flex justify-center flex-wrap gap-4 mb-10">
          <Button onClick={onOpenModal}>Start Free Trial</Button>
          <Button variant="secondary">View Pricing</Button>
        </div>
        <div className="flex justify-center items-center flex-wrap gap-x-6 gap-y-2 text-sm text-gray-500">
          <span className="flex items-center gap-2"><CheckCircle size={16} className="text-brand-green"/> 7-day free trial</span>
          <span className="flex items-center gap-2"><CheckCircle size={16} className="text-brand-green"/> Cancel anytime</span>
          <span className="flex items-center gap-2"><CheckCircle size={16} className="text-brand-green"/> iOS & Android</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;