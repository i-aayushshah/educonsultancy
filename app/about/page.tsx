import Link from 'next/link';

export default function About() {
    return (
        <main className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative min-h-[60vh] overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.pexels.com/photos/7713351/pexels-photo-7713351.jpeg"
                        alt="Students celebrating"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 via-primary-800/85 to-primary-700/80"></div>
                </div>

                <div className="container-custom relative z-10 py-32">
                    <div className="max-w-3xl">
                        <span className="inline-block bg-white/20 backdrop-blur-sm text-white px-5 py-2 rounded-full text-sm font-semibold mb-6">
                            ✨ About GlobalEdu
                        </span>
                        <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6 leading-tight">
                            Your Trusted Partner in <span className="text-primary-200">Global Education</span>
                        </h1>
                        <p className="text-xl text-white/90 leading-relaxed">
                            Since 2006, we have been helping students achieve their dreams of studying abroad with personalized guidance and unwavering support.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission & Vision Section */}
            <section className="section-padding bg-gradient-to-b from-slate-50 to-white">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-8">
                        {/* Mission */}
                        <div className="group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500">
                            <div className="absolute inset-0">
                                <img
                                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=500&fit=crop"
                                    alt="Team collaboration"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/95 via-primary-900/70 to-primary-900/40"></div>
                            </div>
                            <div className="relative p-10 min-h-[350px] flex flex-col justify-end text-white">
                                <span className="text-6xl mb-4">🎯</span>
                                <h2 className="text-3xl font-heading font-bold mb-4">Our Mission</h2>
                                <p className="text-white/90 leading-relaxed">
                                    To empower students with the knowledge, resources, and support they need to pursue quality education abroad. We strive to simplify the complex journey of international education.
                                </p>
                            </div>
                        </div>

                        {/* Vision */}
                        <div className="group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500">
                            <div className="absolute inset-0">
                                <img
                                    src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&h=500&fit=crop"
                                    alt="Students graduating"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-accent-900/95 via-accent-900/70 to-accent-900/40"></div>
                            </div>
                            <div className="relative p-10 min-h-[350px] flex flex-col justify-end text-white">
                                <span className="text-6xl mb-4">🌟</span>
                                <h2 className="text-3xl font-heading font-bold mb-4">Our Vision</h2>
                                <p className="text-white/90 leading-relaxed">
                                    To be the most trusted education consultancy in South Asia, recognized for our integrity, excellence, and commitment to student success worldwide.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Story Section */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Image */}
                        <div className="relative">
                            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=700&h=600&fit=crop"
                                    alt="Our team"
                                    className="w-full h-[550px] object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-8 -right-8 w-72 h-72 bg-gradient-to-br from-primary-100 to-accent-100 rounded-3xl -z-10"></div>

                            {/* Experience Badge */}
                            <div className="absolute -bottom-6 -left-6 bg-white rounded-3xl shadow-2xl p-8 border border-primary-100">
                                <div className="text-5xl font-heading font-bold text-primary-600">18+</div>
                                <div className="text-slate-600 font-medium">Years of Excellence</div>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="space-y-6">
                            <span className="text-primary-600 font-semibold uppercase tracking-wider text-sm">📖 Our Story</span>
                            <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-800">
                                From a Small Office to <span className="text-primary-600">15 Locations</span>
                            </h2>
                            <div className="space-y-4 text-slate-600 leading-relaxed text-lg">
                                <p>
                                    GlobalEdu began in 2006 with a simple mission: to help students access quality education abroad. What started as a small office has grown into one of the most trusted education consultancies.
                                </p>
                                <p>
                                    Today, we operate from 15 locations, serving thousands of students annually. Our team of 50+ certified counselors brings expertise from all major study destinations.
                                </p>
                            </div>

                            <div className="grid grid-cols-3 gap-6 pt-6">
                                <div className="text-center p-4 bg-primary-50 rounded-2xl">
                                    <div className="text-3xl font-bold text-primary-600 font-display">10K+</div>
                                    <div className="text-sm text-slate-600">Students</div>
                                </div>
                                <div className="text-center p-4 bg-accent-50 rounded-2xl">
                                    <div className="text-3xl font-bold text-accent-600 font-display">200+</div>
                                    <div className="text-sm text-slate-600">Universities</div>
                                </div>
                                <div className="text-center p-4 bg-warm-50 rounded-2xl">
                                    <div className="text-3xl font-bold text-warm-600 font-display">97%</div>
                                    <div className="text-sm text-slate-600">Success</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section-padding bg-gradient-to-b from-slate-50 to-white">
                <div className="container-custom">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-primary-600 font-semibold uppercase tracking-wider text-sm">💎 Why Choose Us</span>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-800 mt-4 mb-6">
                            What Sets Us <span className="text-primary-600">Apart</span>
                        </h2>
                        <p className="text-lg text-slate-600">
                            We're not just consultants—we're your partners in achieving your education dreams.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                title: 'Certified Counselors',
                                description: 'All our counselors are certified with extensive training and expertise.',
                                image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=300&fit=crop',
                                emoji: '🎓'
                            },
                            {
                                title: '12+ Countries',
                                description: 'Study opportunities in USA, UK, Canada, Australia, Germany, and more.',
                                image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5ce?w=400&h=300&fit=crop',
                                emoji: '🌍'
                            },
                            {
                                title: 'Scholarship Access',
                                description: 'Access to $10M+ in scholarships annually. 300+ students on full scholarships.',
                                image: 'https://images.unsplash.com/photo-1579621970795-87facc2f976d?w=400&h=300&fit=crop',
                                emoji: '💰'
                            },
                            {
                                title: '97% Visa Success',
                                description: 'Our meticulous documentation ensures the highest visa approval rates.',
                                image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop',
                                emoji: '✅'
                            },
                            {
                                title: 'Personalized Support',
                                description: 'Each student gets a dedicated counselor who understands their goals.',
                                image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=300&fit=crop',
                                emoji: '🤝'
                            },
                            {
                                title: 'Career Guidance',
                                description: 'Post-study work support and career counseling for global careers.',
                                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
                                emoji: '💼'
                            },
                        ].map((item, index) => (
                            <div key={index} className="group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white">
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                                    <div className="absolute bottom-4 left-4 text-4xl">{item.emoji}</div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-heading font-bold text-slate-800 mb-2">{item.title}</h3>
                                    <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section Preview */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-primary-600 font-semibold uppercase tracking-wider text-sm">👥 Our Team</span>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-800 mt-4 mb-6">
                            Meet Our <span className="text-primary-600">Leadership</span>
                        </h2>
                        <p className="text-lg text-slate-600">
                            Our experienced leadership team brings decades of expertise in international education.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { name: 'Rajesh Shrestha', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop' },
                            { name: 'Anita Gurung', role: 'Director of Operations', image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop' },
                            { name: 'Sunil Thapa', role: 'Head of Counseling', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop' },
                        ].map((member, index) => (
                            <div key={index} className="text-center group">
                                <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden shadow-xl group-hover:shadow-2xl transition-shadow duration-500">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                </div>
                                <h3 className="text-xl font-heading font-bold text-slate-800">{member.name}</h3>
                                <p className="text-primary-600">{member.role}</p>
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
                            src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1200&h=500&fit=crop"
                            alt="Students"
                            className="w-full h-[400px] object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/95 to-primary-700/85"></div>

                        <div className="absolute inset-0 flex items-center">
                            <div className="container-custom text-white text-center w-full">
                                <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
                                    Start Your Journey With Us
                                </h2>
                                <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
                                    Join thousands of students who have achieved their dream of studying abroad with GlobalEdu.
                                </p>
                                <Link href="/contact" className="inline-block bg-white text-primary-700 font-semibold py-4 px-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                                    Get Free Consultation
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
