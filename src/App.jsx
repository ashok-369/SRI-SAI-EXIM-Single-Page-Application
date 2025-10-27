import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Menu, X, ArrowRight, Plane, Ship, Truck, Zap, FileText, Package, Heart, CheckCircle, Search, Aperture, Phone, Mail, MapPin, Loader2, Send, ChevronDown } from 'lucide-react';

// --- Configuration Data ---
const COMPANY_NAME = "Sri Sai Exim";
const PRIMARY_COLOR = '#0047AB'; // Deep blue – professional
const ACCENT_COLOR = '#FF9900'; // Orange – accent

// New Logo Data for the carousel
const LOGO_NAMES = ['Coca-Cola', 'Samsung', 'Toyota', 'Maersk', 'FedEx', 'DHL', 'Nestle', 'P&G'];

// Updated links for state-based routing to include About Us and Team
const PAGE_LINKS = [
    { name: 'Home', page: 'home' },
    { name: 'About Us', page: 'about' },
    { name: 'Team', page: 'team' }, // Team Link
    { name: 'Services', page: 'services' },
    { name: 'Contact Us', page: 'contact' },
];

// UPDATED: SERVICE_CARDS now includes a shortDescription (for the Home Page grid) and an imageUrl
const SERVICE_CARDS = [
    { id: 'air-freight', icon: Plane, title: 'Air Freight', description: 'Fast, reliable, and secure air transportation for time-critical and high-value shipments worldwide.', shortDescription: 'We make your relocation as smooth as you need.', imageUrl: 'https://srisaiexim.in/images/air-freight.jpg' },
    { id: 'ocean-freight', icon: Ship, title: 'Ocean Freight', description: 'Cost-effective and flexible seafreight solutions for FCL and LCL, ensuring global reach.', shortDescription: 'We make your relocation as smooth as you need.', imageUrl: 'https://srisaiexim.in/images/ocean-freight.jpg' },
    // Surface Transportation
    { id: 'surface-transportation', icon: Truck, title: 'Surface Transportation', description: 'Efficient road and rail cargo services, ensuring timely and damage-free delivery across land routes.', shortDescription: 'We make your relocation as smooth as you need.', imageUrl: 'https://srisaiexim.in/images/surface-transportation.jpg' },
    // Logistics & Transportation (Updated in previous step)
    { id: 'logistics-transportation', icon: Zap, title: 'Logistics & Transportation', description: 'End-to-end supply chain management, optimizing flow from origin to the final point of delivery.', shortDescription: 'We make your relocation as smooth as you need.', imageUrl: 'https://srisaiexim.in/images/logistics-and-transportation.jpg' },
    
    // --- UPDATED IMAGE URL FOR CUSTOMS BROKERAGE ---
    { id: 'customs-brokerage', icon: FileText, title: 'Customs Brokerage', description: 'Expert customs clearance and regulatory compliance to navigate complex international trade smoothly.', shortDescription: 'We make your relocation as smooth as you need.', imageUrl: 'https://srisaiexim.in/images/custom-brokerage.jpg' },
    
    // --- UPDATED IMAGE URL FOR DG CERTIFICATION & PACKING ---
    { id: 'dg-certification', icon: Package, title: 'DG Certification & Packing', description: 'Specialized handling and certification for Dangerous Goods, ensuring compliance with global safety standards.', shortDescription: 'We make your relocation as smooth as you need.', imageUrl: 'https://srisaiexim.in/images/dg-certification-and-packing.jpg' },
];

// --- Team Data ---
const TEAM_MEMBERS = [
    { name: 'Mr. Keerthi', title: 'Director', image: 'https://srisaiexim.in/images/mr-keerthi.jpg', motto: 'Leading the vision and strategic execution of global logistics.' },
    { name: 'Ms. Ganavi S.k', title: 'Operational Manager', image: 'https://srisaiexim.in/images/ganavi.jpg', motto: 'Streamlining operations for maximum efficiency and client satisfaction.' },
];


// --- Utility Components ---

/**
 * Custom hook to handle scroll-based fade-in animations.
 */
const useInViewAnimation = (ref, threshold = 0.1) => {
    const [inView, setInView] = useState(false);
    const observerRef = useRef(null);

    const observerCallback = useCallback(([entry]) => {
        if (entry.isIntersecting) {
            setInView(true);
            if (observerRef.current && ref.current) {
                observerRef.current.unobserve(ref.current); // Stop observing once animated
            }
        }
    }, [ref]);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        // Clean up any old observer before creating a new one
        if (observerRef.current) observerRef.current.disconnect();

        const newObserver = new IntersectionObserver(observerCallback, { threshold });
        observerRef.current = newObserver;

        newObserver.observe(element);

        return () => {
            if (newObserver) newObserver.disconnect();
        };
    }, [ref, threshold, observerCallback]);

    return inView;
};

/**
 * A wrapper component for all main sections to handle the fade-in animation.
 */
const SectionWrapper = ({ children, className = '', id }) => {
    const ref = useRef(null);
    const inView = useInViewAnimation(ref);

    return (
        <section
            id={id}
            ref={ref}
            className={`py-16 md:py-24 font-poppins transition-opacity duration-1000 ease-in transform ${className} ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {children}
            </div>
        </section>
    );
};

// --- Custom Logo SVG Component (Branded Placeholder) ---

const SriSaiEximLogo = ({ className = 'w-10 h-10', onClick }) => (
    <button onClick={onClick} className="flex items-center space-x-2 font-poppins focus:outline-none">
        <svg
            className={className}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
        </svg>

        <img src='https://srisaiexim.in/images/sri-sai-exim.png' className="w-1/4" />
        <span className="text-xl font-extrabold tracking-tight text-gray-900">
            SRI SAI <span style={{ color: PRIMARY_COLOR }}>EXIM</span>
        </span>
    </button>
);

// --- Header and Navigation (Updated for routing and dropdown) ---

const Header = ({ setPage }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLinkClick = (page) => {
        setPage(page);
        setIsMenuOpen(false);
        // Ensure page scrolls to top on navigation
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-md font-poppins">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <SriSaiEximLogo className="w-10 h-10" onClick={() => handleLinkClick('home')} />

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-6 items-center">
                        {PAGE_LINKS.map((item) => (
                            item.page === 'services' ? (
                                // Services Dropdown Container (Desktop)
                                <div key={item.page} className="relative group h-full flex items-center">
                                    <button
                                        onClick={() => handleLinkClick(item.page)}
                                        className="text-gray-600 hover:text-primary transition duration-300 font-medium text-base py-5 flex items-center"
                                        style={{ '--primary': PRIMARY_COLOR }}
                                    >
                                        {item.name} <ChevronDown className="w-3 h-3 ml-1 transition-transform duration-300 group-hover:rotate-180" />
                                    </button>
                                    {/* Dropdown Content */}
                                    <div
                                        className="absolute top-full -left-4 mt-0 w-72 bg-white rounded-lg shadow-xl overflow-hidden
                                        transition-all duration-300 ease-in-out transform scale-y-0 opacity-0 origin-top group-hover:scale-y-100 group-hover:opacity-100"
                                        style={{ zIndex: 60 }}
                                    >
                                        {SERVICE_CARDS.map((service) => {
                                            const Icon = service.icon;
                                            return (
                                                <button
                                                    key={service.id}
                                                    onClick={() => handleLinkClick('services')}
                                                    className="w-full text-left flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary transition duration-200 border-b border-gray-50 last:border-b-0"
                                                    style={{ '--primary': PRIMARY_COLOR }}
                                                >
                                                    <Icon className="w-4 h-4 mr-3 text-accent" style={{ color: ACCENT_COLOR }} />
                                                    {service.title}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            ) : (
                                // Regular Link
                                <button
                                    key={item.page}
                                    onClick={() => handleLinkClick(item.page)}
                                    className="text-gray-600 hover:text-primary transition duration-300 font-medium text-base py-5"
                                    style={{ '--primary': PRIMARY_COLOR }}
                                >
                                    {item.name}
                                </button>
                            )
                        ))}
                        {/* Contact Info (as requested in design prompt) */}
                        <div className="flex items-center space-x-3 text-sm text-gray-600 ml-4 border-l pl-4">
                            <Phone className="w-4 h-4 text-accent" style={{ color: ACCENT_COLOR }} />
                            <a href="tel:+916363732815" className="hover:text-primary transition font-medium" style={{ '--primary': PRIMARY_COLOR }}>+91 63637...</a>
                        </div>
                        {/* Get A Quote CTA */}
                        <button
                            onClick={() => handleLinkClick('contact')}
                            className="px-6 py-2 text-base font-semibold rounded-lg text-white transition duration-300 transform hover:scale-[1.02] shadow-lg"
                            style={{ backgroundColor: PRIMARY_COLOR }}
                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = ACCENT_COLOR}
                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = PRIMARY_COLOR}
                        >
                            Get A Quote
                        </button>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-gray-600 hover:text-primary p-2"
                        style={{ '--primary': PRIMARY_COLOR }}
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu (Updated to include service list) */}
            <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="px-4 pt-2 pb-4 space-y-1 bg-white border-t border-gray-100">
                    {PAGE_LINKS.map((item) => (
                        <React.Fragment key={item.page}>
                            <button
                                onClick={() => handleLinkClick(item.page)}
                                className="w-full text-left block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-primary rounded-md"
                                style={{ '--primary': PRIMARY_COLOR }}
                            >
                                {item.name}
                            </button>
                            {/* Insert Service list under Services link in mobile view */}
                            {item.page === 'services' && (
                                <div className="pl-6 pt-1 pb-2 space-y-1 border-l-2 ml-4" style={{ borderColor: ACCENT_COLOR }}>
                                    <p className="text-xs font-semibold uppercase text-gray-500 mb-1">Our Solutions</p>
                                    {SERVICE_CARDS.map((service) => {
                                        const Icon = service.icon;
                                        return (
                                            <button
                                                key={service.id}
                                                onClick={() => handleLinkClick('services')}
                                                className="w-full text-left flex items-center px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-md"
                                            >
                                                <Icon className="w-4 h-4 mr-2 text-primary" style={{ color: PRIMARY_COLOR }} />
                                                {service.title}
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </header>
    );
};

// --- Page Component Sections ---

const HeroSection = ({ setPage }) => (
    <div className="relative h-[60vh] md:h-[90vh] font-poppins" style={{ backgroundColor: PRIMARY_COLOR }}>
        {/* Background Image Placeholder (Logistics theme) */}
        <div
            className="absolute inset-0 bg-cover bg-center opacity-70"
            style={{
                backgroundImage: "url('https://srisaiexim.in/images/sri-sai-exim-banner.jpg')",
                backgroundBlendMode: 'multiply',
                filter: 'brightness(0.9)',
            }}
            onError={(e) => e.target.style.backgroundImage = `linear-gradient(135deg, ${PRIMARY_COLOR}, ${PRIMARY_COLOR}DD)`}
        ></div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight mb-6 animate-fade-in-up">
                We make your relocation as <span className="text-accent" style={{ color: ACCENT_COLOR }}>smooth</span> as you need.
            </h1>
            <p className="max-w-4xl mx-auto text-xl text-white/90 mb-10 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                We assure you to give you completely hassle-free relocation experiences under your budget.
            </p>
            <button
                onClick={() => setPage('services')}
                className="px-8 py-3 text-lg font-semibold rounded-lg text-gray-900 shadow-xl transition duration-300 transform hover:scale-[1.05]"
                style={{ backgroundColor: ACCENT_COLOR }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FFB233'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = ACCENT_COLOR}
            >
                Explore Services
            </button>
            {/* Simple Scroll Indicator Placeholder */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                <ChevronDown className="w-6 h-6 text-white animate-bounce" />
            </div>
        </div>
    </div>
);


// --- New Component for the Home Page Service Grid ---
const ImageServiceCard = ({ title, shortDescription, imageUrl, index, setPage }) => {
    const ref = useRef(null);
    const inView = useInViewAnimation(ref);

    return (
        <div
            ref={ref}
            className={`bg-white rounded-xl overflow-hidden shadow-xl transition duration-500 ease-out transform hover:-translate-y-1 hover:shadow-2xl cursor-pointer ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ animationDelay: `${index * 0.1}s`, border: '1px solid #e5e7eb' }}
            onClick={() => setPage('services')}
        >
            {/* Image Container */}
            <div className="w-full aspect-[3/2] overflow-hidden">
                <img
                    src={imageUrl}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    // Added a generic placeholder in case the external URL fails
                    onError={(e) => e.target.src = `https://placehold.co/600x400/${PRIMARY_COLOR.slice(1)}/FFFFFF?text=${title.replace(' ', '+')}`}
                />
            </div>

            {/* Content */}
            <div className="p-4 sm:p-6 text-center">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600 text-sm mb-4">{shortDescription}</p>
                <button
                    className="flex items-center justify-center mx-auto text-primary font-semibold text-sm transition duration-300 hover:text-accent"
                    style={{ color: PRIMARY_COLOR }}
                    onMouseEnter={(e) => e.currentTarget.style.color = ACCENT_COLOR}
                    onMouseLeave={(e) => e.currentTarget.style.color = PRIMARY_COLOR}
                    onClick={(e) => { e.stopPropagation(); setPage('services'); }}
                >
                    Read More
                    <ArrowRight className="w-3 h-3 ml-1 transform transition-transform group-hover:translate-x-1" />
                </button>
            </div>
        </div>
    );
};

// --- New Section for Home Page (Replacing the old strengths section) ---
const ExpertiseGridSection = ({ setPage }) => (
    <SectionWrapper id="expertise-grid" className="bg-white">
        <div className="text-center mb-12 md:mb-16 max-w-7xl mx-auto">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
                Our <span style={{ color: ACCENT_COLOR }}>Expertise</span>
            </h2>
            <div className="w-24 h-1 mx-auto mt-4 mb-8 rounded-full" style={{ backgroundColor: PRIMARY_COLOR }}></div>
            <p className="text-lg text-gray-600 leading-relaxed">
               We have a wide array of expertise in international transportation both air and sea Our Innovation Adaptability, Leadership and Team work have enabled us to elevate our service to new heights. We Continuously Invest in the latest technologies and support it with a constant study of market conditions, this allows us to offer innovative solutions that are customized for each customer specific requirements.
            </p>
        </div>

        {/* 3x2 Grid of Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {SERVICE_CARDS.map((service, index) => (
                <ImageServiceCard
                    key={service.id}
                    title={service.title}
                    shortDescription={service.description} // Use full description for image card on home page
                    imageUrl={service.imageUrl}
                    index={index}
                    setPage={setPage}
                />
            ))}
        </div>
    </SectionWrapper>
);
// --- End New Section ---


// --- Logo Carousel Component ---
const LogoCarousel = () => {
    // Combine the list twice to ensure seamless infinite looping
    const logos = [...LOGO_NAMES, ...LOGO_NAMES];

    return (
        <div className="py-12 bg-white border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-center text-xl font-semibold text-gray-500 mb-8 uppercase tracking-widest">
                    Trusted By Global Leaders
                </h2>

                {/* Scroll Wrapper */}
                <div className="overflow-hidden relative w-full h-16 sm:h-20">
                    {/* The logo-scroll-container class is where the CSS animation is applied */}
                    <div className="flex logo-scroll-container absolute left-0 top-0 h-full">
                        {logos.map((logo, index) => (
                            <div 
                                key={index} 
                                // Added padding-y for better vertical centering, and a dark grayscale for contrast
                                className="flex-shrink-0 w-48 h-full flex items-center justify-center mx-8 py-2"
                            >
                                <span className="text-3xl font-extrabold text-gray-300 hover:text-gray-600 transition duration-500 ease-in-out">
                                    {logo}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Fades to cover sharp edges and enhance the 'infinite' look */}
                    <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
                    <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
                </div>
            </div>
        </div>
    );
};
// --- End Logo Carousel Component ---


// Service Card used only on the dedicated SERVICES page (icon-based)
const ServiceCard = ({ icon: Icon, title, description, index }) => {
    const ref = useRef(null);
    const inView = useInViewAnimation(ref);

    return (
        <div
            ref={ref}
            className={`p-6 md:p-8 bg-white border border-gray-100 rounded-xl shadow-lg transition duration-500 ease-out transform hover:-translate-y-2 hover:shadow-2xl hover:border-accent cursor-pointer ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ animationDelay: `${index * 0.1}s` }}
        >
            <div className="flex items-center mb-4">
                <div className="p-3 rounded-xl bg-primary text-white shadow-lg" style={{ backgroundColor: PRIMARY_COLOR }}>
                    <Icon className="w-8 h-8" />
                </div> 
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
            <p className="text-gray-600 text-sm mb-4">{description}</p>
            <button
                className="flex items-center text-primary font-semibold text-sm transition duration-300 hover:text-accent"
                style={{ color: PRIMARY_COLOR }}
                onMouseEnter={(e) => e.currentTarget.style.color = ACCENT_COLOR}
                onMouseLeave={(e) => e.currentTarget.style.color = PRIMARY_COLOR}
            >
                View Details
                <ArrowRight className="w-4 h-4 ml-1 transform transition-transform group-hover:translate-x-1" />
            </button>
        </div>
    );
};

// --- Dedicated Page Components ---

const HomePage = ({ setPage }) => (
    <>
        <HeroSection setPage={setPage} />
        {/* NEW: Expertise Grid Section added here */}
        <ExpertiseGridSection setPage={setPage} />
        <LogoCarousel />
    </>
);

const AboutUsPage = ({ setPage }) => (
    <SectionWrapper id="about-us-page" className="bg-white">
        <div className="text-center mb-8">
            <p className="text-gray-500 text-sm mb-1">
                Home / <span style={{ color: PRIMARY_COLOR }}>About Us</span>
            </p>
            <h2 className="text-5xl font-extrabold text-gray-900 leading-tight">
                About <span style={{ color: ACCENT_COLOR }}>{COMPANY_NAME}</span>
            </h2>
            <div className="w-24 h-1 mx-auto mt-4 rounded-full" style={{ backgroundColor: ACCENT_COLOR }}></div>
        </div>

        <div className="max-w-4xl mx-auto space-y-6 text-lg text-gray-700">
            <p className="text-xl font-semibold leading-relaxed" style={{ color: PRIMARY_COLOR }}>
                **Sri Sai Exim** was established in 2015 with the vision of setting new standards in customs clearance and freight forwarding with combined decades of experience in customs clearance and International Freight Forwarding.
            </p>
            <p>
                Over the years, we have enriched our experience in various departments including **Customs Clearance, Warehousing, Refunds, Track & Trace Capabilities, Goods, Insurance Facilities, EOU, STPI, SEZ, JDGFT, and Central Excise Import and Export.**
            </p>
            <p>
                We have a wide array of expertise in international transportation, both **Air and Sea**. Our Innovation, Adaptability, Leadership, and Teamwork have enabled us to elevate our service to new heights. We continuously invest in the latest technologies and support it with a constant study of market conditions, this allows us to offer innovative solutions that are customized for each customer's specific requirements.
            </p>

            <div className="mt-10 p-6 rounded-xl border border-dashed border-gray-300 bg-gray-50">
                <p className="font-bold text-gray-900 mb-3">Core Services Areas:</p>
                <div className="flex flex-wrap gap-4 text-sm font-medium">
                    {['Air Freight Services in India', 'Ocean Freight Services in India', 'Surface Transportation Services in India', 'Logistics & Transportation Services in India', 'DG Certification Services in India'].map(service => (
                        <span key={service} className="px-3 py-1 rounded-full text-white shadow-md" style={{ backgroundColor: PRIMARY_COLOR }}>
                            {service}
                        </span>
                    ))}
                </div>
            </div>

            <div className="mt-10 pt-6 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center">
                <p className="text-base text-gray-600">
                    For all inquiries, please call <a href="tel:+916363732815" className="font-bold hover:text-accent" style={{ color: PRIMARY_COLOR }}>+91 63637 32815</a> or reach out below.
                </p>
                <button
                    onClick={() => setPage('contact')}
                    className="mt-4 sm:mt-0 px-8 py-3 text-base font-semibold rounded-lg text-white shadow-lg transition duration-300 transform hover:scale-[1.02]"
                    style={{ backgroundColor: ACCENT_COLOR }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = PRIMARY_COLOR}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = ACCENT_COLOR}
                >
                    Contact Now
                </button>
            </div>
        </div>
        <div className="max-w-4xl mx-auto mt-16 text-center text-xs text-gray-400">
            Copyright © Sri Sai Exim 2021, All Rights Reserved, Designed by Druva Karthik
        </div>
    </SectionWrapper>
);

// Team Page - Now uses the updated TEAM_MEMBERS data
const TeamPage = ({ setPage }) => {
    return (
        <SectionWrapper id="team-page" className="bg-gray-50">
            <div className="text-center mb-16">
                <p className="text-gray-500 text-sm mb-1">
                    Home / <span style={{ color: PRIMARY_COLOR }}>Our Team</span>
                </p>
                <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
                    Meet Our <span style={{ color: ACCENT_COLOR }}>Expert Team</span>
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    The leadership that makes global logistics seamless—united by experience, passion, and a commitment to excellence.
                </p>
                <div className="w-24 h-1 mx-auto mt-4 rounded-full" style={{ backgroundColor: PRIMARY_COLOR }}></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-center">
                {TEAM_MEMBERS.map((member, index) => {
                    const ref = useRef(null);
                    const inView = useInViewAnimation(ref);
                    return (
                        <div
                            key={member.name}
                            ref={ref}
                            className={`p-6 bg-white rounded-xl shadow-xl text-center transition duration-700 ease-out transform hover:-translate-y-2 hover:shadow-2xl hover:border-accent border-b-4 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${TEAM_MEMBERS.length < 3 ? 'mx-auto w-full max-w-sm sm:max-w-none' : ''}`}
                            style={{ animationDelay: `${index * 0.15}s`, borderColor: ACCENT_COLOR }}
                        >
                            <img
                                src={member.image}
                                alt={member.name}
                                className="w-32 h-32 mx-auto mb-4 rounded-full object-cover border-4 border-primary shadow-lg"
                                style={{ borderColor: PRIMARY_COLOR }}
                                onError={(e) => e.target.src = `https://placehold.co/200x200/${ACCENT_COLOR.slice(1)}/000000?text=${member.name.split(' ')[0]}`}
                            />
                            <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                            <p className="text-sm font-semibold mb-3" style={{ color: PRIMARY_COLOR }}>{member.title}</p>
                            <p className="text-gray-600 italic text-sm">"{member.motto}"</p>
                        </div>
                    );
                })}

                {/* Contact CTA below the team members */}
                <div className="sm:col-span-2 lg:col-span-4 text-center mt-12 p-8 bg-primary rounded-xl shadow-2xl" style={{ backgroundColor: PRIMARY_COLOR }}>
                    <p className="text-xl font-light text-white mb-4">
                        For all inquiries, please call <span className="font-bold text-accent" style={{ color: ACCENT_COLOR }}>+91 63637 32815</span> or reach out below.
                    </p>
                    <button
                        onClick={() => setPage('contact')}
                        className="mt-4 px-10 py-3 text-lg font-semibold rounded-lg text-gray-900 shadow-xl transition duration-300 transform hover:scale-[1.02]"
                        style={{ backgroundColor: ACCENT_COLOR }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = PRIMARY_COLOR}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = ACCENT_COLOR}
                    >
                        Contact Now
                    </button>
                </div>
            </div>
        </SectionWrapper>
    );
};


const ServicesPage = () => (
    <SectionWrapper id="services-page" className="bg-gray-50">
        <div className="text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-2" style={{ color: ACCENT_COLOR }}>
                What we offer
            </p>

            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
                <span style={{ color: PRIMARY_COLOR }}>Our </span>Expertise
            </h2>
            <p className="text-xl text-gray-600">
                We have a wide array of expertise in international transportation both air and sea Our Innovation Adaptability, Leadership and Team work have enabled us to elevate our service to new heights. We Continuously Invest in the latest technologies and support it with a constant study of market conditions, this allows us to offer innovative solutions that are customized for each customer specific requirements.
            </p>
        </div>

        {/* This services grid uses the icon-based ServiceCard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICE_CARDS.map((service, index) => (
                // Note: The description used here is the full, original description
                <ServiceCard key={service.id} {...service} index={index} />
            ))}
        </div>
    </SectionWrapper>
);

const ContactPage = () => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', location: '', message: '' });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('sending');
        // Simulate API call delay
        setTimeout(() => {
            console.log('Form Submitted:', formData);
            setStatus('success');
            // Reset form data after success
            setTimeout(() => {
                setFormData({ name: '', email: '', phone: '', location: '', message: '' });
                setStatus('');
            }, 3000);
        }, 1500);
    };

    return (
        <SectionWrapper id="contact-page" className="bg-gray-100">
            <div className="text-center mb-12">
                <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-2" style={{ color: ACCENT_COLOR }}>
                    Get in touch
                </p>
                <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
                    Ready to Ship? <span style={{ color: ACCENT_COLOR }}>Contact Us</span>
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Let's discuss your freight forwarding and logistics needs today.
                </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                {/* Contact Form - Left Column */}
                <div className="p-8 bg-white rounded-xl shadow-2xl">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Input: Name */}
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                id="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:border-primary focus:ring-primary transition"
                                style={{ '--primary': PRIMARY_COLOR }}
                            />
                        </div>
                        {/* Input: Email */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                id="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:border-primary focus:ring-primary transition"
                                style={{ '--primary': PRIMARY_COLOR }}
                            />
                        </div>
                        {/* Input: Phone */}
                        <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                id="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:border-primary focus:ring-primary transition"
                                style={{ '--primary': PRIMARY_COLOR }}
                            />
                        </div>
                        {/* Input: Location */}
                        <div>
                            <label htmlFor="location" className="block text-sm font-medium text-gray-700">Origin/Destination (City/Port)</label>
                            <input
                                type="text"
                                name="location"
                                id="location"
                                value={formData.location}
                                onChange={handleChange}
                                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:border-primary focus:ring-primary transition"
                                style={{ '--primary': PRIMARY_COLOR }}
                            />
                        </div>
                        {/* Input: Message */}
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-gray-700">Your Inquiry/Cargo Details</label>
                            <textarea
                                name="message"
                                id="message"
                                rows="4"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:border-primary focus:ring-primary transition"
                                style={{ '--primary': PRIMARY_COLOR }}
                            ></textarea>
                        </div>

                        {/* Status Message */}
                        {status === 'success' && (
                            <div className="flex items-center p-3 text-sm font-medium text-green-700 bg-green-100 rounded-lg">
                                <CheckCircle className="w-5 h-5 mr-2" />
                                Your message has been sent successfully! We will respond shortly.
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={status === 'sending' || status === 'success'}
                            className={`w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-bold rounded-lg shadow-lg text-white transition duration-300 ${status === 'sending' || status === 'success' ? 'opacity-60 cursor-not-allowed' : 'hover:scale-[1.01] hover:shadow-xl'}`}
                            style={{ backgroundColor: status === 'success' ? '#10B981' : PRIMARY_COLOR }}
                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = status === 'success' ? '#059669' : ACCENT_COLOR}
                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = status === 'success' ? '#10B981' : PRIMARY_COLOR}
                        >
                            {status === 'sending' ? (
                                <>
                                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                    Sending...
                                </>
                            ) : status === 'success' ? (
                                <>
                                    <CheckCircle className="w-5 h-5 mr-2" />
                                    Message Sent!
                                </>
                            ) : (
                                <>
                                    Send Inquiry <Send className="w-4 h-4 ml-2" />
                                </>
                            )}
                        </button>
                    </form>
                </div>
                
                {/* Contact Info - Right Column */}
                <div className="space-y-8 p-8 lg:p-10 rounded-xl shadow-inner border-t-4" style={{ borderColor: PRIMARY_COLOR, backgroundColor: '#FFFFFF' }}>
                    <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Contact Details</h3>
                    
                    {/* Phone */}
                    <div className="flex items-start space-x-4">
                        <Phone className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: ACCENT_COLOR }} />
                        <div>
                            <p className="text-sm font-medium text-gray-500 uppercase">Call Us</p>
                            <a href="tel:+916363732815" className="text-lg font-semibold text-gray-800 hover:text-primary transition" style={{ color: PRIMARY_COLOR }}>+91 63637 32815</a>
                            <p className="text-sm text-gray-600">Mon - Sat, 9:00 AM - 6:00 PM IST</p>
                        </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-start space-x-4">
                        <Mail className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: ACCENT_COLOR }} />
                        <div>
                            <p className="text-sm font-medium text-gray-500 uppercase">Email Us</p>
                            <a href="mailto:support@srisaiexim.in" className="text-lg font-semibold text-gray-800 hover:text-primary transition" style={{ color: PRIMARY_COLOR }}>support@srisaiexim.in</a>
                            <p className="text-sm text-gray-600">We aim to respond within 24 hours.</p>
                        </div>
                    </div>

                    {/* Address */}
                    <div className="flex items-start space-x-4">
                        <MapPin className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: ACCENT_COLOR }} />
                        <div>
                            <p className="text-sm font-medium text-gray-500 uppercase">Our Location</p>
                            <p className="text-lg font-semibold text-gray-800">No. 11/1, II Cross, 10th Main, Goraguntepalya, <br />Bengaluru, Karnataka 560022</p>
                        </div>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
};

// --- Footer Component ---
const Footer = ({ setPage }) => {
    const handleLinkClick = (page) => {
        setPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className=" text-white pt-16 pb-8 font-poppins border-t-4" style={{ borderColor: ACCENT_COLOR , backgroundColor: '#baecfb'}}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-b border-gray-700 pb-10">
                    {/* Column 1: Logo & Mission */}
                    <div className="col-span-2 md:col-span-1 space-y-4">
                        <SriSaiEximLogo className="w-8 h-8" onClick={() => handleLinkClick('home')} />
                        <p className="text-sm text-gray-400 max-w-xs">
                            Dedicated to providing hassle-free, timely, and cost-effective logistics and customs solutions worldwide.
                        </p>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-bold mb-3" style={{ color: ACCENT_COLOR }}>Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            {PAGE_LINKS.map(link => (
                                <li key={link.page}>
                                    <button
                                        onClick={() => handleLinkClick(link.page)}
                                        className="text-gray-400 hover:text-primary transition duration-300 text-left"
                                        style={{ color: PRIMARY_COLOR, '--primary': PRIMARY_COLOR }}
                                        onMouseEnter={(e) => e.currentTarget.style.color = ACCENT_COLOR}
                                        onMouseLeave={(e) => e.currentTarget.style.color = PRIMARY_COLOR}
                                    >
                                        {link.name}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Services */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-bold mb-3" style={{ color: ACCENT_COLOR }}>Our Services</h4>
                        <ul className="space-y-2 text-sm">
                            {SERVICE_CARDS.map(service => (
                                <li key={service.id}>
                                    <button
                                        onClick={() => handleLinkClick('services')}
                                        className="text-gray-400 hover:text-primary transition duration-300 text-left"
                                        style={{ color: PRIMARY_COLOR, '--primary': PRIMARY_COLOR }}
                                        onMouseEnter={(e) => e.currentTarget.style.color = ACCENT_COLOR}
                                        onMouseLeave={(e) => e.currentTarget.style.color = PRIMARY_COLOR}
                                    >
                                        {service.title}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Contact Info */}
                    <div className="space-y-4 col-span-2 md:col-span-1">
                        <h4 className="text-lg font-bold mb-3" style={{ color: ACCENT_COLOR }}>Reach Us</h4>
                        <div className="flex items-center space-x-3 text-sm">
                            <MapPin className="w-5 h-5 text-accent" style={{ color: ACCENT_COLOR }} />
                            <p className="text-gray-400">Goraguntepalya, Bengaluru, 560022</p>
                        </div>
                        <div className="flex items-center space-x-3 text-sm">
                            <Phone className="w-5 h-5 text-accent" style={{ color: ACCENT_COLOR }} />
                            <a href="tel:+916363732815" className="text-gray-400 hover:text-primary transition" style={{ color: PRIMARY_COLOR, '--primary': PRIMARY_COLOR }}>+91 63637 32815</a>
                        </div>
                        <div className="flex items-center space-x-3 text-sm">
                            <Mail className="w-5 h-5 text-accent" style={{ color: ACCENT_COLOR }} />
                            <a href="mailto:support@srisaiexim.in" className="text-gray-400 hover:text-primary transition" style={{ color: PRIMARY_COLOR, '--primary': PRIMARY_COLOR }}>support@srisaiexim.in</a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                    <p className="mb-2 md:mb-0">
                        © {new Date().getFullYear()} {COMPANY_NAME}. All Rights Reserved.
                    </p>
                   
                </div>
            </div>
        </footer>
    );
};


// --- Main App Component ---
export default function App() {
    const [currentPage, setPage] = useState('home');

    const renderPage = () => {
        switch (currentPage) {
            case 'home':
                return <HomePage setPage={setPage} />;
            case 'about':
                return <AboutUsPage setPage={setPage} />;
            case 'team':
                return <TeamPage setPage={setPage} />;
            case 'services':
                return <ServicesPage />;
            case 'contact':
                return <ContactPage />;
            default:
                return <HomePage setPage={setPage} />;
        }
    };
    
    // Custom CSS for Poppins font and the Logo Carousel infinite scroll animation
    const globalStyles = `
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@100;200;300;400;500;600;700;800;900&display=swap');
        
        body { font-family: 'Poppins', sans-serif; }

        /* Custom Keyframes for Logo Carousel */
        @keyframes logo-scroll {
            0% {
                transform: translateX(0);
            }
            100% {
                /* Moves the container exactly halfway, creating an infinite loop effect */
                transform: translateX(-50%); 
            }
        }
        
        /* Apply animation to the container holding the double list of logos */
        .logo-scroll-container {
            animation: logo-scroll 35s linear infinite;
            width: 200%; /* Important: needs to be double the visible width to hold two sets of logos */
        }
    `;


    return (
        <div className="min-h-screen bg-gray-50">
            {/* Global Styles for the App, including Poppins font and carousel animation */}
            <style dangerouslySetInnerHTML={{ __html: globalStyles }} />
            
            <Header setPage={setPage} />
            <main>
                {renderPage()}
            </main>
            <Footer setPage={setPage} />
        </div>
    );
};
