const Button = ({ children, variant = 'primary', onClick, className = '' }) => {
  const baseStyles = 'px-6 py-3 font-bold rounded-lg transition-transform transform hover:scale-105 shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2';

  const variants = {
    primary: 'bg-brand-purple text-white hover:bg-purple-700 focus:ring-brand-purple',
    secondary: 'bg-brand-green text-brand-dark hover:bg-green-500 focus:ring-brand-green',
  };

  return (
    <button onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

export default Button;