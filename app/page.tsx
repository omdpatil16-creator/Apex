'use client';

import { motion } from 'motion/react';
import { Search, MapPin, BedDouble, Bath, Square, ArrowRight, Phone, Mail, Menu, X, Building2, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';

const properties = [
  {
    id: 1,
    title: "The Glass House Estate",
    price: "$5,850,000",
    location: "Beverly Hills, CA",
    beds: 5,
    baths: 6.5,
    sqft: "7,200",
    image: "https://picsum.photos/seed/glasshouse1/1000/800"
  },
  {
    id: 2,
    title: "Modern Architect Villa",
    price: "$3,200,000",
    location: "Malibu, CA",
    beds: 4,
    baths: 4,
    sqft: "4,500",
    image: "https://picsum.photos/seed/architect1/1000/800"
  },
  {
    id: 3,
    title: "Skyline Penthouse",
    price: "$8,900,000",
    location: "Manhattan, NY",
    beds: 3,
    baths: 4,
    sqft: "3,800",
    image: "https://picsum.photos/seed/penthouse1/1000/800"
  },
  {
    id: 4,
    title: "Minimalist Desert Retreat",
    price: "$2,450,000",
    location: "Scottsdale, AZ",
    beds: 4,
    baths: 3.5,
    sqft: "4,100",
    image: "https://picsum.photos/seed/desert1/1000/800"
  }
];

const agents = [
  {
    id: 1,
    name: "Marcus Thorne",
    role: "Senior Partner & Luxury Specialist",
    image: "https://picsum.photos/seed/marcus1/500/500"
  },
  {
    id: 2,
    name: "Elena Rostova",
    role: "Director of International Sales",
    image: "https://picsum.photos/seed/elena1/500/500"
  },
  {
    id: 3,
    name: "James Chen",
    role: "Architectural Properties Lead",
    image: "https://picsum.photos/seed/james1/500/500"
  }
];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-zinc-950 font-sans selection:bg-red-500/30 selection:text-red-200">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/50 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Building2 className="w-8 h-8 text-red-600" />
            <span className="text-xl font-display font-bold tracking-tight text-white">APEX<span className="text-red-600">.</span></span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-300">
            <a href="#properties" className="hover:text-white transition-colors">Properties</a>
            <a href="#agents" className="hover:text-white transition-colors">Brokerage</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            <button className="bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white px-6 py-2.5 rounded-full transition-all shadow-[0_0_20px_rgba(220,38,38,0.3)] hover:shadow-[0_0_25px_rgba(220,38,38,0.5)]">
              List Your Property
            </button>
          </div>

          <button className="md:hidden text-zinc-300 hover:text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
        {/* Abstract Background Gradients */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-red-900/20 rounded-full blur-[120px] mix-blend-screen opacity-50 translate-x-1/3 -translate-y-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-red-800/10 rounded-full blur-[100px] mix-blend-screen opacity-30 -translate-x-1/3 translate-y-1/4 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500/20 bg-red-500/5 text-red-400 text-xs font-semibold uppercase tracking-wider w-fit">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              Redefining Luxury Living
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-medium tracking-tight leading-[1.1] text-white">
              Discover Your Next <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-800">Masterpiece.</span>
            </h1>
            
            <p className="text-lg text-zinc-400 max-w-xl leading-relaxed">
              Exclusive access to the world's most extraordinary properties. We don't just sell real estate; we curate living experiences for the discerning few.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <div className="relative flex-grow">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-zinc-500" />
                </div>
                <input 
                  type="text" 
                  className="block w-full pl-11 pr-4 py-4 bg-zinc-900/50 border border-zinc-800 rounded-full text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-transparent transition-all"
                  placeholder="Search by neighborhood, city, or zip..."
                />
              </div>
              <button className="bg-white text-zinc-950 px-8 py-4 rounded-full font-medium hover:bg-zinc-200 transition-colors whitespace-nowrap">
                Search
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <Image 
                src="https://picsum.photos/seed/heroestate/800/1000" 
                alt="Luxury Estate" 
                fill 
                className="object-cover"
                referrerPolicy="no-referrer"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8 p-6 bg-zinc-950/60 backdrop-blur-xl border border-zinc-800/50 rounded-2xl">
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-xl font-display font-medium text-white">Featured Estate</h3>
                    <p className="text-zinc-400 flex items-center gap-1 mt-1 text-sm"><MapPin className="w-4 h-4" /> Bel Air, Los Angeles</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-display text-white">$12,500,000</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Interactive Property Listings */}
      <section id="properties" className="py-32 relative bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-3xl md:text-5xl font-display font-medium text-white mb-4">Exclusive <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-800">Listings</span></h2>
              <p className="text-zinc-400 max-w-xl">Explore our curated portfolio of exceptional properties, updated daily with off-market opportunities.</p>
            </div>
            <button className="flex items-center gap-2 text-white hover:text-red-400 transition-colors group pb-2 border-b border-white/20 hover:border-red-400/50">
              View All Properties <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {properties.map((property, idx) => (
              <motion.div 
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800/50 hover:border-red-500/30 transition-colors"
              >
                <div className="aspect-[16/10] relative overflow-hidden">
                  <Image 
                    src={property.image}
                    alt={property.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent opacity-80" />
                  
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="bg-red-600/90 text-white text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-md">
                      Featured
                    </span>
                  </div>
                </div>
                
                <div className="p-8 absolute bottom-0 left-0 right-0">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-display font-medium text-white mb-1">{property.title}</h3>
                      <p className="text-zinc-400 flex items-center gap-1.5 text-sm">
                        <MapPin className="w-4 h-4 text-red-500" /> {property.location}
                      </p>
                    </div>
                    <p className="text-2xl font-display text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400">{property.price}</p>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-zinc-800/60">
                    <div className="flex items-center gap-2 text-zinc-300">
                      <BedDouble className="w-4 h-4 text-zinc-500" />
                      <span className="text-sm font-medium">{property.beds} Beds</span>
                    </div>
                    <div className="flex items-center gap-2 text-zinc-300">
                      <Bath className="w-4 h-4 text-zinc-500" />
                      <span className="text-sm font-medium">{property.baths} Baths</span>
                    </div>
                    <div className="flex items-center gap-2 text-zinc-300">
                      <Square className="w-4 h-4 text-zinc-500" />
                      <span className="text-sm font-medium">{property.sqft} sqft</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Agent Profiles */}
      <section id="agents" className="py-32 relative bg-zinc-900 border-y border-zinc-800/50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-medium text-white mb-4">Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-800">Brokerage</span></h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">Industry-leading experts dedicated to providing unparalleled discretion and service in the luxury real estate market.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {agents.map((agent, idx) => (
              <motion.div 
                key={agent.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="group relative"
              >
                <div className="aspect-[4/5] relative rounded-3xl overflow-hidden mb-6">
                  <Image 
                    src={agent.image}
                    alt={agent.name}
                    fill
                    className="object-cover filter grayscale hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent opacity-90" />
                  
                  <div className="absolute bottom-6 left-6 right-6 flex flex-col items-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <button className="w-full bg-white text-zinc-950 font-medium py-3 rounded-full mb-2 hover:bg-zinc-200 transition-colors">
                      View Profile
                    </button>
                    <div className="flex gap-2 w-full">
                      <button className="flex-1 bg-zinc-900/80 backdrop-blur border border-zinc-700 text-white py-3 rounded-full flex justify-center items-center hover:bg-red-600 hover:border-red-600 transition-colors">
                        <Mail className="w-4 h-4" />
                      </button>
                      <button className="flex-1 bg-zinc-900/80 backdrop-blur border border-zinc-700 text-white py-3 rounded-full flex justify-center items-center hover:bg-red-600 hover:border-red-600 transition-colors">
                        <Phone className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-display font-medium text-white mb-1 group-hover:text-red-400 transition-colors">{agent.name}</h3>
                  <p className="text-sm text-zinc-500 uppercase tracking-widest">{agent.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-32 relative bg-zinc-950 overflow-hidden">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-red-900/10 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-display font-medium text-white mb-6">
              Let's Discuss <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-800">Your Vision.</span>
            </h2>
            <p className="text-zinc-400 mb-10 max-w-md leading-relaxed">
              Whether you are looking to acquire a new property or list your current home, our specialized team is ready to assist you.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20">
                  <Phone className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <p className="text-sm text-zinc-500 uppercase tracking-wider mb-1">Direct Line</p>
                  <p className="text-white text-lg">+1 (310) 555-0199</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20">
                  <Mail className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <p className="text-sm text-zinc-500 uppercase tracking-wider mb-1">Email Inquiry</p>
                  <p className="text-white text-lg">private-client@apex.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20">
                  <MapPin className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <p className="text-sm text-zinc-500 uppercase tracking-wider mb-1">Headquarters</p>
                  <p className="text-white text-lg">100 Wilshire Blvd, Santa Monica</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-zinc-900 border border-zinc-800/50 p-8 md:p-10 rounded-3xl relative"
          >
            <div className="absolute -top-px left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-red-500/50 to-transparent" />
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-400">First Name</label>
                  <input type="text" className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-transparent transition-all" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-400">Last Name</label>
                  <input type="text" className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-transparent transition-all" placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-400">Email Address</label>
                <input type="email" className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-transparent transition-all" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-400">How can we help?</label>
                <textarea rows={4} className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-transparent transition-all resize-none" placeholder="I am interested in..." />
              </div>
              <button className="w-full bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white font-medium py-4 rounded-xl transition-all shadow-[0_0_15px_rgba(220,38,38,0.2)] hover:shadow-[0_0_20px_rgba(220,38,38,0.4)]">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800/80 bg-zinc-950 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <Building2 className="w-6 h-6 text-red-600" />
                <span className="text-lg font-display font-bold tracking-tight text-white">APEX<span className="text-red-600">.</span></span>
              </div>
              <p className="text-zinc-500 text-sm max-w-xs">
                The premier luxury real estate brokerage serving the most exclusive neighborhoods globally.
              </p>
              <div className="flex gap-4 mt-6">
                <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
                <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
                <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-medium mb-4">Properties</h4>
              <ul className="space-y-3 text-sm text-zinc-500">
                <li><a href="#" className="hover:text-red-400 transition-colors">Los Angeles</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">New York</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Miami</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">London</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-medium mb-4">Company</h4>
              <ul className="space-y-3 text-sm text-zinc-500">
                <li><a href="#" className="hover:text-red-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Our Agents</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Press</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-medium mb-4">Legal</h4>
              <ul className="space-y-3 text-sm text-zinc-500">
                <li><a href="#" className="hover:text-red-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Cookie Policy</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Accessibility</a></li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-zinc-800/50 text-xs text-zinc-600">
            <p>&copy; {new Date().getFullYear()} Apex Real Estate. All rights reserved.</p>
            <p className="mt-2 md:mt-0">Equal Housing Opportunity.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
