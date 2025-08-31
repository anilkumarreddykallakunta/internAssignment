const Footer = () => {
    return (
        <footer className="bg-brand-dark text-gray-300">
            <div className="container mx-auto px-6 py-8 text-center">
                <p>&copy; {new Date().getFullYear()} TopMindCare. All rights reserved.</p>
                <div className="flex justify-center gap-6 mt-4">
                    <a href="#" className="hover:underline">Privacy Policy</a>
                    <a href="#" className="hover:underline">Terms of Service</a>
                    <a href="#" className="hover:underline">Contact Us</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;