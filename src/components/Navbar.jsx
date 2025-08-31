import Button from './Button';

const Navbar = ({ onOpenModal }) => {
  return (
    <header className="bg-white sticky top-0 z-40 shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <span className="text-2xl font-bold text-brand-purple">TopMindCare</span>
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-gray-600 hover:text-brand-purple">Programs</a>
          <a href="#" className="text-gray-600 hover:text-brand-purple">Pricing</a>
          <a href="#" className="text-gray-600 hover:text-brand-purple">For Schools</a>
        </nav>
        <div>
          <Button onClick={onOpenModal}>Start Free Trial</Button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;