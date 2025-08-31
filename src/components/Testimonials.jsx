const TestimonialCard = ({ quote, author }) => (
  <div className="bg-white p-6 rounded-lg shadow-sm">
    <p className="text-gray-600 mb-4">"{quote}"</p>
    <p className="font-bold text-brand-dark">- {author}</p>
  </div>
);

const Testimonials = () => {
  const testimonials = [
    { quote: "My daughter's bedtime routine is so much calmer now. She loves the sleep stories!", author: 'Sarah J., Mom of a 6-year-old' },
    { quote: "A fantastic tool for teaching emotional regulation. I use it in my classroom, and the kids are more focused.", author: 'Mark T., 2nd Grade Teacher' },
    { quote: "Seeing my son use the breathing exercises to calm down from a tantrum made me a believer.", author: 'David L., Dad of an 8-year-old' }
  ];

  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10 text-brand-dark">What Families Say</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map(t => <TestimonialCard key={t.author} {...t} />)}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;