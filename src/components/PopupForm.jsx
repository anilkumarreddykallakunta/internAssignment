import { useState } from 'react';
import { X } from 'lucide-react';
import Button from './Button';

const PopupForm = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', classGrade: '', message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    alert('Thank you! Your trial request has been submitted.');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md m-4 relative transform animate-scale-up">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-700">
          <X size={24} />
        </button>
        <h2 className="text-2xl font-bold mb-6 text-center text-brand-dark">Start Your Free Trial</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" name="name" placeholder="Name" onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-purple" required />
          <input type="email" name="email" placeholder="Email" onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-purple" required />
          <input type="tel" name="phone" placeholder="Phone Number" onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-purple" />
          <input type="text" name="classGrade" placeholder="Child's Class / Grade" onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-purple" />
          <textarea name="message" placeholder="Message (Optional)" onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg h-24 focus:ring-2 focus:ring-brand-purple"></textarea>
          <div className="pt-2">
             <Button type="submit" className="w-full">Submit & Start Trial</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PopupForm;