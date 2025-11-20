import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useInView, useMotionValue, useSpring } from 'framer-motion';
import { 
  Menu, 
  X, 
  ArrowRight, 
  FileText, 
  Building2, 
  BarChart3, 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  ChevronRight,
  TrendingUp,
  Lightbulb,
  CheckSquare,
  Briefcase,
  ShieldCheck,
  Users,
  Clock,
  Calendar,
  ArrowUpRight,
  ChevronLeft
} from 'lucide-react';

// --- CountUp Component ---
function CountUp({
  to,
  from = 0,
  direction = 'up',
  delay = 0,
  duration = 2,
  className = '',
  startWhen = true,
  separator = '',
  onStart,
  onEnd
}) {
  const ref = useRef(null);
  const motionValue = useMotionValue(direction === 'down' ? to : from);

  const damping = 20 + 40 * (1 / duration);
  const stiffness = 100 * (1 / duration);

  const springValue = useSpring(motionValue, { damping, stiffness });
  const isInView = useInView(ref, { once: true, margin: '0px' });

  const getDecimalPlaces = num => {
    const str = num.toString();
    return str.includes('.') ? str.split('.')[1].length : 0;
  };

  const maxDecimals = Math.max(getDecimalPlaces(from), getDecimalPlaces(to));

  const formatValue = useCallback(
    latest => {
      const hasDecimals = maxDecimals > 0;
      const options = {
        useGrouping: !!separator,
        minimumFractionDigits: hasDecimals ? maxDecimals : 0,
        maximumFractionDigits: hasDecimals ? maxDecimals : 0
      };
      const formattedNumber = Intl.NumberFormat('en-US', options).format(latest);
      return separator ? formattedNumber.replace(/,/g, separator) : formattedNumber;
    },
    [maxDecimals, separator]
  );

  useEffect(() => {
    if (ref.current) {
      ref.current.textContent = formatValue(direction === 'down' ? to : from);
    }
  }, [from, to, direction, formatValue]);

  useEffect(() => {
    if (isInView && startWhen) {
      if (typeof onStart === 'function') onStart();
      const timeoutId = setTimeout(() => {
        motionValue.set(direction === 'down' ? from : to);
      }, delay * 1000);
      return () => clearTimeout(timeoutId);
    }
  }, [isInView, startWhen, motionValue, direction, from, to, delay, onStart]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', latest => {
      if (ref.current) {
        ref.current.textContent = formatValue(latest);
      }
    });
    return () => unsubscribe();
  }, [springValue, formatValue]);

  return <span className={className} ref={ref} />;
}

// --- ANIMATED CSS AURORA ---
// This uses Framer Motion to move gradients around, creating a fluid aurora effect
// without relying on WebGL, ensuring it works on all devices.
const Aurora = ({ children }) => {
  return (
    <div className="relative w-full min-h-screen bg-neutral-950 text-slate-950 overflow-x-hidden">
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
            {/* Layer 1: Deep Orange/Red Base - Moves slowly */}
            <motion.div 
                animate={{ 
                    rotate: [0, 360],
                    scale: [1, 1.1, 1],
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-[conic-gradient(from_0deg,transparent_0deg,#ea580c_120deg,transparent_180deg)] opacity-30 blur-[100px]"
            />

            {/* Layer 2: Bright Amber - Moves faster and in reverse */}
            <motion.div 
                animate={{ 
                    rotate: [360, 0],
                    scale: [1, 1.2, 1],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-[conic-gradient(from_180deg,transparent_0deg,#f59e0b_120deg,transparent_180deg)] opacity-20 blur-[120px] mix-blend-screen"
            />

            {/* Layer 3: Subtle Red Glow - Pulses */}
            <motion.div
                animate={{
                    opacity: [0.1, 0.3, 0.1],
                    scale: [1, 1.1, 1]
                }} 
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#dc2626_0%,transparent_60%)] opacity-20 blur-[80px] mix-blend-screen"
            />
        </div>
        
        <div className="relative z-10">
            {children}
        </div>
    </div>
  );
};

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Why Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Business AI', href: '#launchpad' },
    { name: 'Insights', href: '#insights' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-neutral-950/90 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img 
            src="./image-removebg-preview.png" 
            alt="MRG Consultancy" 
            className="h-12 w-auto object-contain" 
          />
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 transition-all group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a
            href="#contact"
            className="px-5 py-2.5 bg-white text-black text-sm font-semibold rounded-full hover:bg-orange-50 transition-colors shadow-[0_0_20px_-5px_rgba(249,115,22,0.4)]"
          >
            Book Consultation
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-neutral-900 border-b border-white/10 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-gray-300 hover:text-orange-500 text-lg font-medium"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-4 w-full py-3 bg-orange-600 text-white text-center rounded-lg font-semibold"
              >
                Book Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6">
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-orange-300 text-sm mb-8 backdrop-blur-sm"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Available for New Consultations
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6 leading-tight"
        >
          Proficient Help & <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400">
            Value For Cash
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          We unequivocally accept the consistence methods. Be it basic IT documenting or fusion of a full-scaled company, our strategy is simplicity and hassle-free execution using state-of-the-art technology.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-full font-semibold transition-all shadow-[0_0_30px_-10px_rgba(234,88,12,0.6)] flex items-center justify-center gap-2 group"
          >
            Schedule Consultation
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#services"
            className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/20 hover:border-orange-500/50 text-white hover:bg-white/5 rounded-full font-semibold transition-all flex items-center justify-center gap-2"
          >
            View Services
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </a>
        </motion.div>

        {/* Stats Overlay */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 border-t border-white/10 pt-12"
        >
          {[
            { label: 'Projects Completed', value: 500, suffix: '+' },
            { label: 'Client Satisfaction', value: 100, suffix: '%' },
            { label: 'Google Rating', value: 5.0, suffix: '', decimals: 1 },
            { label: 'Years Experience', value: 15, suffix: '+' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center justify-center gap-0.5">
                <CountUp 
                  to={stat.value} 
                  separator=","
                  duration={2}
                  className="inline-block min-w-[1ch]"
                  decimals={stat.decimals || 0}
                />
                <span>{stat.suffix}</span>
              </h3>
              <p className="text-sm text-gray-500 uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 px-6 bg-neutral-900/50 relative border-y border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-orange-500 font-semibold tracking-wider uppercase text-sm">Why MRG Consultancy?</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-4 mb-6 leading-tight">
            Committed to Reducing <br /> Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400">Business Anxiety</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            We are committed to being the piece of your anxiety, all through the business life cycle, offering support at each stage to guarantee the business and individual are prospering persistently. We ensure you remain comfortable with all business, bookkeeping, and legal perspectives.
          </p>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10 hover:border-orange-500/30 transition-colors">
              <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center shrink-0">
                <Users className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <h4 className="text-white font-semibold">Youthful & Diligent Team</h4>
                <p className="text-gray-400 text-sm">A developing group of minds conveying the best administrations.</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10 hover:border-orange-500/30 transition-colors">
              <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h4 className="text-white font-semibold">Expert Capabilities</h4>
                <p className="text-gray-400 text-sm">Experienced professionals with advanced bookkeeping qualifications.</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10 hover:border-orange-500/30 transition-colors">
              <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <h4 className="text-white font-semibold">Hassle-Free Process</h4>
                <p className="text-gray-400 text-sm">Simplicity is our strategy. We use state-of-the-art technology for speed.</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, x: 20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6, delay: 0.2 }}
           className="relative"
        >
          <div className="absolute -inset-4 bg-gradient-to-r from-orange-600 to-red-600 rounded-3xl blur-2xl opacity-20" />
          <div className="relative bg-neutral-950 border border-white/10 rounded-3xl p-8 md:p-12 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-900/20 rounded-full blur-3xl -mr-16 -mt-16" />
            <div className="relative z-10">
               <h3 className="text-2xl font-bold text-white mb-6">Our Philosophy</h3>
               <blockquote className="text-xl font-medium text-gray-300 italic mb-8">
                 "To give definitive straightforwardness at reasonable costs. We likewise apply monthly investigation and carry out the best of innovative viabilities to work on our delivery."
               </blockquote>
               <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8" />
               <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-white/5 rounded-2xl">
                     <div className="text-3xl font-bold text-orange-500 mb-1">100%</div>
                     <div className="text-xs text-gray-500 uppercase">Transparency</div>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-2xl">
                     <div className="text-3xl font-bold text-red-400 mb-1">24/7</div>
                     <div className="text-xs text-gray-500 uppercase">Support</div>
                  </div>
               </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

const ServiceCard = ({ icon: Icon, title, description, tags }) => {
  return (
    <motion.div
      whileHover={{ y: -10, transition: { duration: 0.3 } }}
      className="group p-8 rounded-2xl bg-neutral-900/50 border border-white/10 hover:border-orange-500/30 backdrop-blur-sm transition-all hover:shadow-[0_0_30px_-10px_rgba(234,88,12,0.2)]"
    >
      <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center mb-6 group-hover:bg-orange-500/20 transition-colors">
        <Icon className="w-6 h-6 text-orange-500" />
      </div>
      <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
      <p className="text-gray-400 mb-6 leading-relaxed min-h-[80px]">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="text-xs px-3 py-1 rounded-full bg-white/5 text-gray-300 border border-white/10">
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const Services = () => {
  const services = [
    {
      icon: FileText,
      title: 'Filing Services',
      description: 'Comprehensive IT returns filing and GST compliance. We ensure your documents are processed with precision and submitted on time.',
      tags: ['IT Returns', 'GST Filing', 'TDS', 'Compliance'],
    },
    {
      icon: Building2,
      title: 'Registration Work',
      description: 'End-to-end support for company incorporation. Whether it is a startup or a full-scaled company, we handle the bureaucracy.',
      tags: ['Company Formation', 'MSME', 'FSSAI', 'Trademark'],
    },
    {
      icon: TrendingUp,
      title: 'Business Growth',
      description: 'Strategic consultancy to help your business prosper. We support you through every stage of the business life cycle.',
      tags: ['Strategy', 'Analysis', 'Scaling', 'Advisory'],
    },
    {
        icon: BarChart3,
        title: 'Other Services',
        description: 'A wide range of financial and legal auxiliary services tailored to meet specific business requirements.',
        tags: ['Legal', 'Audit', 'Bookkeeping', 'Payroll'],
    }
  ];

  return (
    <section id="services" className="py-24 px-6 relative">
      <div className="absolute top-1/3 right-0 w-1/3 h-1/3 bg-orange-900/10 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-semibold tracking-wider uppercase text-sm">Our Expertise</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">Comprehensive Consulting <br /> Solutions</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Tailored to your unique business challenges. We use state-of-the-art technology to give definitive straightforwardness at reasonable costs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

const GeminiLaunchpad = () => {
  const [idea, setIdea] = useState('');
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generatePlan = async () => {
    if (!idea.trim()) return;
    
    setLoading(true);
    setError('');
    setPlan(null);
    const apiKey = ""; // Empty string for runtime injection

    const prompt = `
      Act as a senior business consultant for MRG Consultancy (located in Chennai, India). 
      Analyze this business idea: "${idea}". 
      Return a JSON object (no markdown formatting, just the raw JSON) with the following structure:
      {
        "businessNames": ["name1", "name2", "name3"],
        "slogan": "catchy slogan",
        "complianceChecklist": ["Requirement 1 (e.g. GST)", "Requirement 2 (e.g. FSSAI)", "Requirement 3"],
        "strategicAdvice": "One short, punchy sentence of strategic advice."
      }
      Ensure the compliance checklist is specific to Indian laws.
    `;

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
             generationConfig: { responseMimeType: "application/json" }
          })
        }
      );

      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error.message);
      }

      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) {
        setPlan(JSON.parse(text));
      } else {
        setError('Failed to generate plan. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setError('Something went wrong. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="launchpad" className="py-24 px-6 relative bg-neutral-900/30 border-y border-white/5">
       <div className="max-w-4xl mx-auto relative z-10">
        
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 text-orange-300 text-sm mb-4 font-medium">
            {/* Sparkles removed */}
            Powered by Gemini AI
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">Business Architect ✨</h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Have a business idea? Let our AI consultant draft your initial launch plan with compliance requirements and branding ideas instantly.
          </p>
        </div>

        <div className="relative">
          <div className="bg-neutral-900 p-2 rounded-2xl border border-white/10 shadow-2xl flex flex-col md:flex-row gap-2 p-2">
            <input 
              type="text" 
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="E.g., A sustainable coffee shop in Chennai..." 
              className="flex-1 bg-transparent text-white px-6 py-4 focus:outline-none text-lg placeholder:text-gray-600"
              onKeyDown={(e) => e.key === 'Enter' && generatePlan()}
            />
            <button 
              onClick={generatePlan}
              disabled={loading || !idea.trim()}
              className="px-8 py-4 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white font-bold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-w-[200px]"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Consulting...
                </>
              ) : (
                <>
                  Draft
                </>
              )}
            </button>
          </div>
          {error && <p className="text-red-400 mt-3 text-center text-sm">{error}</p>}
        </div>

        <AnimatePresence>
          {plan && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <div className="bg-neutral-800/50 border border-white/10 p-8 rounded-2xl backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-amber-500/10 rounded-lg">
                    <Lightbulb className="w-6 h-6 text-amber-500" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Branding Ideas</h3>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Suggested Names</p>
                    <div className="flex flex-wrap gap-2">
                      {plan.businessNames.map((name, i) => (
                        <span key={i} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-orange-200 text-sm font-medium">
                          {name}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Slogan</p>
                    <p className="text-lg text-white font-medium italic">"{plan.slogan}"</p>
                  </div>
                </div>
              </div>

              <div className="bg-neutral-800/50 border border-white/10 p-8 rounded-2xl backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-blue-500/10 rounded-lg">
                    <CheckSquare className="w-6 h-6 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Compliance Check</h3>
                </div>
                
                <ul className="space-y-3">
                  {plan.complianceChecklist.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-2 bg-gradient-to-r from-orange-900/20 to-red-900/20 border border-orange-500/20 p-8 rounded-2xl relative overflow-hidden">
                <div className="relative z-10 flex items-start gap-4">
                  <div className="p-3 bg-orange-500/10 rounded-lg shrink-0">
                    <Briefcase className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">Consultant's Note</h3>
                    <p className="text-orange-100 leading-relaxed">
                      {plan.strategicAdvice}
                    </p>
                    <a href="#contact" className="inline-flex items-center gap-2 text-sm text-orange-500 font-semibold mt-4 hover:text-orange-400 transition-colors">
                      Discuss this plan with us <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>
       </div>
    </section>
  )
}

const Insights = () => {
  const posts = [
    {
      category: "Taxation",
      title: "GST Updates 2025: What Small Businesses Need to Know",
      description: "Understanding the new input tax credit rules and how they affect your monthly filings and cash flow.",
      date: "Mar 15, 2025",
      readTime: "5 min read"
    },
    {
      category: "Startups",
      title: "Startup India Registration: Benefits & Process",
      description: "A complete guide to recognizing your entity as a startup to avail 3-year tax holidays and self-certification.",
      date: "Mar 10, 2025",
      readTime: "7 min read"
    },
    {
      category: "Compliance",
      title: "Company Incorporation Checklist for Chennai Entrepreneurs",
      description: "From DIN applications to commencement of business certificates, here is the roadmap for a compliant launch.",
      date: "Feb 28, 2025",
      readTime: "6 min read"
    }
  ];

  return (
    <section id="insights" className="py-24 px-6 relative">
       <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="text-orange-500 font-semibold tracking-wider uppercase text-sm">News & Blog</span>
            <h2 className="text-4xl font-bold text-white mt-4">Latest Insights</h2>
          </div>
          <a href="#" className="text-orange-500 hover:text-orange-400 flex items-center gap-2 font-medium">
            View All Posts <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -10 }}
              className="group rounded-2xl bg-neutral-900/80 border border-white/10 overflow-hidden hover:border-orange-500/30 transition-all"
            >
              <div className="h-48 bg-gradient-to-br from-neutral-800 to-neutral-900 relative p-6 flex flex-col justify-between overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_120%,rgba(251,146,60,0.3),rgba(255,255,255,0))]" />
                <div className="relative z-10">
                   <span className="px-3 py-1 bg-orange-600 text-white text-xs font-semibold rounded-full">{post.category}</span>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-4 text-gray-500 text-xs mb-4">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors">{post.title}</h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">{post.description}</p>
                <button className="flex items-center gap-2 text-white font-medium text-sm group/btn">
                  Read Article <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
       </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Sindhuja Krishnaraj",
      text: "Very great work. I filed my 3 year IT returns. Very good planning and execution. Work got done in single day. Highly recommended.",
      date: "1 month ago",
      initials: "SK",
      color: "from-orange-500 to-red-500"
    },
    {
      name: "Kamatchi",
      text: "Explanation on query was crystal clear by the professional and response time was quick and resolved our requirements. Thanks.",
      date: "Recent",
      initials: "K",
      color: "from-amber-500 to-orange-500"
    },
    {
      name: "Lakshminarayanan",
      text: "Excellent service. Got service for Digital signature for our office. Their response was prompt and professional and satisfied with their services.",
      date: "Recent",
      initials: "L",
      color: "from-red-500 to-rose-500"
    },
    {
      name: "Senthil",
      text: "Such a good auditor, my filing done perfectly.",
      date: "7 years ago",
      initials: "S",
      color: "from-orange-600 to-amber-600"
    },
    {
      name: "Natarajan.CT",
      text: "Great Consulting Company And The Work Was Very Good Satisfying.",
      date: "8 years ago",
      initials: "NC",
      color: "from-yellow-500 to-orange-500"
    },
    {
      name: "SYED",
      text: "Good service and on time filing the GST with follow up calls.",
      date: "8 years ago",
      initials: "S",
      color: "from-orange-500 to-pink-500"
    },
    {
      name: "Vishnu",
      text: "The best and trustworthy consultancy. There is worth of it.",
      date: "8 years ago",
      initials: "V",
      color: "from-red-600 to-orange-600"
    },
    {
      name: "Moorthy",
      text: "Excellent taxation service.",
      date: "10 years ago",
      initials: "M",
      color: "from-amber-600 to-yellow-500"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  // Auto-play logic
  useEffect(() => {
    const timer = setInterval(() => {
      nextReview();
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const getReview = (index) => {
    return reviews[(index + reviews.length) % reviews.length];
  };

  return (
    <section id="testimonials" className="py-24 px-6 relative overflow-hidden bg-neutral-900/30 border-t border-white/5">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 text-yellow-400 mb-4">
              <Star fill="currentColor" />
              <Star fill="currentColor" />
              <Star fill="currentColor" />
              <Star fill="currentColor" />
              <Star fill="currentColor" />
              <span className="text-white font-bold ml-2 text-lg">4.9</span>
              <span className="text-gray-400 text-sm">(83 Google Reviews)</span>
            </div>
            <h2 className="text-4xl font-bold text-white">What Our Customers Say</h2>
          </div>
          <div className="flex gap-2">
            <button onClick={prevReview} className="p-3 rounded-full bg-neutral-800 hover:bg-orange-600 transition-colors text-white border border-white/10">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button onClick={nextReview} className="p-3 rounded-full bg-neutral-800 hover:bg-orange-600 transition-colors text-white border border-white/10">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="relative h-[300px] md:h-[250px] overflow-hidden">
           <AnimatePresence mode="wait">
             <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8 absolute w-full"
             >
                {/* Review 1 */}
                <div className="p-8 rounded-2xl bg-neutral-800/50 border border-white/5 relative">
                    <div className="absolute top-8 right-8 text-orange-500/20">
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" /></svg>
                    </div>
                    <p className="text-gray-300 text-lg leading-relaxed mb-6 line-clamp-3">
                      "{getReview(currentIndex).text}"
                    </p>
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${getReview(currentIndex).color} flex items-center justify-center text-white font-bold shrink-0`}>
                        {getReview(currentIndex).initials}
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">{getReview(currentIndex).name}</h4>
                        <p className="text-gray-500 text-sm">{getReview(currentIndex).date}</p>
                      </div>
                    </div>
                </div>

                {/* Review 2 */}
                <div className="p-8 rounded-2xl bg-neutral-800/50 border border-white/5 relative hidden md:block">
                    <div className="absolute top-8 right-8 text-orange-500/20">
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" /></svg>
                    </div>
                    <p className="text-gray-300 text-lg leading-relaxed mb-6 line-clamp-3">
                      "{getReview(currentIndex + 1).text}"
                    </p>
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${getReview(currentIndex + 1).color} flex items-center justify-center text-white font-bold shrink-0`}>
                        {getReview(currentIndex + 1).initials}
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">{getReview(currentIndex + 1).name}</h4>
                        <p className="text-gray-500 text-sm">{getReview(currentIndex + 1).date}</p>
                      </div>
                    </div>
                </div>
             </motion.div>
           </AnimatePresence>
        </div>
        
        <div className="mt-8 text-center">
            <a href="https://www.google.com/search?q=MRG+CONSULTANCY+Reviews" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-400 font-medium transition-colors">
              See all reviews on Google <ArrowRight className="w-4 h-4" />
            </a>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <span className="text-orange-500 font-semibold tracking-wider uppercase text-sm">Get in Touch</span>
            <h2 className="text-4xl font-bold text-white mt-4 mb-6">Ready to Transform Your Business?</h2>
            <p className="text-gray-400 mb-10">
              Contact us today for a free consultation. We are committed to being part of your anxiety-free business lifecycle.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-neutral-800 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Visit Us</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    No. 3/28A, Rajeshwari Nagar Annex,<br />
                    Karambakkam, Porur, Chennai - 600 116
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-neutral-800 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Call Us</h4>
                  <p className="text-gray-400 text-sm">044-24764868, 044-42105208</p>
                  <p className="text-gray-400 text-sm">+91 97909 34868, +91 73388 22868</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-neutral-800 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Email Us</h4>
                  <p className="text-gray-400 text-sm">mrng001@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-neutral-900 p-8 rounded-3xl border border-white/10 shadow-2xl shadow-orange-900/20">
            <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Your Name</label>
                  <input type="text" placeholder="John Doe" className="w-full bg-neutral-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Phone No</label>
                  <input type="tel" placeholder="+91 ..." className="w-full bg-neutral-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Your Email*</label>
                <input type="email" placeholder="john@example.com" className="w-full bg-neutral-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Message*</label>
                <textarea rows="4" placeholder="How can we help you?" className="w-full bg-neutral-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors resize-none"></textarea>
              </div>
              <button className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg transition-colors shadow-lg shadow-orange-900/20 mt-4">
                Submit Request
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-neutral-950 border-t border-white/10 py-12 px-6 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center text-white font-bold">M</div>
          <span className="text-white font-bold text-xl">MRG Consultancy</span>
        </div>
        <p className="text-gray-500 text-sm">© 2025 MRG Consultancy. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="text-gray-500 hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="text-gray-500 hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

const App = () => {
  useEffect(() => {
    // Set the favicon dynamically
    const link = document.querySelector("link[rel*='icon']") || document.createElement('link');
    link.type = 'image/png';
    link.rel = 'shortcut icon';
    link.href = './image-removebg-preview.png';
    document.getElementsByTagName('head')[0].appendChild(link);
  }, []);

  return (
    <Aurora>
      <div className="min-h-screen font-sans selection:bg-orange-500/30">
        <Navbar />
        <Hero />
        <About />
        <Services />
        <GeminiLaunchpad />
        <Insights />
        <Testimonials />
        <Contact />
        <Footer />
      </div>
    </Aurora>
  );
};

export default App;