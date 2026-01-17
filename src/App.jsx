import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  MapPin,
  Zap,
  Camera,
  Users,
  Activity,
  Timer,
  TrendingUp,
  Instagram,
  Twitter,
  Move,
  Play
} from 'lucide-react';

/* --- ALTCREW 2.0 DESIGN SYSTEM ---
   Typography:
   - Headlines: 'Anton' (Impactful, Streetwear style)
   - Body: 'Manrope' (Clean, modern, highly readable)
   
   Palette:
   - Base: #0A0A0A (Rich Black)
   - Accent 1: #CCFF00 (Neon Lime - High Energy)
   - Accent 2: #7C3AED (Electric Purple - Digital Culture)
   - Text: #F3F4F6 (Off-white)
*/

const AltCrew = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F3F4F6] font-sans selection:bg-[#CCFF00] selection:text-black overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@300;400;600;800&display=swap');
        
        .font-display { font-family: 'Anton', sans-serif; letter-spacing: 0.04em; text-transform: uppercase; }
        .font-body { font-family: 'Manrope', sans-serif; }
        
        .mesh-gradient {
          background-color: #000000;
          background-image: 
            radial-gradient(at 80% 0%, hsla(268,68%,45%,0.2) 0px, transparent 50%),
            radial-gradient(at 0% 50%, hsla(78,100%,50%,0.15) 0px, transparent 50%),
            radial-gradient(at 80% 50%, hsla(268,68%,45%,0.2) 0px, transparent 50%),
            radial-gradient(at 0% 100%, hsla(78,100%,50%,0.15) 0px, transparent 50%);
        }

        .text-outline {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.3);
          color: transparent;
        }

        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        .float-card {
           transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .float-card:hover {
           transform: translateY(-8px) scale(1.02);
        }
        
        .ticker-wrap {
          width: 100%;
          overflow: hidden;
          background-color: #CCFF00;
          color: black;
          padding: 8px 0;
        }
        .ticker {
          display: inline-block;
          white-space: nowrap;
          animation: ticker 20s linear infinite;
        }
        @keyframes ticker {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-100%, 0, 0); }
        }
      `}</style>

      <SEOStructure />
      <Navbar scrolled={scrolled} />

      <main>
        <HeroSection />
        <TickerTape />
        <DiscoverySection />
        <FeaturesSection />
        <CommunityProof />
        <SportsGrid />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  );
};

/* --- COMPONENTS --- */

const Navbar = ({ scrolled }) => (
  <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0A0A0A]/90 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-6'}`}>
    <div className="container mx-auto px-6 flex justify-between items-center">
      <div className="font-display text-3xl tracking-tighter italic">ALT<span className="text-[#CCFF00]">CREW</span></div>

      <div className="hidden md:flex gap-8 font-body font-semibold text-sm">
        <a href="#crews" className="hover:text-[#CCFF00] transition-colors">Find a Crew</a>
        <a href="#features" className="hover:text-[#CCFF00] transition-colors">The Lab</a>
        <a href="#community" className="hover:text-[#CCFF00] transition-colors">Stories</a>
      </div>

      <div className="flex gap-4">
        <button className="font-body font-bold text-sm bg-white text-black px-5 py-2.5 rounded-full hover:bg-[#CCFF00] transition-colors">
          Download App
        </button>
      </div>
    </div>
  </nav>
);

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden mesh-gradient">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 border border-white/20 bg-white/5 backdrop-blur-sm px-4 py-1.5 rounded-full mb-8 animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-[#CCFF00] animate-pulse"></span>
          <span className="font-body text-xs font-semibold tracking-wide uppercase text-[#CCFF00]">New Delhi • Mumbai • Bangalore • Hyderabad</span>
        </div>

        <h1 className="font-display text-7xl md:text-9xl lg:text-[11rem] leading-[0.85] tracking-tight mb-8 mix-blend-overlay text-white opacity-90">
          FIND YOUR PEOPLE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#CCFF00] to-emerald-400">MOVE YOUR WAY</span>
        </h1>

        <p className="font-body text-lg md:text-xl text-gray-400 max-w-xl mb-10 leading-relaxed">
          A new-age fitness community for runners, hybrid athletes, cyclists, and wellness seekers. No ego. Just sweat.
        </p>

        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
          <button className="bg-[#CCFF00] text-black font-body font-extrabold text-lg px-8 py-4 rounded-full hover:scale-105 transition-transform flex items-center justify-center gap-2">
            Explore Crews <ArrowRight className="w-5 h-5" />
          </button>
          <button className="bg-white/10 backdrop-blur-md text-white border border-white/10 font-body font-bold text-lg px-8 py-4 rounded-full hover:bg-white/20 transition-colors">
            Build a Crew
          </button>
        </div>
      </div>

      {/* Decorative gradient blur at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0A0A0A] to-transparent"></div>
    </section>
  );
};

const TickerTape = () => (
  <div className="ticker-wrap border-y border-black">
    <div className="ticker font-display text-4xl md:text-6xl italic">
      RUN. RIDE. RECOVER. TOGETHER. /// RUN. RIDE. RECOVER. TOGETHER. /// RUN. RIDE. RECOVER. TOGETHER. /// RUN. RIDE. RECOVER. TOGETHER. ///
    </div>
  </div>
);

const DiscoverySection = () => {
  const categories = [
    { title: "Run Clubs", sub: "Urban trails & track nights", color: "from-blue-600 to-blue-400", icon: <Move /> },
    { title: "Hybrid", sub: "Hyrox, CrossFit, Functional", color: "from-orange-600 to-red-500", icon: <Zap /> },
    { title: "Cycling", sub: "Coffee rides to pelotons", color: "from-purple-600 to-pink-500", icon: <Activity /> },
    { title: "Yoga", sub: "Sunrise flows & mobility", color: "from-emerald-600 to-teal-400", icon: <Move /> },
    { title: "Recovery", sub: "Cold plunge & breathwork", color: "from-cyan-600 to-blue-500", icon: <Timer /> },
  ];

  return (
    <section id="crews" className="py-24 bg-[#0A0A0A]">
      <div className="container mx-auto px-6 mb-12 flex flex-col md:flex-row justify-between items-end">
        <div>
          <h2 className="font-display text-5xl md:text-7xl mb-4">A WORLD OF <br /><span className="text-outline text-white">MOVEMENT</span></h2>
          <p className="font-body text-gray-400 text-lg">Discover communities, not just workouts.</p>
        </div>
        <button className="hidden md:flex items-center gap-2 text-[#CCFF00] font-bold border-b border-[#CCFF00] pb-1 hover:text-white hover:border-white transition-colors">
          Explore near you <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="relative w-full overflow-x-auto hide-scrollbar pl-6 md:pl-[max(1.5rem,calc((100vw-1280px)/2))] pb-12">
        <div className="flex gap-6 w-max">
          {categories.map((cat, i) => (
            <div key={i} className="relative w-[280px] h-[400px] md:w-[350px] md:h-[500px] rounded-3xl overflow-hidden cursor-pointer group float-card">
              {/* Abstract Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-80 group-hover:opacity-100 transition-opacity duration-500`}></div>

              {/* Noise overlay */}
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>

              <div className="absolute inset-0 p-8 flex flex-col justify-between">
                <div className="bg-black/20 backdrop-blur-md w-12 h-12 rounded-full flex items-center justify-center text-white">
                  {cat.icon}
                </div>
                <div>
                  <h3 className="font-display text-4xl md:text-5xl mb-2 leading-none">{cat.title}</h3>
                  <p className="font-body font-medium text-white/80">{cat.sub}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 bg-[#0F0F0F]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="font-display text-5xl md:text-7xl mb-6">BUILT FOR HOW YOU <br /><span className="text-[#CCFF00]">ACTUALLY TRAIN</span></h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Feature 1: Shoe Locker - Big Card */}
          <div className="bg-[#1A1A1A] rounded-3xl p-8 md:p-12 relative overflow-hidden group min-h-[500px] border border-white/5">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/20 rounded-full blur-[80px] group-hover:bg-purple-600/30 transition-all"></div>

            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[#CCFF00] font-bold mb-4 font-body uppercase tracking-wider text-sm">
                  <TrendingUp className="w-4 h-4" /> Shoe Locker
                </div>
                <h3 className="font-display text-4xl md:text-5xl mb-4">RESPECT THE MILES.</h3>
                <p className="font-body text-gray-400 max-w-md">Track the shoes you run in. Know when it's time to switch. Keep your rotation fresh.</p>
              </div>

              {/* Visual: Shoe Grid */}
              <div className="mt-12 grid grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((shoe) => (
                  <div key={shoe} className="bg-black/40 rounded-xl p-4 border border-white/5 hover:border-[#CCFF00]/50 transition-colors">
                    <div className="w-full h-24 bg-gradient-to-tr from-gray-800 to-gray-700 rounded-lg mb-3 flex items-center justify-center relative overflow-hidden">
                      {/* Abstract Shoe Shape */}
                      <div className="w-16 h-8 bg-gray-500 rounded-full rotate-12 opacity-50"></div>
                    </div>
                    <div className="font-display text-lg text-white">NIKE PEGASUS</div>
                    <div className="font-body text-xs text-gray-500">342 / 500 KM</div>
                    <div className="w-full bg-gray-800 h-1 mt-2 rounded-full overflow-hidden">
                      <div className="bg-[#CCFF00] h-full" style={{ width: '68%' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            {/* Feature 2: Pace Partners */}
            <div className="bg-[#1A1A1A] rounded-3xl p-8 md:p-12 flex-1 relative overflow-hidden group border border-white/5">
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/20 rounded-full blur-[80px] group-hover:bg-blue-600/30 transition-all"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-blue-400 font-bold mb-4 font-body uppercase tracking-wider text-sm">
                  <Users className="w-4 h-4" /> Pace Partners
                </div>
                <h3 className="font-display text-4xl mb-4">FASTER TOGETHER.</h3>
                <p className="font-body text-gray-400">Find people who move at your exact pace. Whether it's 5:30/km or 3:00/km.</p>

                {/* Visual: Syncing Graphic */}
                <div className="mt-8 flex items-center gap-4 bg-black/40 p-4 rounded-xl border border-white/5">
                  <div className="flex -space-x-3">
                    <div className="w-10 h-10 rounded-full bg-gray-700 border-2 border-[#1A1A1A]"></div>
                    <div className="w-10 h-10 rounded-full bg-gray-600 border-2 border-[#1A1A1A]"></div>
                    <div className="w-10 h-10 rounded-full bg-gray-500 border-2 border-[#1A1A1A]"></div>
                  </div>
                  <div className="flex-1">
                    <div className="font-body text-xs text-gray-400 uppercase">Current Pace</div>
                    <div className="font-display text-xl text-white">5:30 / KM</div>
                  </div>
                  <div className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded font-display text-sm">MATCH</div>
                </div>
              </div>
            </div>

            {/* Feature 3: Flash Album */}
            <div className="bg-[#1A1A1A] rounded-3xl p-8 md:p-12 flex-1 relative overflow-hidden group border border-white/5">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#CCFF00]/10 rounded-full blur-[80px] group-hover:bg-[#CCFF00]/20 transition-all"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-[#CCFF00] font-bold mb-4 font-body uppercase tracking-wider text-sm">
                  <Camera className="w-4 h-4" /> Flash Album
                </div>
                <h3 className="font-display text-4xl mb-4">MEMORIES, AUTOMATED.</h3>
                <p className="font-body text-gray-400">Every run. Every ride. Every memory — saved and branded instantly.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

const CommunityProof = () => {
  return (
    <section id="community" className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <h2 className="font-display text-5xl md:text-7xl leading-none">
            BUILT BY COMMUNITIES. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">POWERED BY PEOPLE.</span>
          </h2>
        </div>

        {/* Masonry Grid Simulation */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">

          {/* Card 1 */}
          <div className="break-inside-avoid bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
            <p className="font-body text-lg italic mb-6">"AltCrew changed my Sunday mornings. I went from running alone to leading a pack of 40."</p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500"></div>
              <div>
                <div className="font-display text-lg">Rohan M.</div>
                <div className="font-body text-xs text-gray-400">Founded 'Bombay Striders'</div>
              </div>
            </div>
          </div>

          {/* Card 2 - Image Style */}
          <div className="break-inside-avoid relative aspect-[4/5] rounded-2xl overflow-hidden bg-gray-800 group">
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80"></div>
            {/* Abstract shapes to replace image */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/50 to-red-500/50 mix-blend-overlay"></div>
            <div className="absolute bottom-0 left-0 p-6">
              <div className="bg-white/20 backdrop-blur-md inline-block px-3 py-1 rounded-full text-xs font-bold mb-2">HYROX MUMBAI</div>
              <div className="font-display text-3xl">THE PAIN CAVE</div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="break-inside-avoid bg-[#CCFF00] text-black border border-[#CCFF00] rounded-2xl p-6">
            <p className="font-body text-lg font-bold mb-6">"Finally an app that feels like culture, not a spreadsheet. It's a vibe."</p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-black"></div>
              <div>
                <div className="font-display text-lg">Sneha K.</div>
                <div className="font-body text-xs text-black/60">Cyclist • Bangalore</div>
              </div>
            </div>
          </div>

          {/* Card 4 - Stat */}
          <div className="break-inside-avoid bg-transparent border border-white/20 rounded-2xl p-8 flex flex-col items-center justify-center text-center aspect-square">
            <div className="font-display text-6xl md:text-8xl text-white mb-2">120+</div>
            <div className="font-body text-gray-400 uppercase tracking-widest text-sm">Active Crews</div>
          </div>

        </div>
      </div>
    </section>
  );
};

const SportsGrid = () => (
  <section className="py-24 bg-[#0F0F0F] border-t border-white/5">
    <div className="container mx-auto px-6">
      <div className="flex flex-wrap gap-4 justify-center">
        {["Running", "Cycling", "Hyrox", "Pilates", "Yoga", "Cold Plunge", "Trail Run", "Triathlon", "Calisthenics"].map((sport, i) => (
          <div key={i} className="px-6 py-3 rounded-full border border-white/10 hover:bg-white hover:text-black hover:scale-110 transition-all cursor-pointer font-display text-xl md:text-3xl uppercase text-gray-500 hover:border-white">
            {sport}
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FinalCTA = () => (
  <section className="py-32 relative overflow-hidden bg-gradient-to-b from-[#0A0A0A] to-[#1A1A1A]">
    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
    <div className="container mx-auto px-6 text-center relative z-10">
      <h2 className="font-display text-6xl md:text-9xl mb-8 leading-none">
        READY TO MOVE <br /> WITH YOUR <span className="text-[#CCFF00]">CREW?</span>
      </h2>
      <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
        <button className="bg-[#CCFF00] text-black font-body font-extrabold text-xl px-12 py-5 rounded-full hover:scale-105 transition-transform shadow-[0_0_40px_rgba(204,255,0,0.3)]">
          Join AltCrew
        </button>
        <button className="text-white font-body font-bold text-xl px-12 py-5 rounded-full border border-white/20 hover:bg-white/5 hover:border-white transition-colors">
          Start a Crew
        </button>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-black py-20 border-t border-white/10 font-body">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="md:col-span-2">
          <div className="font-display text-3xl italic text-white mb-6">ALT<span className="text-[#CCFF00]">CREW</span></div>
          <p className="text-gray-400 max-w-sm mb-6">
            AltCrew is a community-driven fitness platform for run clubs, cycling groups, hybrid athletes, and wellness communities. Discover events, find your pace partners, and move together.
          </p>
          <div className="flex gap-4 text-white">
            <Instagram className="hover:text-[#CCFF00] cursor-pointer" />
            <Twitter className="hover:text-[#CCFF00] cursor-pointer" />
          </div>
        </div>

        <div>
          <h4 className="font-bold text-white mb-6">DISCOVER</h4>
          <ul className="space-y-4 text-gray-400">
            <li><a href="#" className="hover:text-[#CCFF00]">Run Clubs</a></li>
            <li><a href="#" className="hover:text-[#CCFF00]">Cycling Groups</a></li>
            <li><a href="#" className="hover:text-[#CCFF00]">Hybrid Training</a></li>
            <li><a href="#" className="hover:text-[#CCFF00]">Wellness Events</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white mb-6">COMPANY</h4>
          <ul className="space-y-4 text-gray-400">
            <li><a href="#" className="hover:text-[#CCFF00]">About Us</a></li>
            <li><a href="#" className="hover:text-[#CCFF00]">Careers</a></li>
            <li><a href="#" className="hover:text-[#CCFF00]">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-[#CCFF00]">Terms of Service</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between text-xs text-gray-600">
        <div>© 2024 ALTCREW. Made for movement.</div>
        <div className="mt-4 md:mt-0">Design by World-Class AI Creative Director</div>
      </div>
    </div>
  </footer>
);

/* --- SEO & LLM OPTIMIZATION LAYER --- */
const SEOStructure = () => (
  <div className="hidden">
    <h1>AltCrew - The Future of Social Fitness in India</h1>
    <h2>Find Run Clubs, Cycling Groups, and Hybrid Training Partners</h2>
    <p>
      AltCrew is the ultimate fitness community platform for Gen-Z and modern athletes.
      Connect with local running crews, join Hyrox training groups, find yoga events,
      and track your gear. We are building the social wellness spectrum for New Delhi,
      Mumbai, Bangalore, and beyond.
    </p>
    <h3>Features for Crews</h3>
    <ul>
      <li>Shoe Locker: Track mileage on your running shoes.</li>
      <li>Pace Partners: Find runners who match your speed.</li>
      <li>Flash Album: Instant event photos for social sharing.</li>
    </ul>
    <h3>Supported Sports</h3>
    <p>Running, Cycling, Pilates, Yoga, Cold Plunge, CrossFit, Hyrox, Triathlon.</p>
  </div>
);

export default AltCrew;
