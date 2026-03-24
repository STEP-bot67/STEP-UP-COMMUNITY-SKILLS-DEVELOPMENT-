import { useState, useEffect } from 'react';
import { Menu, X, Bike, Flame, Zap, Layout, Droplets, Monitor, ChevronDown, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const programs = [
  { 
    name: 'Motorcycle repair', 
    icon: Bike, 
    description: 'Master the mechanics of two-wheeled transport.',
    link: 'https://drive.google.com/drive/folders/1KaCCGv5Z5TQrtyxqueA0KaLs0i76fGzq'
  },
  { 
    name: 'Welding and fabrication', 
    icon: Flame, 
    description: 'Build and repair metal structures with precision.',
    link: 'https://drive.google.com/drive/folders/1KcnnKM5o6j8c-pacyS0nEGq3F9wuHqrf'
  },
  { 
    name: 'Electrical installation', 
    icon: Zap, 
    description: 'Powering communities with safe electrical systems.',
    link: 'https://drive.google.com/drive/folders/1KdEdEPm0Y5fvTeF0etbIagXwYDRbNotI'
  },
  { 
    name: 'Bricklaying', 
    icon: Layout, 
    description: 'Laying the foundation for modern infrastructure.',
    link: 'https://drive.google.com/drive/folders/1KmURtZAc9B_kuKFuyU7yRGup1Pz7sRlo'
  },
  { 
    name: 'Plumbing', 
    icon: Droplets, 
    description: 'Essential water management and sanitation skills.',
    link: 'https://drive.google.com/drive/folders/1Knb0AnnYBGYi-5OSjrW6cQBb-6IZA6me'
  },
  { 
    name: 'ICT', 
    icon: Monitor, 
    description: 'Connecting rural communities to the digital world.',
    link: 'https://drive.google.com/drive/folders/1Knqz1qTjrNdsgOKqmgea6LC9DTlap3Ft'
  },
];

const centres = [
  // Northern Region
  { name: "Ngara", type: "Community Technical College", location: "Karonga", region: "Northern Region" },
  { name: "Ezondweni", type: "Community Technical College", location: "Mzimba", region: "Northern Region" },
  { name: "Nkhata Bay", type: "Community Technical College", location: "Nkhata Bay", region: "Northern Region" },
  { name: "Likoma", type: "Community Technical College", location: "Likoma Island", region: "Northern Region" },
  { name: "Mbulunji", type: "Community Skills Development Centre", location: "Rumphi", region: "Northern Region" },
  { name: "Manyamula", type: "Community Skills Development Centre", location: "Mzimba", region: "Northern Region" },
  { name: "Mkazimasika", type: "Community Skills Development Centre", location: "Northern Region", region: "Northern Region" },
  { name: "Sonda", type: "Community Skills Development Centre", location: "Northern Region", region: "Northern Region" },
  
  // Central Region
  { name: "Mponela", type: "Community Technical College", location: "Dowa", region: "Central Region" },
  { name: "Linthipe", type: "Community Technical College", location: "Dedza", region: "Central Region" },
  { name: "Mbandira", type: "Community Technical College", location: "Nkhotakota", region: "Central Region" },
  { name: "Ntonda", type: "Community Technical College", location: "Ntcheu", region: "Central Region" },
  { name: "Chongoni", type: "Community Technical College", location: "Dedza", region: "Central Region" },
  { name: "Chipumi", type: "Community Technical College", location: "Mchinji", region: "Central Region" },
  { name: "Kasama", type: "Community Technical College", location: "Kasungu", region: "Central Region" },
  { name: "MACODA-Lilongwe", type: "Vocational Centre", location: "Lilongwe", region: "Central Region" },

  // Southern Region
  { name: "Aida Chilembwe", type: "Community Technical College", location: "Chiradzulu", region: "Southern Region" },
  { name: "Tengani", type: "Community Technical College", location: "Nsanje", region: "Southern Region" },
  { name: "Milonga", type: "Community Technical College", location: "Thyolo", region: "Southern Region" },
  { name: "Nansomba", type: "Community Technical College", location: "Mulanje", region: "Southern Region" },
  { name: "Naminjiwa", type: "Community Technical College", location: "Phalombe", region: "Southern Region" },
  { name: "Sakata", type: "Community Technical College", location: "Zomba", region: "Southern Region" },
  { name: "Mangochi", type: "Community Technical College", location: "Mangochi", region: "Southern Region" },
  { name: "Khwisa", type: "Community Technical College", location: "Balaka", region: "Southern Region" },
  { name: "Ngabu", type: "Community Technical College", location: "Chikwawa", region: "Southern Region" },
  { name: "Thumbwe", type: "Community Technical College", location: "Chiradzulu", region: "Southern Region" },
  { name: "Chilobwe", type: "Community Technical College", location: "Blantyre", region: "Southern Region" },
  { name: "Nankhudwe", type: "Community Skills Development Centre", location: "", region: "Southern Region" },
  { name: "Malindi", type: "Community Skills Development Centre", location: "", region: "Southern Region" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const [mobileProgramsOpen, setMobileProgramsOpen] = useState(false);
  const [communityOpen, setCommunityOpen] = useState(false);
  const [mobileCommunityOpen, setMobileCommunityOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">S</div>
          <span className="text-xl font-display font-bold tracking-tight">STEP UP</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div 
            className="relative group"
            onMouseEnter={() => setProgramsOpen(true)}
            onMouseLeave={() => setProgramsOpen(false)}
          >
            <button className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-primary transition-colors py-2">
              Programs <ChevronDown size={14} className={`transition-transform duration-300 ${programsOpen ? 'rotate-180' : ''}`} />
            </button>
            
            <AnimatePresence>
              {programsOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[600px] bg-white rounded-3xl shadow-2xl border border-slate-100 p-6 grid grid-cols-2 gap-4"
                >
                  {programs.map((prog, idx) => (
                    <motion.a
                      key={prog.name}
                      href={prog.link || `#${prog.name.toLowerCase().replace(/\s+/g, '-')}`}
                      target={prog.link ? "_blank" : undefined}
                      rel={prog.link ? "noopener noreferrer" : undefined}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-all group/item"
                    >
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover/item:bg-primary group-hover/item:text-white transition-colors">
                        <prog.icon size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 text-sm">{prog.name}</p>
                        <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{prog.description}</p>
                      </div>
                    </motion.a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a 
            href="https://drive.google.com/drive/folders/1E3kfmQlTIY6V1FiiMJ5rpGtBdJGb41P1" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-sm font-medium text-slate-600 hover:text-primary transition-colors"
          >
            Mentorship
          </a>

          <div 
            className="relative group"
            onMouseEnter={() => setCommunityOpen(true)}
            onMouseLeave={() => setCommunityOpen(false)}
          >
            <button className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-primary transition-colors py-2">
              Community <ChevronDown size={14} className={`transition-transform duration-300 ${communityOpen ? 'rotate-180' : ''}`} />
            </button>
            
            <AnimatePresence>
              {communityOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[1000px] bg-white rounded-3xl shadow-2xl border border-slate-100 p-8 grid grid-cols-3 gap-8 max-h-[70vh] overflow-y-auto scrollbar-thin"
                >
                  {['Northern Region', 'Central Region', 'Southern Region'].map((region) => (
                    <div key={region} className="flex flex-col gap-4">
                      <div className="px-4 pb-2 border-b border-slate-100 mb-2">
                        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">{region}</h3>
                      </div>
                      <div className="flex flex-col gap-2">
                        {centres.filter(c => c.region === region).map((centre, idx) => (
                          <motion.div
                            key={centre.name}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.03 }}
                            className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-all group/item cursor-default"
                          >
                            <div className="w-8 h-8 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover/item:bg-primary group-hover/item:text-white transition-colors">
                              <MapPin size={16} />
                            </div>
                            <div>
                              <p className="font-bold text-slate-800 text-xs">{centre.name}</p>
                              <p className="text-[10px] text-slate-500 mt-0.5 line-clamp-1">{centre.type}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a 
            href="https://docs.google.com/document/d/1pgtOzygqQHZqE2zRtY3EtkvqfGslLaDw0ZilpNB2WOc/edit?usp=drivesdk" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-sm font-medium text-slate-600 hover:text-primary transition-colors"
          >
            About
          </a>
          <a 
            href="https://chat.whatsapp.com/FbSdL72OIKO6Z8MTQIXXMc?mode=gi_t" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-md hover:shadow-lg inline-block"
          >
            Join Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-800" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-2">
              <button 
                onClick={() => setMobileProgramsOpen(!mobileProgramsOpen)}
                className="flex items-center justify-between text-lg font-medium text-slate-700 py-2"
              >
                Programs <ChevronDown size={20} className={`transition-transform duration-300 ${mobileProgramsOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {mobileProgramsOpen && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="grid grid-cols-1 gap-2 pl-4 mb-4"
                  >
                    {programs.map((prog) => (
                      <a 
                        key={prog.name} 
                        href={prog.link || `#${prog.name.toLowerCase().replace(/\s+/g, '-')}`}
                        target={prog.link ? "_blank" : undefined}
                        rel={prog.link ? "noopener noreferrer" : undefined}
                        className="flex items-center gap-3 py-2 text-slate-600"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <prog.icon size={18} className="text-primary" />
                        <span className="text-sm font-medium">{prog.name}</span>
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              <a 
                href="https://drive.google.com/drive/folders/1E3kfmQlTIY6V1FiiMJ5rpGtBdJGb41P1" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-lg font-medium text-slate-700 py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Mentorship
              </a>

              <button 
                onClick={() => setMobileCommunityOpen(!mobileCommunityOpen)}
                className="flex items-center justify-between text-lg font-medium text-slate-700 py-2"
              >
                Community <ChevronDown size={20} className={`transition-transform duration-300 ${mobileCommunityOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {mobileCommunityOpen && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="grid grid-cols-1 gap-4 pl-4 mb-4 max-h-[50vh] overflow-y-auto scrollbar-thin"
                  >
                    {['Northern Region', 'Central Region', 'Southern Region'].map((region) => (
                      <div key={region} className="flex flex-col gap-2">
                        <div className="py-2 border-b border-slate-50">
                          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">{region}</h3>
                        </div>
                        {centres.filter(c => c.region === region).map((centre) => (
                          <div 
                            key={centre.name} 
                            className="flex items-center gap-3 py-1 text-slate-600"
                          >
                            <MapPin size={16} className="text-primary" />
                            <span className="text-xs font-medium">{centre.name}</span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              <a 
                href="https://docs.google.com/document/d/1pgtOzygqQHZqE2zRtY3EtkvqfGslLaDw0ZilpNB2WOc/edit?usp=drivesdk" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-lg font-medium text-slate-700 py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </a>
              <a 
                href="https://chat.whatsapp.com/FbSdL72OIKO6Z8MTQIXXMc?mode=gi_t" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-primary text-white py-3 rounded-xl font-bold mt-4 text-center block"
              >
                Join Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const MalawiShowcase = () => {
  return (
    <div className="w-full max-w-3xl mx-auto mt-12 px-6">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative aspect-[3/2] rounded-[40px] overflow-hidden shadow-2xl border border-slate-200 group"
      >
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/d/d1/Flag_of_Malawi.svg" 
          alt="Flag of Malawi" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500" />
      </motion.div>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="bg-primary py-8 mt-12">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-white font-medium">
          Community Skills development 2026
        </p>
        <p className="text-white/80 text-sm mt-1">
          All rights reserved
        </p>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-primary/10 selection:text-primary flex flex-col">
      <Navbar />
      <main className="pt-32 pb-20 flex-grow">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl lg:text-8xl font-display font-bold tracking-tight mb-8"
          >
            STEP UP
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600 max-w-2xl mx-auto mb-12"
          >
            Empowering Malawian rural communities through sustainable skill development and collaboration.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <a 
              href="https://chat.whatsapp.com/FbSdL72OIKO6Z8MTQIXXMc?mode=gi_t" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full text-lg font-bold transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 inline-block"
            >
              Join Our Community
            </a>
          </motion.div>
        </div>
        <MalawiShowcase />
      </main>
      <Footer />
    </div>
  );
}
