import { BrainCircuit, Smile, ShieldCheck } from 'lucide-react';

const Card = ({ icon, title, description }) => (
    <div className="bg-white p-6 rounded-lg text-center md:text-left">
        <div className="flex items-center justify-center md:justify-start h-12 w-12 rounded-full bg-brand-purple-light mb-4 mx-auto md:mx-0">
            {icon}
        </div>
        <h3 className="text-lg font-bold mb-2 text-brand-dark">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
    </div>
);

const WhyMindersKids = () => {
    const features = [
        { icon: <BrainCircuit className="text-brand-purple" />, title: "Expert-Designed Content", description: "Our curriculum is developed by child psychologists and mindfulness experts." },
        { icon: <Smile className="text-brand-purple" />, title: "Engaging & Fun Activities", description: "Interactive stories, games, and meditations that kids genuinely enjoy." },
        { icon: <ShieldCheck className="text-brand-purple" />, title: "Safe & Secure Platform", description: "A COPPA compliant and ad-free environment for your child's safety." }
    ];

    return (
        <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl font-bold text-center mb-10 text-brand-dark">Why Minders Kids?</h2>
                <div className="grid md:grid-cols-3 gap-8">
                   {features.map(feature => <Card key={feature.title} {...feature} />)}
                </div>
            </div>
        </section>
    )
}

export default WhyMindersKids;