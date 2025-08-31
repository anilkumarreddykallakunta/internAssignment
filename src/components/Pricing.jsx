import { Check } from 'lucide-react';
import Button from './Button';

const PricingCard = ({ plan, price, features, isPopular, monthlyPrice }) => (
    <div className={`border rounded-lg p-8 flex flex-col bg-white ${isPopular ? 'border-brand-purple border-2 transform scale-105' : 'border-gray-200'}`}>
        {isPopular && <span className="bg-brand-purple text-white text-xs font-bold px-3 py-1 rounded-full self-start mb-4">MOST POPULAR</span>}
        <h3 className="text-2xl font-bold mb-2 text-brand-dark">{plan}</h3>
        <p className="text-gray-500 mb-4 h-10">{monthlyPrice}</p>
        <div className="text-4xl font-extrabold mb-6 text-brand-dark">${price}<span className="text-base font-normal text-gray-500">/mo</span></div>
        <ul className="space-y-3 mb-8 flex-grow text-left">
            {features.map(feature => (
                <li key={feature} className="flex items-start">
                    <Check className="text-brand-green h-5 w-5 mr-2 flex-shrink-0 mt-1" />
                    <span className="text-gray-600">{feature}</span>
                </li>
            ))}
        </ul>
        <Button variant={isPopular ? 'primary' : 'secondary'} className="w-full">Choose Plan</Button>
    </div>
);

const Pricing = () => {
    const plans = [
        { plan: 'Free', price: '0', monthlyPrice: "perfect for new explores.", features: ["5 introductory meditations", " 2 sleep stories", "parent stater kit"], isPopular: false },
        { plan: 'Monthly', price: '299', monthlyPrice: "Unlock full potential", features: ["Unlimited meditations", "sleep stories & calming music", "printable guides for parents"], isPopular: true },
        { plan: 'Yearly', price: '499', monthlyPrice: "For multiple kids", features: ["4 Child profiles", "Exclusive seasonal content","classroom mediation pack"], isPopular: false }
    ];

    return (
        <section className="py-16 bg-brand-purple-light">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl font-bold mb-2 text-brand-dark">Choose Your Plan</h2>
                <p className="text-gray-600 mb-10">Start with a 7-day free trial on any paid plan. Cancel anytime.</p>
                <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">
                    {plans.map(p => <PricingCard key={p.plan} {...p} />)}
                </div>
            </div>
        </section>
    );
};

export default Pricing;