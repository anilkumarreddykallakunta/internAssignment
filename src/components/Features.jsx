import { Award, BookOpen, Users } from 'lucide-react';

const FeatureItem = ({ icon, title, description }) => (
    <div className="text-center md:text-left">
        <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
            {icon}
            <h4 className="font-bold text-lg text-brand-dark">{title}</h4>
        </div>
        <p className="text-gray-600">{description}</p>
    </div>
);

const Features = () => {
    return (
        <section className="bg-gray-50 py-16">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl font-bold mb-10 text-brand-dark">Built for Kids, Loved by Parents</h2>
                <div className="grid md:grid-cols-3 gap-12">
                    <FeatureItem icon={<Award size={24} className="text-brand-purple"/>} title="Proven Results" description="Studies show our methods improve focus and reduce anxiety in children." />
                    <FeatureItem icon={<BookOpen size={24} className="text-brand-purple"/>} title="Evidence-Based" description="Our content is rooted in established psychological principles like CBT and positive psychology." />
                    <FeatureItem icon={<Users size={24} className="text-brand-purple"/>} title="Parent-Approved" description="Join thousands of families who have made mindfulness a joyful part of their daily routine." />
                </div>
            </div>
        </section>
    );
};

export default Features;