import Link from 'next/link';

export default function Home() {
  return (
    <main className="overflow-hidden">
      {/* Hero Section with Animated Elements */}
      <section className="relative min-h-[90vh] bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50 overflow-hidden">
        {/* Animated Background Circles */}
        <div className="absolute top-1/2 right-[20%] w-[500px] h-[500px]">
          <div className="absolute inset-0 rounded-full border border-dashed border-primary-200 animate-[spin_80s_linear_infinite]"></div>
          <div className="absolute inset-8 rounded-full border border-dashed border-red-300 animate-[spin_60s_linear_infinite_reverse]"></div>
          <div className="absolute inset-16 rounded-full border border-dashed border-primary-300 animate-[spin_40s_linear_infinite]"></div>
        </div>

        <div className="container-custom relative z-10 pt-16 md:pt-24 pb-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[70vh]">
            {/* Left Content */}
            <div className="space-y-8 animate-slide-up">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-slate-800 leading-tight">
                We Simplify{' '}
                <span className="text-primary-600">Global Education</span>{' '}
                and Career Opportunities
              </h1>

              <p className="text-lg text-slate-600 max-w-xl leading-relaxed font-sans">
                At GlobalEdu, we believe every student deserves the opportunity to achieve their academic and professional goals. We are driven by integrity, transparency, and personalized guidance.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link href="/contact" className="btn-primary inline-flex items-center gap-2 group">
                  GET STARTED
                  <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </Link>
                <Link href="/about" className="btn-secondary">
                  Learn More
                </Link>
              </div>
            </div>

            {/* Right Content - Hero Image with Floating Stats */}
            <div className="relative flex justify-center items-end">
              {/* Main Image Container */}
              <div className="relative z-10">
                <div className="w-[400px] h-[500px] rounded-[3rem] overflow-hidden shadow-2xl animate-float">
                  <img
                    src="/thumb-up-girl-with-circle-pattern-bg-SINGLE.png"
                    alt="Students celebrating graduation"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-900/50 to-transparent"></div>
                </div>
              </div>

              {/* Floating Stat Cards */}
              <div className="absolute top-10 -left-10 stat-card animate-float z-20">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden">
                    <img src="https://images.pexels.com/photos/335393/pexels-photo-335393.jpeg?auto=compress&cs=tinysrgb&w=100" alt="World" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-slate-800 font-display">15</div>
                    <div className="text-sm text-slate-500">Locations</div>
                  </div>
                </div>
              </div>

              <div className="absolute top-32 -right-6 stat-card animate-float-delayed z-20 max-w-[200px]">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden">
                    <img src="https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=100" alt="Scholarship" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-lg font-bold text-slate-800 font-display">300+</div>
                    <div className="text-sm text-slate-500">Full Scholarships</div>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-40 -left-16 stat-card animate-float z-20">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden">
                    <img src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=100" alt="Experience" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-slate-800 font-display">Since 2006</div>
                    <div className="text-sm text-slate-500">Experience</div>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-20 right-0 stat-card animate-float-delayed z-20">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden">
                    <img src="https://images.pexels.com/photos/1205651/pexels-photo-1205651.jpeg?auto=compress&cs=tinysrgb&w=100" alt="Success" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-slate-800 font-display">97%</div>
                    <div className="text-sm text-slate-500">Success Rate</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="bg-primary-700 py-6">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-white">
              <span className="text-primary-200 text-sm uppercase tracking-wider">Recent</span>
              <h3 className="text-2xl font-heading font-bold">Events</h3>
            </div>
            <div className="flex-1 overflow-hidden">
              <div className="flex gap-8 animate-marquee">
                {['University of Melbourne Info Session', 'UK Education Fair 2024', 'Canada Immigration Seminar', 'Australia Scholarship Workshop'].map((event, index) => (
                  <div key={index} className="flex-shrink-0 text-white/90 px-6 py-2 bg-white/10 rounded-full text-sm backdrop-blur-sm">
                    {event}
                  </div>
                ))}
              </div>
            </div>
            <Link href="#" className="text-white hover:text-primary-200 text-sm font-medium flex items-center gap-2 transition-colors">
              MORE EVENTS
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* World Map Section - Interactive */}
      <section className="section-padding bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-primary-600 font-semibold uppercase tracking-wider text-sm">🌍 Global Network</span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-800 mt-4 mb-6">
              Explore Top <span className="text-primary-600">Destinations</span>
            </h2>
            <p className="text-lg text-slate-600">
              We have partnered with top universities across twelve countries.
            </p>
          </div>

          {/* World Map Container */}
          <div className="relative bg-gradient-to-br from-blue-50 via-slate-50 to-blue-100 rounded-3xl p-8 md:p-12 overflow-hidden min-h-[500px]">
            {/* Map Image Background */}
            <div className="absolute inset-0 opacity-60">
              <img
                src="/Simplified_World_Map.svg.png"
                alt="World Map"
                className="w-full h-full object-contain"
              />
            </div>

            {/* Destination Markers */}
            <div className="relative z-10 h-[400px]">
              {/* USA - Central US */}
              <div className="absolute left-[16%] top-[35%] group cursor-pointer">
                <div className="relative">
                  <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse shadow-lg shadow-red-500/50"></div>
                  <div className="absolute -top-1 -left-1 w-6 h-6 bg-red-500/30 rounded-full animate-ping"></div>
                </div>
                <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white rounded-xl shadow-xl p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 z-50 min-w-[150px]">
                  <div className="text-center">
                    <span className="text-2xl">🇺🇸</span>
                    <h4 className="font-heading font-bold text-slate-800">USA</h4>
                    <p className="text-xs text-slate-500">50+ Universities</p>
                    <p className="text-xs text-primary-600 font-semibold">2000+ Students</p>
                  </div>
                </div>
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-medium text-slate-600 whitespace-nowrap">United States</span>
              </div>

              {/* Canada - Toronto area */}
              <div className="absolute left-[19%] top-[22%] group cursor-pointer">
                <div className="relative">
                  <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse shadow-lg shadow-red-500/50"></div>
                  <div className="absolute -top-1 -left-1 w-6 h-6 bg-red-500/30 rounded-full animate-ping"></div>
                </div>
                <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white rounded-xl shadow-xl p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 z-50 min-w-[150px]">
                  <div className="text-center">
                    <span className="text-2xl">🇨🇦</span>
                    <h4 className="font-heading font-bold text-slate-800">Canada</h4>
                    <p className="text-xs text-slate-500">40+ Universities</p>
                    <p className="text-xs text-primary-600 font-semibold">1800+ Students</p>
                  </div>
                </div>
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-medium text-slate-600 whitespace-nowrap">Canada</span>
              </div>

              {/* UK - British Isles */}
              <div className="absolute left-[44%] top-[22%] group cursor-pointer">
                <div className="relative">
                  <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse shadow-lg shadow-red-500/50"></div>
                  <div className="absolute -top-1 -left-1 w-6 h-6 bg-red-500/30 rounded-full animate-ping"></div>
                </div>
                <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white rounded-xl shadow-xl p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 z-50 min-w-[150px]">
                  <div className="text-center">
                    <span className="text-2xl">🇬🇧</span>
                    <h4 className="font-heading font-bold text-slate-800">United Kingdom</h4>
                    <p className="text-xs text-slate-500">35+ Universities</p>
                    <p className="text-xs text-primary-600 font-semibold">1500+ Students</p>
                  </div>
                </div>
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-medium text-slate-600 whitespace-nowrap">UK</span>
              </div>

              {/* Germany - Central Europe */}
              <div className="absolute left-[48%] top-[26%] group cursor-pointer">
                <div className="relative">
                  <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse shadow-lg shadow-red-500/50"></div>
                  <div className="absolute -top-1 -left-1 w-6 h-6 bg-red-500/30 rounded-full animate-ping"></div>
                </div>
                <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white rounded-xl shadow-xl p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 z-50 min-w-[150px]">
                  <div className="text-center">
                    <span className="text-2xl">🇩🇪</span>
                    <h4 className="font-heading font-bold text-slate-800">Germany</h4>
                    <p className="text-xs text-slate-500">20+ Universities</p>
                    <p className="text-xs text-primary-600 font-semibold">800+ Students</p>
                  </div>
                </div>
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-medium text-slate-600 whitespace-nowrap">Germany</span>
              </div>

              {/* Australia - Eastern Australia */}
              <div className="absolute left-[82%] top-[68%] group cursor-pointer">
                <div className="relative">
                  <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse shadow-lg shadow-red-500/50"></div>
                  <div className="absolute -top-1 -left-1 w-6 h-6 bg-red-500/30 rounded-full animate-ping"></div>
                </div>
                <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white rounded-xl shadow-xl p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 z-50 min-w-[150px]">
                  <div className="text-center">
                    <span className="text-2xl">🇦🇺</span>
                    <h4 className="font-heading font-bold text-slate-800">Australia</h4>
                    <p className="text-xs text-slate-500">30+ Universities</p>
                    <p className="text-xs text-primary-600 font-semibold">1200+ Students</p>
                  </div>
                </div>
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-medium text-slate-600 whitespace-nowrap">Australia</span>
              </div>

              {/* New Zealand */}
              <div className="absolute left-[90%] top-[75%] group cursor-pointer">
                <div className="relative">
                  <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse shadow-lg shadow-red-500/50"></div>
                  <div className="absolute -top-1 -left-1 w-6 h-6 bg-red-500/30 rounded-full animate-ping"></div>
                </div>
                <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white rounded-xl shadow-xl p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 z-50 min-w-[150px]">
                  <div className="text-center">
                    <span className="text-2xl">🇳🇿</span>
                    <h4 className="font-heading font-bold text-slate-800">New Zealand</h4>
                    <p className="text-xs text-slate-500">15+ Universities</p>
                    <p className="text-xs text-primary-600 font-semibold">500+ Students</p>
                  </div>
                </div>
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-medium text-slate-600 whitespace-nowrap">New Zealand</span>
              </div>

              {/* Japan - Tokyo area */}
              <div className="absolute left-[86%] top-[32%] group cursor-pointer">
                <div className="relative">
                  <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse shadow-lg shadow-red-500/50"></div>
                  <div className="absolute -top-1 -left-1 w-6 h-6 bg-red-500/30 rounded-full animate-ping"></div>
                </div>
                <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white rounded-xl shadow-xl p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 z-50 min-w-[150px]">
                  <div className="text-center">
                    <span className="text-2xl">🇯🇵</span>
                    <h4 className="font-heading font-bold text-slate-800">Japan</h4>
                    <p className="text-xs text-slate-500">25+ Universities</p>
                    <p className="text-xs text-primary-600 font-semibold">600+ Students</p>
                  </div>
                </div>
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-medium text-slate-600 whitespace-nowrap">Japan</span>
              </div>

              {/* South Korea */}
              <div className="absolute left-[83%] top-[34%] group cursor-pointer">
                <div className="relative">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-lg shadow-red-500/50"></div>
                </div>
                <div className="absolute top-5 left-1/2 -translate-x-1/2 bg-white rounded-xl shadow-xl p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 z-50 min-w-[150px]">
                  <div className="text-center">
                    <span className="text-2xl">🇰🇷</span>
                    <h4 className="font-heading font-bold text-slate-800">South Korea</h4>
                    <p className="text-xs text-slate-500">15+ Universities</p>
                    <p className="text-xs text-primary-600 font-semibold">400+ Students</p>
                  </div>
                </div>
              </div>

              {/* Nepal (Origin) - South Asia, between India */}
              <div className="absolute left-[68%] top-[40%] group cursor-pointer">
                <div className="relative">
                  <div className="w-5 h-5 bg-primary-600 rounded-full shadow-lg shadow-primary-600/50 border-2 border-white"></div>
                  <div className="absolute -top-1 -left-1 w-7 h-7 bg-primary-600/30 rounded-full animate-ping"></div>
                </div>
                <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-primary-600 text-white rounded-xl shadow-xl p-3 z-50 min-w-[120px]">
                  <div className="text-center">
                    <span className="text-2xl">🇳🇵</span>
                    <h4 className="font-heading font-bold">Nepal</h4>
                    <p className="text-xs text-primary-100">Our Home Base</p>
                  </div>
                </div>
              </div>

              {/* Connecting Lines (Dotted) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* Nepal to USA */}
                <path d="M68,40 Q42,28 16,35" fill="none" stroke="#ef4444" strokeWidth="0.3" strokeDasharray="1,1" opacity="0.6" />
                {/* Nepal to Canada */}
                <path d="M68,40 Q44,24 19,22" fill="none" stroke="#ef4444" strokeWidth="0.3" strokeDasharray="1,1" opacity="0.6" />
                {/* Nepal to UK */}
                <path d="M68,40 Q56,28 44,22" fill="none" stroke="#ef4444" strokeWidth="0.3" strokeDasharray="1,1" opacity="0.6" />
                {/* Nepal to Germany */}
                <path d="M68,40 Q58,30 48,26" fill="none" stroke="#ef4444" strokeWidth="0.3" strokeDasharray="1,1" opacity="0.6" />
                {/* Nepal to Australia */}
                <path d="M68,40 Q76,55 82,68" fill="none" stroke="#ef4444" strokeWidth="0.3" strokeDasharray="1,1" opacity="0.6" />
                {/* Nepal to New Zealand */}
                <path d="M68,40 Q80,58 90,75" fill="none" stroke="#ef4444" strokeWidth="0.3" strokeDasharray="1,1" opacity="0.6" />
                {/* Nepal to Japan */}
                <path d="M68,40 Q78,35 86,32" fill="none" stroke="#ef4444" strokeWidth="0.3" strokeDasharray="1,1" opacity="0.6" />
              </svg>
            </div>

            {/* Stats Bar */}
            <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {[
                { number: '12+', label: 'Countries', emoji: '🌍' },
                { number: '200+', label: 'Universities', emoji: '🏛️' },
                { number: '10,000+', label: 'Students Placed', emoji: '🎓' },
                { number: '97%', label: 'Visa Success', emoji: '✅' },
              ].map((stat, index) => (
                <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 text-center shadow-lg border border-white/60">
                  <div className="text-2xl mb-1">{stat.emoji}</div>
                  <div className="text-2xl font-heading font-bold text-slate-800">{stat.number}</div>
                  <div className="text-sm text-slate-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Destination Cards Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-800 mb-4">
              Choose Your <span className="text-primary-600">Dream Destination</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { country: 'USA', flag: '🇺🇸', universities: '50+', students: '2000+', image: 'https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg?auto=compress&cs=tinysrgb&w=400' },
              { country: 'UK', flag: '🇬🇧', universities: '35+', students: '1500+', image: 'https://images.pexels.com/photos/672532/pexels-photo-672532.jpeg?auto=compress&cs=tinysrgb&w=400' },
              { country: 'Canada', flag: '🇨🇦', universities: '40+', students: '1800+', image: 'https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=400' },
              { country: 'Australia', flag: '🇦🇺', universities: '30+', students: '1200+', image: 'https://images.pexels.com/photos/1878293/pexels-photo-1878293.jpeg?auto=compress&cs=tinysrgb&w=400' },
              { country: 'Germany', flag: '🇩🇪', universities: '20+', students: '800+', image: 'https://images.pexels.com/photos/109629/pexels-photo-109629.jpeg?auto=compress&cs=tinysrgb&w=400' },
              { country: 'New Zealand', flag: '🇳🇿', universities: '15+', students: '500+', image: 'https://images.pexels.com/photos/1660995/pexels-photo-1660995.jpeg?auto=compress&cs=tinysrgb&w=400' },
            ].map((dest, index) => (
              <Link
                href={`/destinations/${dest.country.toLowerCase()}`}
                key={index}
                className="group cursor-pointer rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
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
                    <div className="text-sm text-white/80">
                      <span>{dest.universities} Universities</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary-50 to-transparent"></div>

        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Image */}
            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=700"
                  alt="Students studying abroad"
                  className="rounded-3xl shadow-2xl w-full h-[600px] object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-primary-100 rounded-3xl -z-10"></div>

              {/* Floating Service Cards */}
              <div className="absolute top-8 -right-12 glass-card p-4 animate-float z-20 max-w-[220px]">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-xl overflow-hidden">
                    <img src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=100" alt="Counseling" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-800">Student Counseling</div>
                    <div className="text-xs text-slate-500">Expert Guidance</div>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-32 -left-8 glass-card p-4 animate-float-delayed z-20 max-w-[200px]">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-xl overflow-hidden">
                    <img src="https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg?auto=compress&cs=tinysrgb&w=100" alt="IELTS" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-800">IELTS Practice</div>
                    <div className="text-xs text-slate-500">Score 7.0+</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="space-y-8">
              <div>
                <span className="text-primary-600 font-semibold uppercase tracking-wider text-sm">✨ Why Choose Us</span>
                <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-800 mt-3 mb-6">
                  Find the Right Avenues for{' '}
                  <span className="text-primary-600">International Degree</span>
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Our experienced counselors possess a deep understanding of international education systems and university admissions requirements. We leverage our extensive global network of partnerships with over 200 leading institutions across 12 countries.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  { title: 'Expert Counseling', desc: 'Personalized guidance from certified counselors', image: 'https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=100' },
                  { title: 'Visa Support', desc: '97% visa success rate with full documentation', image: 'https://images.pexels.com/photos/6863183/pexels-photo-6863183.jpeg?auto=compress&cs=tinysrgb&w=100' },
                  { title: 'Scholarship Help', desc: 'Access to $10M+ in scholarships annually', image: 'https://images.pexels.com/photos/4386373/pexels-photo-4386373.jpeg?auto=compress&cs=tinysrgb&w=100' },
                  { title: 'Career Guidance', desc: 'Post-study work and career opportunities', image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=100' },
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 group-hover:scale-110 transition-transform shadow-md">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800">{item.title}</h4>
                      <p className="text-sm text-slate-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link href="/about" className="btn-text">
                VIEW DETAILS
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary-600 font-semibold uppercase tracking-wider text-sm">🚀 Our Services</span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-800 mt-4 mb-6">
              GlobalEdu Global: What's <span className="text-primary-600">Next</span>?
            </h2>
            <p className="text-lg text-slate-600">
              We look ahead with an expanded vision to be students' lifelong launch pad for realizing their highest potential.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Student Counseling',
                subtitle: 'Expert Guidance',
                image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400',
                emoji: '🎯'
              },
              {
                title: 'IELTS Practice',
                subtitle: 'Score Higher',
                image: 'https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg?auto=compress&cs=tinysrgb&w=400',
                emoji: '📚'
              },
              {
                title: 'Test Preparation',
                subtitle: 'All Exams',
                image: 'https://images.pexels.com/photos/4260325/pexels-photo-4260325.jpeg?auto=compress&cs=tinysrgb&w=400',
                emoji: '✍️'
              },
              {
                title: 'Abroad Studies',
                subtitle: '12+ Countries',
                image: 'https://images.pexels.com/photos/1205651/pexels-photo-1205651.jpeg?auto=compress&cs=tinysrgb&w=400',
                emoji: '🌍'
              },
            ].map((service, index) => (
              <Link
                href="/services"
                key={index}
                className="group cursor-pointer rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                  <div className="absolute top-4 right-4 text-3xl">{service.emoji}</div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-heading font-bold text-slate-800 mb-1">{service.title}</h3>
                  <p className="text-slate-500 text-sm">{service.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className="btn-primary">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-gradient-to-br from-primary-700 via-primary-800 to-primary-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="container-custom relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary-200 font-semibold uppercase tracking-wider text-sm">💬 Success Stories</span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mt-4 mb-6">
              What Our <span className="text-primary-200">Students</span> Say
            </h2>
            <p className="text-lg text-primary-100">
              Thousands of students have achieved their dreams with our guidance.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Priya Sharma',
                university: 'University of Melbourne',
                country: 'Australia',
                quote: 'GlobalEdu made my dream of studying in Australia a reality. Their expert guidance through the visa process was invaluable.',
                image: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=150'
              },
              {
                name: 'Rajesh Kumar',
                university: 'University of Toronto',
                country: 'Canada',
                quote: 'The scholarship assistance I received helped me secure a 50% tuition waiver. I cannot thank the team enough!',
                image: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=150'
              },
              {
                name: 'Anita Thapa',
                university: 'Oxford University',
                country: 'UK',
                quote: 'From IELTS preparation to university admission, GlobalEdu was with me every step of the way. Highly recommended!',
                image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150'
              },
            ].map((testimonial, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/30 shadow-lg">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-lg">{testimonial.name}</h4>
                    <p className="text-primary-200 text-sm">{testimonial.university}</p>
                    <p className="text-primary-300 text-xs">{testimonial.country}</p>
                  </div>
                </div>
                <p className="text-primary-100 leading-relaxed italic">"{testimonial.quote}"</p>
                <div className="flex gap-1 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">⭐</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="relative rounded-3xl overflow-hidden">
            <img
              src="https://images.pexels.com/photos/1205651/pexels-photo-1205651.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Students"
              className="w-full h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary-900/95 to-primary-800/80"></div>

            <div className="absolute inset-0 flex items-center">
              <div className="container-custom text-white text-center w-full">
                <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
                  Ready to Start Your Journey?
                </h2>
                <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
                  Take the first step towards your international education dream. Our expert counselors are here to guide you.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link href="/contact" className="bg-white text-primary-700 font-semibold py-4 px-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    Get Free Consultation
                  </Link>
                  <Link href="tel:+9771444444" className="bg-transparent border-2 border-white text-white font-semibold py-4 px-10 rounded-2xl hover:bg-white/10 transition-all duration-300">
                    Call Now: +977 1-4444444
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
