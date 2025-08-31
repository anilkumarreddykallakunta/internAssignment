// Reminder: Place your images in `src/assets`
// For now, using placeholder links. Replace them with your actual imports.
// Example: import program1 from '../assets/image-boy.jpg';

const ProgramCard = ({ image, age, title, description, reverse = false }) => (
  <div className={`flex flex-col md:flex-row items-center gap-8 lg:gap-12 ${reverse ? 'md:flex-row-reverse' : ''}`}>
    <div className="w-full md:w-5/12">
        <img src={image} alt={title} className="w-full rounded-lg shadow-lg object-cover h-80" />
    </div>
    <div className="md:w-7/12">
      <p className="text-brand-purple font-bold mb-2">{age}</p>
      <h3 className="text-2xl font-bold mb-4 text-brand-dark">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <a href="#" className="font-bold text-brand-purple hover:underline">Learn more &rarr;</a>
    </div>
  </div>
);

const Programs = () => {
  const programData = [
    { image: "https://static.vecteezy.com/system/resources/previews/041/402/065/non_2x/ai-generated-three-young-children-laying-in-grass-free-photo.jpeg", age: 'Early Explorers (4-6)', title: 'Foundations of Focus & Calm', description: 'Through playful stories and guided breathing exercises, we introduce the youngest minds to the basics of mindfulness in a fun, accessible way.' },
    { image: "https://images.unsplash.com/photo-1501820488136-72669149e0d4?w=500", age: 'Mindful Adventurers (7-9)', title: 'Navigating Big Emotions', description: 'Kids learn to identify, understand, and manage their feelings with engaging activities designed to build emotional intelligence and empathy.' },
    { image: "https://tse1.mm.bing.net/th/id/OIP.gTAdajLDLjrojwzW0bhP_gHaE6?pid=Api&P=0&h=180", age: 'Resilience Builders (10-12)', title: 'Developing a Growth Mindset', description: 'Older kids tackle more complex topics like stress management, positive self-talk, and building resilience to navigate the challenges of pre-teen years.' }
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12 text-brand-dark">Programs for Every Age</h2>
        <div className="space-y-16">
            <ProgramCard {...programData[0]} />
            <ProgramCard {...programData[1]} reverse={true} />
            <ProgramCard {...programData[2]} />
        </div>
      </div>
    </section>
  );
};

export default Programs;