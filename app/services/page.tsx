import Link from 'next/link';

export default function Services() {
    const mainServices = [
        {
            step: '01',
            title: 'Student Counseling',
            subtitle: 'Personalized Guidance',
            description: 'Our certified counselors provide one-on-one guidance tailored to your academic background, career goals, and personal preferences.',
            features: ['Profile assessment', 'Course & university shortlisting', 'Career path planning', 'Budget planning'],
            image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700&h=500&fit=crop',
            emoji: '🎯'
        },
        {
            step: '02',
            title: 'Test Preparation',
            subtitle: 'Score Higher',
            description: 'Our expert trainers help you achieve your target scores in IELTS, TOEFL, PTE, GRE, GMAT, and SAT with proven methods.',
            features: ['Expert-led training', 'Mock tests & practice', 'One-on-one coaching', 'Flexible timings'],
            image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=700&h=500&fit=crop',
            emoji: '📚'
        },
        {
            step: '03',
            title: 'University Placement',
            subtitle: 'Your Dream University',
            description: 'With partnerships across 200+ universities in 12 countries, we help you find the perfect match for your goals.',
            features: ['University research', 'Application preparation', 'SOP guidance', 'Admission follow-up'],
            image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=700&h=500&fit=crop',
            emoji: '🏛️'
        },
        {
            step: '04',
            title: 'Visa Assistance',
            subtitle: '97% Success Rate',
            description: 'Our visa experts ensure you have the best chance of approval with thorough documentation and interview preparation.',
            features: ['Document checklist', 'Financial guidance', 'Mock interviews', 'Application support'],
            image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=700&h=500&fit=crop',
            emoji: '✈️'
        },
    ];

    return (
        <main className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative min-h-[60vh] overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1920&h=800&fit=crop"
                        alt="Students in classroom"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 via-primary-800/85 to-accent-700/80"></div>
                </div>

                <div className="container-custom relative z-10 py-32">
                    <div className="max-w-3xl">
                        <span className="inline-block bg-white/20 backdrop-blur-sm text-white px-5 py-2 rounded-full text-sm font-semibold mb-6">
                            🚀 Our Services
                        </span>
                        <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6 leading-tight">
                            Comprehensive Support for Your <span className="text-primary-200">Study Abroad</span> Journey
                        </h1>
                        <p className="text-xl text-white/90 leading-relaxed">
                            From initial counseling to post-arrival support, we provide end-to-end services to make your international education dreams come true.
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Services */}
            <section className="section-padding bg-gradient-to-b from-slate-50 to-white">
                <div className="container-custom">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-primary-600 font-semibold uppercase tracking-wider text-sm">📋 Our Process</span>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-800 mt-4 mb-6">
                            Your Journey in <span className="text-primary-600">4 Steps</span>
                        </h2>
                        <p className="text-lg text-slate-600">
                            We've simplified the complex study abroad process into four clear steps, with expert guidance at every stage.
                        </p>
                    </div>

                    <div className="space-y-24">
                        {mainServices.map((service, index) => (
                            <div
                                key={index}
                                className={`grid lg:grid-cols-2 gap-16 items-center ${index % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}
                            >
                                {/* Image */}
                                <div className={`relative ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                                    <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
                                        <img
                                            src={service.image}
                                            alt={service.title}
                                            className="w-full h-[400px] object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
                                        <div className="absolute top-6 left-6 text-6xl">{service.emoji}</div>
                                        <div className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl px-6 py-3 shadow-lg">
                                            <span className="text-4xl font-heading font-bold text-primary-600">{service.step}</span>
                                        </div>
                                    </div>
                                    <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gradient-to-br from-primary-100 to-accent-100 rounded-3xl -z-10"></div>
                                </div>

                                {/* Content */}
                                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                                    <div>
                                        <h3 className="text-3xl font-heading font-bold text-slate-800 mb-2">{service.title}</h3>
                                        <p className="text-primary-600 font-semibold">{service.subtitle}</p>
                                    </div>

                                    <p className="text-slate-600 leading-relaxed text-lg">
                                        {service.description}
                                    </p>

                                    <ul className="grid grid-cols-2 gap-4">
                                        {service.features.map((feature, fIndex) => (
                                            <li key={fIndex} className="flex items-center gap-3">
                                                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                                                    <span className="text-primary-600">✓</span>
                                                </div>
                                                <span className="text-slate-700 font-medium">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <Link href="/contact" className="btn-text inline-flex mt-4">
                                        Get Started
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Study Destinations */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-primary-600 font-semibold uppercase tracking-wider text-sm">🌍 Destinations</span>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-800 mt-4 mb-6">
                            Popular Study <span className="text-primary-600">Destinations</span>
                        </h2>
                        <p className="text-lg text-slate-600">
                            Explore opportunities in the world's top education destinations.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {[
                            { country: 'USA', flag: '🇺🇸', students: '2000+', image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=400&h=300&fit=crop' },
                            { country: 'UK', flag: '🇬🇧', students: '1500+', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&h=300&fit=crop' },
                            { country: 'Canada', flag: '🇨🇦', students: '1800+', image: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=400&h=300&fit=crop' },
                            { country: 'Australia', flag: '🇦🇺', students: '1200+', image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=400&h=300&fit=crop' },
                            { country: 'Germany', flag: '🇩🇪', students: '800+', image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=400&h=300&fit=crop' },
                            { country: 'New Zealand', flag: '🇳🇿', students: '500+', image: 'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=400&h=300&fit=crop' },
                        ].map((dest, index) => (
                            <Link
                                href={`/destinations/${dest.country.toLowerCase()}`}
                                key={index}
                                className="group rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                            >
                                <div className="relative h-48">
                                    <img
                                        src={dest.image}
                                        alt={dest.country}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
                                    <div className="absolute bottom-0 left-0 right-0 p-4">
                                        <div className="text-3xl mb-1">{dest.flag}</div>
                                        <h3 className="font-heading font-bold text-white text-lg">{dest.country}</h3>
                                        <div className="text-sm text-white/80">{dest.students} Students</div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Test Prep Section */}
            <section className="section-padding bg-gradient-to-br from-primary-700 via-primary-800 to-accent-800 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <img
                        src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1920&h=800&fit=crop"
                        alt="Study background"
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="container-custom relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <span className="inline-block bg-white/20 backdrop-blur-sm text-white px-5 py-2 rounded-full text-sm font-semibold">
                                📝 Test Preparation
                            </span>
                            <h2 className="text-4xl md:text-5xl font-heading font-bold">
                                Ace Your <span className="text-primary-200">English Tests</span>
                            </h2>
                            <p className="text-xl text-white/90 leading-relaxed">
                                Our expert trainers have helped thousands of students achieve their target scores. With personalized coaching and proven strategies, success is within reach.
                            </p>

                            <div className="grid grid-cols-3 gap-4">
                                {['IELTS', 'TOEFL', 'PTE', 'GRE', 'GMAT', 'SAT'].map((test) => (
                                    <div key={test} className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/20 hover:bg-white/25 transition-colors">
                                        <span className="font-heading font-bold text-lg">{test}</span>
                                    </div>
                                ))}
                            </div>

                            <Link href="/contact" className="inline-block bg-white text-primary-700 font-semibold py-4 px-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                Enroll Now
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { score: '8.0+', label: 'Avg IELTS Score', emoji: '🏆' },
                                { score: '110+', label: 'Avg TOEFL Score', emoji: '📊' },
                                { score: '5000+', label: 'Students Trained', emoji: '👥' },
                                { score: '98%', label: 'Target Score Rate', emoji: '🎯' },
                            ].map((stat, index) => (
                                <div key={index} className="bg-white/15 backdrop-blur-lg rounded-3xl p-6 text-center border border-white/20">
                                    <div className="text-4xl mb-2">{stat.emoji}</div>
                                    <div className="text-3xl font-heading font-bold text-white mb-1">{stat.score}</div>
                                    <div className="text-white/80 text-sm">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Additional Services */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-primary-600 font-semibold uppercase tracking-wider text-sm">➕ Additional Support</span>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-800 mt-4 mb-6">
                            Complete <span className="text-primary-600">Support</span> Services
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { title: 'Scholarship Guidance', desc: 'Access $10M+ in scholarships', emoji: '💰', image: 'https://images.unsplash.com/photo-1579621970795-87facc2f976d?w=400&h=300&fit=crop' },
                            { title: 'Pre-Departure Support', desc: 'Ready for your journey', emoji: '🧳', image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=300&fit=crop' },
                            { title: 'Accommodation Help', desc: 'Find the right housing', emoji: '🏠', image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop' },
                            { title: 'Insurance Assistance', desc: 'Health & travel coverage', emoji: '🛡️', image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&h=300&fit=crop' },
                            { title: 'Airport Pickup', desc: 'Seamless arrival support', emoji: '🚗', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=300&fit=crop' },
                            { title: 'Career Counseling', desc: 'Post-study work guidance', emoji: '💼', image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&h=300&fit=crop' },
                        ].map((service, index) => (
                            <div key={index} className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                                <div className="relative h-40">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                                    <div className="absolute top-4 left-4 text-3xl">{service.emoji}</div>
                                </div>
                                <div className="p-5 bg-white">
                                    <h3 className="font-heading font-bold text-slate-800 text-lg">{service.title}</h3>
                                    <p className="text-slate-500 text-sm">{service.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding bg-gradient-to-b from-slate-50 to-white">
                <div className="container-custom">
                    <div className="relative rounded-3xl overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&h=500&fit=crop"
                            alt="Students"
                            className="w-full h-[400px] object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 to-slate-800/85"></div>

                        <div className="absolute inset-0 flex items-center">
                            <div className="container-custom text-white text-center w-full">
                                <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
                                    Ready to Start Your Journey?
                                </h2>
                                <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
                                    Get a free consultation with our expert counselors and take the first step towards your international education dream.
                                </p>
                                <div className="flex flex-wrap justify-center gap-4">
                                    <Link href="/contact" className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-4 px-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                        Get Free Consultation
                                    </Link>
                                    <Link href="tel:+9771444444" className="bg-transparent border-2 border-white/50 text-white font-semibold py-4 px-10 rounded-2xl hover:bg-white/10 transition-all duration-300">
                                        Call: +977 1-4444444
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
