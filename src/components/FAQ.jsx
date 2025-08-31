import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200 py-4">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center text-left gap-4">
        <h4 className="font-semibold text-lg text-brand-dark">{question}</h4>
        {isOpen ? <Minus className="text-brand-purple flex-shrink-0"/> : <Plus className="text-brand-purple flex-shrink-0" />}
      </button>
      <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
            <p className="pt-4 text-gray-600">{answer}</p>
        </div>
      </div>
    </div>
  );
};

const FAQ = () => {
  const faqs = [
    { question: 'Is TopMindCare safe for my child?', answer: 'Absolutely. We are COPPA compliant, ad-free, and all our content is designed by child development experts to be age-appropriate and positive.' },
    { question: 'What is included in the free trial?', answer: 'The 7-day free trial gives you unlimited access to our entire library of meditations, stories, and activities. You can explore everything we have to offer.' },
    { question: 'How do I cancel my subscription?', answer: 'You can easily cancel your subscription anytime through your account settings in the App Store or Google Play Store. No hidden fees or complicated processes.' },
    { question: 'Can multiple children use one account?', answer: 'Yes! Our family plans (both Monthly and Yearly) allow you to create up to 3 individual profiles, so each child can have their own personalized experience and track their progress.' },
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-3xl font-bold text-center mb-10 text-brand-dark">Frequently Asked Questions</h2>
        <div>
          {faqs.map(faq => <FAQItem key={faq.question} {...faq} />)}
        </div>
      </div>
    </section>
  );
};

export default FAQ;