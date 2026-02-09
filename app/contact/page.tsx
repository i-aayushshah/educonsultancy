import Link from 'next/link';

export default function Contact() {
    return (
        <main className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative min-h-[50vh] overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1920"
                        alt="Contact us"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 via-primary-800/85 to-accent-700/80"></div>
                </div>

                <div className="container-custom relative z-10 py-24">
                    <div className="max-w-3xl">
                        <span className="inline-block bg-white/20 backdrop-blur-sm text-white px-5 py-2 rounded-full text-sm font-semibold mb-6">
                            📞 Get In Touch
                        </span>
                        <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6 leading-tight">
                            Let's Start Your <span className="text-primary-200">Journey Together</span>
                        </h1>
                        <p className="text-xl text-white/90 leading-relaxed">
                            Ready to take the first step towards your international education? Our expert counselors are here to help you every step of the way.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Info Cards */}
            <section className="relative -mt-16 z-20 pb-12">
                <div className="container-custom">
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            {
                                icon: '📍',
                                title: 'Visit Us',
                                details: ['Head Office: Kathmandu, Nepal', 'Putalisadak, Kathmandu 44600'],
                                action: 'Get Directions',
                                href: 'https://maps.google.com'
                            },
                            {
                                icon: '📞',
                                title: 'Call Us',
                                details: ['+977 1-4444444', '+977 1-5555555'],
                                action: 'Call Now',
                                href: 'tel:+9771444444'
                            },
                            {
                                icon: '✉️',
                                title: 'Email Us',
                                details: ['info@globaledupro.com', 'admission@globaledupro.com'],
                                action: 'Send Email',
                                href: 'mailto:info@globaledupro.com'
                            },
                        ].map((item, index) => (
                            <div key={index} className="bg-white rounded-3xl shadow-xl p-8 text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-slate-100">
                                <div className="text-5xl mb-4">{item.icon}</div>
                                <h3 className="text-xl font-heading font-bold text-slate-800 mb-4">{item.title}</h3>
                                {item.details.map((detail, i) => (
                                    <p key={i} className="text-slate-600 text-sm">{detail}</p>
                                ))}
                                <a href={item.href} className="inline-block mt-4 text-primary-600 font-semibold hover:text-primary-700 transition-colors">
                                    {item.action} →
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form Section */}
            <section className="section-padding bg-gradient-to-b from-white to-slate-50">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-16">
                        {/* Left - Form */}
                        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10 border border-slate-100">
                            <div className="mb-8">
                                <span className="text-primary-600 font-semibold uppercase tracking-wider text-sm">💬 Free Consultation</span>
                                <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-800 mt-2">
                                    Send Us a Message
                                </h2>
                                <p className="text-slate-600 mt-2">Fill out the form below and our team will get back to you within 24 hours.</p>
                            </div>

                            <form className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">First Name *</label>
                                        <input
                                            type="text"
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all outline-none"
                                            placeholder="John"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">Last Name *</label>
                                        <input
                                            type="text"
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all outline-none"
                                            placeholder="Doe"
                                        />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">Email Address *</label>
                                        <input
                                            type="email"
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all outline-none"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number *</label>
                                        <input
                                            type="tel"
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all outline-none"
                                            placeholder="+977 98XXXXXXXX"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Interested Country</label>
                                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all outline-none bg-white">
                                        <option value="">Select a country</option>
                                        <option value="usa">🇺🇸 USA</option>
                                        <option value="uk">🇬🇧 United Kingdom</option>
                                        <option value="canada">🇨🇦 Canada</option>
                                        <option value="australia">🇦🇺 Australia</option>
                                        <option value="germany">🇩🇪 Germany</option>
                                        <option value="newzealand">🇳🇿 New Zealand</option>
                                        <option value="japan">🇯🇵 Japan</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Service Required</label>
                                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all outline-none bg-white">
                                        <option value="">Select a service</option>
                                        <option value="counseling">Student Counseling</option>
                                        <option value="ielts">IELTS/TOEFL Preparation</option>
                                        <option value="visa">Visa Assistance</option>
                                        <option value="scholarship">Scholarship Guidance</option>
                                        <option value="university">University Placement</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Your Message</label>
                                    <textarea
                                        rows={4}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all outline-none resize-none"
                                        placeholder="Tell us about your study abroad goals..."
                                    ></textarea>
                                </div>

                                <button type="submit" className="w-full btn-primary text-center justify-center">
                                    Send Message 🚀
                                </button>
                            </form>
                        </div>

                        {/* Right - Info & Image */}
                        <div className="space-y-8">
                            {/* Image */}
                            <div className="relative rounded-3xl overflow-hidden shadow-xl h-[300px]">
                                <img
                                    src="https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=700"
                                    alt="Our office"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                                <div className="absolute bottom-6 left-6 right-6 text-white">
                                    <h3 className="text-xl font-heading font-bold">Visit Our Office</h3>
                                    <p className="text-white/80 text-sm">Monday - Friday: 9:00 AM - 6:00 PM</p>
                                </div>
                            </div>

                            {/* Office Hours */}
                            <div className="bg-white rounded-3xl shadow-xl p-8 border border-slate-100">
                                <h3 className="text-xl font-heading font-bold text-slate-800 mb-6 flex items-center gap-2">
                                    🕐 Office Hours
                                </h3>
                                <div className="space-y-4">
                                    {[
                                        { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM', status: 'open' },
                                        { day: 'Saturday', hours: '10:00 AM - 4:00 PM', status: 'open' },
                                        { day: 'Sunday', hours: 'Closed', status: 'closed' },
                                    ].map((item, index) => (
                                        <div key={index} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
                                            <span className="text-slate-700 font-medium">{item.day}</span>
                                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${item.status === 'open' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                                }`}>
                                                {item.hours}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Quick Actions */}
                            <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-3xl p-8 text-white">
                                <h3 className="text-xl font-heading font-bold mb-4">Need Immediate Help?</h3>
                                <p className="text-primary-100 mb-6">Call us directly for urgent inquiries or schedule a video consultation.</p>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <a href="tel:+9771444444" className="flex-1 bg-white text-primary-700 font-semibold py-3 px-6 rounded-xl text-center hover:bg-primary-50 transition-colors">
                                        📞 Call Now
                                    </a>
                                    <a href="#" className="flex-1 bg-white/20 text-white font-semibold py-3 px-6 rounded-xl text-center hover:bg-white/30 transition-colors border border-white/30">
                                        📹 Video Call
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Branches Section */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <span className="text-primary-600 font-semibold uppercase tracking-wider text-sm">📍 Our Locations</span>
                        <h2 className="text-4xl font-heading font-bold text-slate-800 mt-4 mb-6">
                            Find Us <span className="text-primary-600">Near You</span>
                        </h2>
                        <p className="text-lg text-slate-600">
                            We have 15 branches across Nepal to serve you better.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { city: 'Kathmandu', address: 'Putalisadak, Kathmandu', phone: '+977 1-4444444', image: 'https://images.pexels.com/photos/2104882/pexels-photo-2104882.jpeg?auto=compress&cs=tinysrgb&w=300' },
                            { city: 'Pokhara', address: 'Lakeside, Pokhara', phone: '+977 61-123456', image: 'https://images.pexels.com/photos/2104882/pexels-photo-2104882.jpeg?auto=compress&cs=tinysrgb&w=300' },
                            { city: 'Chitwan', address: 'Bharatpur, Chitwan', phone: '+977 56-123456', image: 'https://images.pexels.com/photos/2104882/pexels-photo-2104882.jpeg?auto=compress&cs=tinysrgb&w=300' },
                            { city: 'Butwal', address: 'Traffic Chowk, Butwal', phone: '+977 71-123456', image: 'https://images.pexels.com/photos/2104882/pexels-photo-2104882.jpeg?auto=compress&cs=tinysrgb&w=300' },
                        ].map((branch, index) => (
                            <div key={index} className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-slate-100">
                                <div className="relative h-32 overflow-hidden">
                                    <img
                                        src={branch.image}
                                        alt={branch.city}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                                    <div className="absolute bottom-3 left-3">
                                        <h3 className="text-white font-heading font-bold text-lg">{branch.city}</h3>
                                    </div>
                                </div>
                                <div className="p-4">
                                    <p className="text-slate-600 text-sm mb-2">{branch.address}</p>
                                    <a href={`tel:${branch.phone}`} className="text-primary-600 text-sm font-semibold hover:text-primary-700">
                                        {branch.phone}
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-8">
                        <Link href="#" className="btn-text">
                            View All 15 Branches
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="section-padding bg-slate-50">
                <div className="container-custom">
                    <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                        <div className="h-[400px] bg-slate-200 relative">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.2693534990224!2d85.32023617547!3d27.708955576180776!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb190a74aa1f23%3A0x74ebef82ad0e5c15!2sPutalisadak%2C%20Kathmandu%2044600!5e0!3m2!1sen!2snp!4v1707486000000!5m2!1sen!2snp"
                                className="w-full h-full border-0"
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                        <div className="p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                            <div>
                                <h3 className="text-xl font-heading font-bold text-slate-800">GlobalEdu Consultancy - Head Office</h3>
                                <p className="text-slate-600">Putalisadak, Kathmandu 44600, Nepal</p>
                            </div>
                            <a
                                href="https://maps.google.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary"
                            >
                                Get Directions
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <span className="text-primary-600 font-semibold uppercase tracking-wider text-sm">❓ FAQ</span>
                        <h2 className="text-4xl font-heading font-bold text-slate-800 mt-4 mb-6">
                            Frequently Asked <span className="text-primary-600">Questions</span>
                        </h2>
                    </div>

                    <div className="max-w-3xl mx-auto space-y-4">
                        {[
                            { q: 'How do I start the consultation process?', a: 'Simply fill out the contact form above or call us directly. Our counselor will schedule a free 30-minute consultation to understand your goals and guide you through the process.' },
                            { q: 'Is the first consultation free?', a: 'Yes! Your first consultation is completely free. We believe in understanding your needs before discussing any services or fees.' },
                            { q: 'How long does the visa process take?', a: 'Visa processing times vary by country. Generally, it takes 2-8 weeks. Our team will provide you with accurate timelines based on your specific destination.' },
                            { q: 'Do you provide IELTS/TOEFL training?', a: 'Yes, we offer comprehensive test preparation classes for IELTS, TOEFL, PTE, GRE, GMAT, and SAT with experienced trainers and personalized coaching.' },
                        ].map((faq, index) => (
                            <div key={index} className="bg-slate-50 rounded-2xl p-6 hover:bg-slate-100 transition-colors">
                                <h4 className="font-heading font-bold text-slate-800 mb-2">{faq.q}</h4>
                                <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
