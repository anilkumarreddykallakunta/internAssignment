import Button from './Button';

const CTA = ({ onOpenModal }) => {
  return (
    <section className="bg-brand-purple-light py-20">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-brand-dark mb-4">Start Your Child's Mindful Journey</h2>
        <p className="text-gray-600 mb-8 max-w-xl mx-auto">Join thousands of happy families and give your child the tools for a calmer, more focused future. It starts with a free trial.</p>
        <Button onClick={onOpenModal}>Get Started for Free</Button>
      </div>
    </section>
  );
};

export default CTA;