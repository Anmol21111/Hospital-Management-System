import React, { useState, useEffect, useRef } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { User, UserRole, Doctor, Appointment, AppointmentStatus } from './types';
import { api } from './services/backendService';
import headerImg from "./assets/header_img.png";

import { 
  Activity, 
  Calendar, 
  Users, 
  User as UserIcon, 
  LayoutDashboard, 
  Stethoscope, 
  LogOut, 
  Menu, 
  X, 
  Clock, 
  CheckCircle, 
  ArrowRight,
  Trash2,
  Edit,
  Plus,
  Upload,
  BadgeCheck,
  Info,
  Camera,
  Check,
  Ban,
  Mail,
  Phone,
  MapPin,
  Heart,
  ShieldCheck,
  Zap,
  ChevronUp,
  Instagram,
  MessageCircle
} from 'lucide-react';

// --- Shared Layout Components ---

const Navbar = ({ user, onLogout }: { user: User | null, onLogout: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-slate-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 sm:h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 text-blue-600">
              <div className="bg-blue-600 p-1.5 sm:p-2 rounded-lg text-white">
                <Activity className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <span className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Prescripto</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-6 lg:space-x-10">
            <Link to="/" className="text-slate-600 hover:text-blue-600 font-bold uppercase text-xs tracking-widest transition-colors">Home</Link>
            <Link to="/doctors" className="text-slate-600 hover:text-blue-600 font-bold uppercase text-xs tracking-widest transition-colors">All Doctors</Link>
            <Link to="/about" className="text-slate-600 hover:text-blue-600 font-bold uppercase text-xs tracking-widest transition-colors">About</Link>
            <Link to="/contact" className="text-slate-600 hover:text-blue-600 font-bold uppercase text-xs tracking-widest transition-colors">Contact</Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
             {user ? (
              <div className="flex items-center gap-4">
                <Link to={user.role === UserRole.ADMIN ? "/admin" : "/dashboard"} className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 border border-blue-100 hover:bg-blue-100 transition-colors overflow-hidden">
                  {user.image ? <img src={user.image} className="w-full h-full object-cover" alt="User" /> : <UserIcon className="h-4 w-4 sm:h-5 sm:w-5" />}
                </Link>
                <button onClick={onLogout} className="text-slate-400 hover:text-red-500 transition-colors"><LogOut className="h-4 w-4 sm:h-5 sm:w-5" /></button>
              </div>
            ) : (
              <Link to="/login" className="bg-blue-600 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full font-bold text-sm sm:text-base hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20">Create account</Link>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 p-2">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-white border-b px-4 py-4 space-y-4">
          <Link to="/" onClick={() => setIsOpen(false)} className="block text-slate-600 font-bold text-sm uppercase tracking-widest">Home</Link>
          <Link to="/doctors" onClick={() => setIsOpen(false)} className="block text-slate-600 font-bold text-sm uppercase tracking-widest">All Doctors</Link>
          <Link to="/about" onClick={() => setIsOpen(false)} className="block text-slate-600 font-bold text-sm uppercase tracking-widest">About</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)} className="block text-slate-600 font-bold text-sm uppercase tracking-widest">Contact</Link>
          {user ? (
            <>
              <Link to={user.role === UserRole.ADMIN ? "/admin" : "/dashboard"} onClick={() => setIsOpen(false)} className="block text-blue-600 font-bold text-sm uppercase tracking-widest">My Account</Link>
              <button onClick={onLogout} className="block text-red-500 font-bold text-sm uppercase tracking-widest w-full text-left">Logout</button>
            </>
          ) : (
            <Link to="/login" onClick={() => setIsOpen(false)} className="block text-blue-600 font-bold text-sm uppercase tracking-widest">Login</Link>
          )}
        </div>
      )}
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-100 pt-16 sm:pt-24 pb-8 sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-12 sm:mb-20">
          <div className="space-y-4 sm:space-y-6">
            <div className="flex items-center space-x-2 text-blue-600">
              <div className="bg-blue-600 p-1.5 sm:p-2 rounded-lg text-white">
                <Activity className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <span className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Prescripto</span>
            </div>
            <p className="text-slate-500 leading-relaxed text-sm">
              We are committed to delivering the highest standard of medical care through innovation, expertise, and a patient-centric approach.
            </p>
            <div className="flex space-x-3 sm:space-x-4">
              <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                <Activity className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
              <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                <Users className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
              <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                <Mail className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-slate-900 font-black text-xs uppercase tracking-[0.2em] mb-4 sm:mb-8">Company</h4>
            <ul className="space-y-2 sm:space-y-4">
              <li><Link to="/" className="text-slate-500 hover:text-blue-600 transition-colors text-sm font-medium">Home</Link></li>
              <li><Link to="/about" className="text-slate-500 hover:text-blue-600 transition-colors text-sm font-medium">About us</Link></li>
              <li><Link to="/contact" className="text-slate-500 hover:text-blue-600 transition-colors text-sm font-medium">Contact us</Link></li>
              <li><Link to="/privacy" className="text-slate-500 hover:text-blue-600 transition-colors text-sm font-medium">Privacy policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 font-black text-xs uppercase tracking-[0.2em] mb-4 sm:mb-8">Specialities</h4>
            <ul className="space-y-2 sm:space-y-4">
              <li><Link to="/doctors?dept=General Physician" className="text-slate-500 hover:text-blue-600 transition-colors text-sm font-medium">General Physician</Link></li>
              <li><Link to="/doctors?dept=Neurologist" className="text-slate-500 hover:text-blue-600 transition-colors text-sm font-medium">Neurologist</Link></li>
              <li><Link to="/doctors?dept=Pediatrician" className="text-slate-500 hover:text-blue-600 transition-colors text-sm font-medium">Pediatrician</Link></li>
              <li><Link to="/doctors?dept=Dermatologist" className="text-slate-500 hover:text-blue-600 transition-colors text-sm font-medium">Dermatologist</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 font-black text-xs uppercase tracking-[0.2em] mb-4 sm:mb-8">Get In Touch</h4>
            <ul className="space-y-4 sm:space-y-6">
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 shrink-0" />
                <span className="text-slate-500 text-sm font-medium">+1-212-456-7890</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 shrink-0" />
                <span className="text-slate-500 text-sm font-medium">contact@prescripto.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 shrink-0" />
                <span className="text-slate-500 text-sm font-medium">27th Cross, 5th Main Road, NYC</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-50 pt-6 sm:pt-12 text-center">
          <p className="text-slate-400 font-bold text-[8px] sm:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.4em]">
            Copyright © 2024 Prescripto - All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

// --- Contact Page ---

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    api.addMessage(formData);
    alert("Message sent successfully!");
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="relative overflow-hidden py-16 sm:py-28 px-4">
      
      {/* Background Gradient Blur Effects */}
      <div className="absolute top-0 left-1/4 w-48 sm:w-96 h-48 sm:h-96 bg-blue-400/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-48 sm:w-96 h-48 sm:h-96 bg-purple-400/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-8 sm:gap-16 items-center">

        {/* Left Info Section */}
        <div className="space-y-4 sm:space-y-8">
          <p className="text-blue-600 font-black uppercase tracking-[0.3em] text-xs">
            Contact Us
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
            Let's Talk About <br className="hidden sm:block" /> Your Health
          </h1>

          <p className="text-slate-500 text-base sm:text-lg leading-relaxed">
            Have a question or need medical assistance?  
            Our team is always ready to guide you with care and precision.
          </p>

          <div className="space-y-4 sm:space-y-6 pt-4 sm:pt-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 shadow-sm">
                <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <span className="text-sm sm:text-base text-slate-600 font-medium">+1-212-456-7890</span>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 shadow-sm">
                <Mail className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <span className="text-sm sm:text-base text-slate-600 font-medium">support@prescripto.com</span>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 shadow-sm">
                <MapPin className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <span className="text-sm sm:text-base text-slate-600 font-medium">27th Cross, NYC</span>
            </div>
          </div>
        </div>

        {/* Right Form Section */}
        <div className="relative backdrop-blur-xl bg-white/70 border border-white/40 shadow-2xl rounded-3xl sm:rounded-[3rem] p-6 sm:p-12">

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-8">

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <input
                required
                placeholder="Full Name"
                className="w-full p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-white/60 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none font-medium transition-all text-sm sm:text-base"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />

              <input
                required
                type="email"
                placeholder="Email Address"
                className="w-full p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-white/60 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none font-medium transition-all text-sm sm:text-base"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <input
              required
              placeholder="Subject"
              className="w-full p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-white/60 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none font-medium transition-all text-sm sm:text-base"
              value={formData.subject}
              onChange={e => setFormData({...formData, subject: e.target.value})}
            />

            <textarea
              required
              rows={4}
              placeholder="Write your message..."
              className="w-full p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-white/60 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none font-medium transition-all resize-none text-sm sm:text-base"
              value={formData.message}
              onChange={e => setFormData({...formData, message: e.target.value})}
            />

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 sm:py-5 rounded-full font-bold text-xs sm:text-sm uppercase tracking-widest shadow-2xl hover:scale-[1.02] active:scale-95 transition-all duration-300"
            >
              Send Message
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

const FloatingActions = () => {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 sm:bottom-8 right-4 sm:right-8 z-[100] flex flex-col items-center gap-2 sm:gap-4">
      {/* Scroll to Top Button */}
      {showScroll && (
        <button 
          onClick={scrollToTop}
          className="w-10 h-10 sm:w-14 sm:h-14 bg-white text-blue-600 rounded-xl sm:rounded-2xl shadow-2xl flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1 active:scale-95 border border-slate-100 group"
          title="Scroll to Top"
        >
          <ChevronUp className="h-6 w-6 sm:h-8 sm:w-8 transition-transform group-hover:-translate-y-1" />
        </button>
      )}

      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/9569823629" 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-12 h-12 sm:w-16 sm:h-16 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="h-6 w-6 sm:h-9 sm:w-9 fill-white" />
      </a>

      {/* Instagram Button */}
      <a 
        href="https://instagram.com" 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
        title="Follow on Instagram"
      >
        <Instagram className="h-6 w-6 sm:h-9 sm:w-9" />
      </a>
    </div>
  );
};

// --- Page Components ---

const About = () => {
  return (
    <div className="pb-16 sm:pb-32">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-24">
        <div className="flex flex-col md:flex-row items-center gap-8 sm:gap-16">
          <div className="flex-1 order-2 md:order-1">
             <img 
               src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200" 
               className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover rounded-3xl sm:rounded-[3rem] shadow-2xl" 
               alt="Medical team" 
             />
          </div>
          <div className="flex-1 space-y-4 sm:space-y-8 order-1 md:order-2">
            <h4 className="text-blue-600 font-black text-xs uppercase tracking-[0.3em]">Our Story</h4>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">Revolutionizing the <br className="hidden sm:block" /> Healthcare Experience</h1>
            <p className="text-slate-500 leading-relaxed text-base sm:text-lg">
              Prescripto was founded with a clear vision: to bridge the gap between patients and specialized medical expertise through cutting-edge technology.
            </p>
            <p className="text-slate-500 leading-relaxed text-base sm:text-lg">
              Our platform brings together the world's most trusted medical professionals into a single, intuitive ecosystem.
            </p>
            <div className="pt-4 sm:pt-8 flex flex-wrap gap-6 sm:gap-12">
               <div>
                  <p className="text-2xl sm:text-3xl font-black text-slate-900">10k+</p>
                  <p className="text-[8px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Patients</p>
               </div>
               <div>
                  <p className="text-2xl sm:text-3xl font-black text-slate-900">500+</p>
                  <p className="text-[8px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Specialists</p>
               </div>
               <div>
                  <p className="text-2xl sm:text-3xl font-black text-slate-900">20+</p>
                  <p className="text-[8px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Departments</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-slate-900 py-16 sm:py-32 text-white">
         <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12 sm:mb-20 space-y-2 sm:space-y-4">
               <h4 className="text-blue-500 font-black text-xs uppercase tracking-[0.3em]">Why Us</h4>
               <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">The Prescripto Edge</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
               {[
                 { 
                   title: 'EFFICIENCY', 
                   desc: 'Streamlined appointment scheduling that fits into your busy lifestyle seamlessly.',
                   icon: <Zap className="h-8 w-8 sm:h-10 sm:w-10" />
                 },
                 { 
                   title: 'CONVENIENCE', 
                   desc: 'Access our network of trusted healthcare professionals in your area from anywhere.',
                   icon: <ShieldCheck className="h-8 w-8 sm:h-10 sm:w-10" />
                 },
                 { 
                   title: 'PERSONALIZATION', 
                   desc: 'Tailored recommendations and reminders to help you stay on top of your health.',
                   icon: <Heart className="h-8 w-8 sm:h-10 sm:w-10" />
                 }
               ].map((card, i) => (
                 <div key={i} className="bg-slate-800/50 p-6 sm:p-12 rounded-3xl sm:rounded-[3rem] border border-slate-700/50 hover:border-blue-500 transition-all group">
                    <div className="text-blue-500 mb-4 sm:mb-8 group-hover:scale-110 transition-transform duration-500">
                       {card.icon}
                    </div>
                    <h3 className="text-base sm:text-xl font-black mb-3 sm:mb-6 tracking-widest">{card.title}</h3>
                    <p className="text-slate-400 leading-relaxed font-medium text-sm sm:text-base">
                       {card.desc}
                    </p>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* Our Mission */}
      <section className="max-w-7xl mx-auto px-4 py-16 sm:py-32">
         <div className="bg-blue-600 rounded-3xl sm:rounded-[4rem] p-6 sm:p-12 md:p-24 text-center text-white relative overflow-hidden">
            <div className="relative z-10 max-w-3xl mx-auto space-y-4 sm:space-y-8">
               <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">Our Global Mission</h2>
               <p className="text-blue-100 text-base sm:text-lg md:text-xl leading-relaxed font-medium px-4">
                 To empower individuals by providing instant access to world-class medical specialists, fostering a future where healthcare is a right that is effortlessly accessible to everyone, everywhere.
               </p>
               <Link to="/doctors" className="inline-flex items-center gap-2 sm:gap-3 bg-white text-blue-600 px-6 sm:px-10 py-3 sm:py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-blue-50 transition-all shadow-xl">
                  Meet our Specialists <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
               </Link>
            </div>
            <div className="absolute top-0 right-0 w-32 sm:w-64 h-32 sm:h-64 bg-white/5 rounded-full -mr-16 sm:-mr-32 -mt-16 sm:-mt-32"></div>
            <div className="absolute bottom-0 left-0 w-32 sm:w-64 h-32 sm:h-64 bg-white/5 rounded-full -ml-16 sm:-ml-32 -mb-16 sm:-mb-32"></div>
         </div>
      </section>
    </div>
  );
};

const HomeContent = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  useEffect(() => { setDoctors(api.getDoctors().slice(0, 8)); }, []);

  return (
    <div className="space-y-12 sm:space-y-24 pb-12 sm:pb-24">
      <section className="max-w-7xl mx-auto px-4 mt-4 sm:mt-8">
        <div className="bg-blue-600 rounded-3xl sm:rounded-[3rem] p-6 sm:p-10 md:p-20 flex flex-col md:flex-row items-center gap-6 sm:gap-12 text-white relative overflow-hidden">
           <div className="relative z-10 flex-1">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold leading-tight">Book Appointment <br className="hidden sm:block" /> With Trusted Doctors</h1>
              <div className="mt-6 sm:mt-10 flex items-center gap-3 sm:gap-4">
                <div className="flex -space-x-3 sm:-space-x-4">
                  {[1,2,3,4].map(i => <img key={i} src={`https://i.pravatar.cc/100?u=${i+20}`} className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full border-2 sm:border-4 border-blue-600" alt="Avatar" />)}
                </div>
                <p className="text-blue-100 font-medium max-w-xs text-xs sm:text-sm">Simply browse through our extensive list of trusted doctors, schedule your appointment hassle-free.</p>
              </div>
              <Link to="/doctors" className="mt-6 sm:mt-10 bg-white text-blue-600 px-6 sm:px-10 py-3 sm:py-4 rounded-full font-bold inline-flex items-center gap-2 hover:bg-blue-50 transition-all shadow-xl hover:-translate-y-1 text-sm sm:text-base">
                Book appointment <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </Link>
           </div>
           <img 
             src={headerImg}
             className="w-full md:w-[400px] lg:w-[550px] h-[300px] sm:h-[400px] lg:h-[550px] object-cover rounded-2xl sm:rounded-[2.5rem] shadow-2xl"
             alt="Doctors" 
           />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mb-2 sm:mb-4">Find by Speciality</h2>
        <p className="text-slate-500 max-w-xl mx-auto mb-8 sm:mb-12 text-sm sm:text-base px-4">Simply browse through our extensive list of trusted doctors, schedule your appointment hassle-free.</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 sm:gap-8">
          {['General Physician', 'Gynecologist', 'Dermatologist', 'Pediatrician', 'Neurologist', 'Gastroenterologist'].map(spec => (
            <Link key={spec} to={`/doctors?dept=${spec}`} className="group flex flex-col items-center gap-2 sm:gap-4 transition-all hover:-translate-y-2">
              <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-blue-50 rounded-full flex items-center justify-center group-hover:bg-blue-600 transition-colors shadow-sm">
                 <Stethoscope className="h-6 w-6 sm:h-8 sm:w-8 md:h-10 md:w-10 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <span className="text-xs sm:text-sm font-bold text-slate-600 group-hover:text-blue-600 text-center">{spec}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mb-2 sm:mb-4">Top Doctors to Book</h2>
          <p className="text-slate-500 max-w-xl mx-auto text-sm sm:text-base px-4">Simply browse through our extensive list of trusted doctors.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {doctors.map(doc => (
            <Link to={`/appointment/${doc.id}`} key={doc.id} className="bg-white rounded-2xl sm:rounded-[2rem] overflow-hidden border border-slate-100 group hover:shadow-2xl transition-all duration-500">
               <div className="h-48 sm:h-56 md:h-64 overflow-hidden bg-blue-50">
                 <img src={doc.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={doc.name} />
               </div>
               <div className="p-4 sm:p-6 lg:p-8">
                 <div className="flex items-center gap-2 mb-2 sm:mb-3">
                   <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full animate-pulse"></div>
                   <span className="text-[8px] sm:text-[10px] font-bold text-green-600 uppercase tracking-widest">Available</span>
                 </div>
                 <h3 className="text-base sm:text-lg lg:text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{doc.name}</h3>
                 <p className="text-slate-400 text-xs sm:text-sm font-medium mt-1">{doc.department}</p>
               </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

const DoctorsList = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const deptFilter = searchParams.get('dept') || 'All';
  
  useEffect(() => { setDoctors(api.getDoctors()); }, []);

  const departments = ['General Physician', 'Gynecologist', 'Dermatologist', 'Pediatrician', 'Neurologist', 'Gastroenterologist'];
  const filteredDoctors = deptFilter === 'All' ? doctors : doctors.filter(d => d.department === deptFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:py-16">
      {/* Mobile Filter Toggle */}
      <div className="md:hidden mb-4">
        <button 
          onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
          className="w-full bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between font-bold"
        >
          <span>Filter by Department</span>
          {mobileFilterOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-6 sm:gap-12">
        {/* Filters - Mobile */}
        <div className={`md:hidden ${mobileFilterOpen ? 'block' : 'hidden'} mb-4`}>
          <div className="bg-white p-4 rounded-2xl border border-slate-100 space-y-2">
            <button 
              onClick={() => { setSearchParams({}); setMobileFilterOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-xl font-bold transition-all border ${deptFilter === 'All' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-100'}`}
            >
              All Specialists
            </button>
            {departments.map(dept => (
              <button 
                key={dept}
                onClick={() => { setSearchParams({ dept }); setMobileFilterOpen(false); }}
                className={`w-full text-left px-4 py-3 rounded-xl font-bold transition-all border ${deptFilter === dept ? 'bg-blue-50 text-blue-600 border-blue-200' : 'bg-white text-slate-600 border-slate-100'}`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Filters */}
        <div className="hidden md:block w-full md:w-64 shrink-0 space-y-3">
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Departments</p>
          <button 
            onClick={() => setSearchParams({})}
            className={`w-full text-left px-4 sm:px-6 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold transition-all border ${deptFilter === 'All' ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-500/20' : 'bg-white text-slate-600 border-slate-100 hover:border-blue-200'}`}
          >
            All Specialists
          </button>
          {departments.map(dept => (
            <button 
              key={dept}
              onClick={() => setSearchParams({ dept })}
              className={`w-full text-left px-4 sm:px-6 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold transition-all border ${deptFilter === dept ? 'bg-blue-50 text-blue-600 border-blue-200' : 'bg-white text-slate-600 border-slate-100 hover:border-blue-200'}`}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* Doctors Grid */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {filteredDoctors.map(doc => (
            <Link to={`/appointment/${doc.id}`} key={doc.id} className="bg-white rounded-2xl sm:rounded-[2rem] overflow-hidden border border-slate-100 group hover:shadow-xl transition-all">
               <div className="h-48 sm:h-56 overflow-hidden bg-blue-50">
                 <img src={doc.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={doc.name} />
               </div>
               <div className="p-4 sm:p-6 lg:p-8">
                 <div className="flex items-center gap-2 mb-2 sm:mb-3">
                   <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full"></div>
                   <span className="text-[8px] sm:text-[10px] font-bold text-green-600 uppercase tracking-widest">Available</span>
                 </div>
                 <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-blue-600">{doc.name}</h3>
                 <p className="text-slate-400 text-xs sm:text-xs font-bold uppercase tracking-widest mt-1">{doc.department}</p>
               </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

const AppointmentBooking = ({ user }: { user: User | null }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [days, setDays] = useState<{ day: string, date: string, full: string }[]>([]);

  useEffect(() => {
    const doc = api.getDoctorById(id || '');
    if (doc) setDoctor(doc);

    const dayLabels = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    const week = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      week.push({
        day: dayLabels[d.getDay()],
        date: d.getDate().toString(),
        full: d.toISOString().split('T')[0]
      });
    }
    setDays(week);
    if (week.length > 0) setSelectedDate(week[0].full);
  }, [id]);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { alert("Please login to book an appointment."); return navigate('/login'); }
    if (!selectedTime) return alert("Please select a time slot.");

    setLoading(true);
    setTimeout(() => {
      const result = api.bookAppointment({
        patientId: user.id,
        patientName: user.name,
        patientImage: user.image,
        doctorId: doctor!.id,
        doctorName: doctor!.name,
        department: doctor!.department,
        date: selectedDate,
        time: selectedTime,
      });

      setLoading(false);
      if (typeof result === 'string') {
        alert(result);
        setSelectedTime('');
      } else {
        alert("Success! Your appointment is confirmed.");
        navigate('/dashboard');
      }
    }, 1000);
  };

  if (!doctor) return <div className="py-20 sm:py-40 text-center font-bold text-base sm:text-xl text-slate-400">Loading specialist profile...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:py-16">
      <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 items-start mb-12 sm:mb-24">
        <div className="w-full lg:w-[400px] shrink-0 bg-blue-600 rounded-2xl sm:rounded-[2.5rem] p-2 sm:p-4 shadow-2xl overflow-hidden group">
           <img src={doctor.image} className="w-full h-[300px] sm:h-[400px] lg:h-[450px] object-cover rounded-xl sm:rounded-[2rem] transition-transform duration-700 group-hover:scale-105" alt={doctor.name} />
        </div>
        <div className="flex-1 bg-white p-6 sm:p-8 lg:p-12 xl:p-16 rounded-2xl sm:rounded-[3rem] border border-slate-100 shadow-xl shadow-blue-900/5 w-full">
           <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-6">
             <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900">{doctor.name}</h1>
             <BadgeCheck className="h-5 w-5 sm:h-6 sm:w-6 lg:h-8 lg:w-8 text-blue-600 fill-blue-50" />
           </div>
           <p className="font-bold text-xs sm:text-sm uppercase tracking-widest text-slate-500 mb-4 sm:mb-8">{doctor.qualification} - {doctor.department}</p>
           <div className="flex items-center gap-2 mb-4 sm:mb-6">
              <span className="bg-blue-50 text-blue-600 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[8px] sm:text-[10px] font-black uppercase border border-blue-100">{doctor.experience} Experience</span>
           </div>
           <p className="text-slate-500 text-sm sm:text-base lg:text-lg leading-relaxed mb-6 sm:mb-10">{doctor.description || "Leading specialist in comprehensive medical care."}</p>
           <div className="pt-4 sm:pt-8 border-t border-slate-50 text-xl sm:text-2xl font-black text-slate-900">Consultation fee: <span className="text-blue-600">₹{doctor.fees}</span></div>
        </div>
      </div>

      <div className="max-w-4xl bg-white p-4 sm:p-6 lg:p-12 rounded-2xl sm:rounded-[3rem] border border-slate-100 shadow-xl shadow-blue-900/5">
        <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-6 sm:mb-10 flex items-center gap-2">
          <Calendar className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
          Select Booking Slot
        </h3>
        <div className="flex gap-2 sm:gap-5 overflow-x-auto pb-4 sm:pb-8 mb-6 sm:mb-12 scrollbar-hide">
          {days.map(d => (
            <button 
              key={d.full} 
              onClick={() => { setSelectedDate(d.full); setSelectedTime(''); }} 
              className={`flex flex-col items-center justify-center min-w-[65px] sm:min-w-[85px] h-20 sm:h-28 rounded-2xl sm:rounded-[2.5rem] border-2 transition-all duration-300 ${selectedDate === d.full ? 'bg-blue-600 text-white border-blue-600 shadow-2xl shadow-blue-600/30' : 'bg-white text-slate-400 border-slate-100 hover:border-blue-300'}`}
            >
              <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-widest">{d.day}</span>
              <span className="text-lg sm:text-2xl font-black mt-1 sm:mt-2">{d.date}</span>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 sm:gap-5 mb-8 sm:mb-14">
          {doctor.availableSlots.map(slot => {
            const isBooked = api.isSlotBooked(doctor.id, selectedDate, slot);
            return (
              <button 
                key={slot} 
                disabled={isBooked} 
                onClick={() => setSelectedTime(slot)} 
                className={`px-4 sm:px-6 lg:px-10 py-2 sm:py-3 lg:py-4 rounded-full text-xs sm:text-sm font-bold transition-all border-2 ${
                  isBooked 
                  ? 'bg-slate-50 text-slate-300 border-slate-50 cursor-not-allowed line-through opacity-60' 
                  : selectedTime === slot 
                    ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-500/20' 
                    : 'bg-white text-slate-400 border-slate-100 hover:border-blue-600 hover:text-blue-600'
                }`}
              >
                {slot}
              </button>
            );
          })}
        </div>
        <button 
          onClick={handleBooking} 
          disabled={loading || !selectedTime} 
          className="w-full sm:w-auto bg-blue-600 text-white px-6 sm:px-10 lg:px-16 py-4 sm:py-5 lg:py-6 rounded-full font-black text-xs sm:text-sm uppercase tracking-widest hover:bg-blue-700 transition-all shadow-2xl shadow-blue-500/30 active:scale-95 disabled:bg-slate-100 disabled:text-slate-300"
        >
          {loading ? 'Confirming reservation...' : 'Confirm Appointment'}
        </button>
      </div>
    </div>
  );
};

const PatientDashboard = ({ user, onUserUpdate }: { user: User, onUserUpdate: (u: User) => void }) => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { setAppointments(api.getAppointmentsByUser(user.id)); }, [user.id]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const updatedUser = api.updateUser(user.id, { image: reader.result as string });
        onUserUpdate(updatedUser);
        alert("Profile photo updated!");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCancel = (id: string) => {
    if (confirm('Cancel this appointment?')) { api.cancelAppointment(id); setAppointments(api.getAppointmentsByUser(user.id)); }
  };

  const getStatusColor = (status: AppointmentStatus) => {
    switch (status) {
      case AppointmentStatus.APPROVED: return 'bg-green-100 text-green-700';
      case AppointmentStatus.PENDING: return 'bg-yellow-100 text-yellow-700';
      case AppointmentStatus.CANCELLED: return 'bg-red-100 text-red-700';
      case AppointmentStatus.COMPLETED: return 'bg-blue-100 text-blue-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:py-20">
      <div className="flex flex-col lg:flex-row gap-6 sm:gap-12">
        <div className="w-full lg:w-80 shrink-0">
          <div className="bg-white p-6 sm:p-10 rounded-3xl sm:rounded-[3rem] shadow-xl border border-slate-100 sticky top-24">
            <div className="text-center">
              <div className="relative w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 mx-auto mb-4 sm:mb-6 group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                <div className="w-full h-full bg-blue-50 rounded-2xl sm:rounded-[2rem] flex items-center justify-center text-blue-600 border border-blue-100 overflow-hidden shadow-inner">
                  {user.image ? <img src={user.image} className="w-full h-full object-cover" alt="Me" /> : <UserIcon className="h-8 w-8 sm:h-10 sm:w-10 lg:h-14 lg:w-14" />}
                </div>
                <div className="absolute inset-0 bg-black/40 rounded-2xl sm:rounded-[2rem] hidden group-hover:flex items-center justify-center text-white transition-all">
                   <Camera className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
                </div>
                <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{user.name}</h2>
              <p className="text-slate-500 font-medium mt-1 text-xs sm:text-sm break-all">{user.email}</p>
            </div>
            
            <div className="mt-6 sm:mt-10 pt-6 sm:pt-10 border-t border-slate-50">
              <div className="bg-slate-50 p-4 sm:p-6 rounded-2xl sm:rounded-[2rem] text-center">
                <p className="text-2xl sm:text-3xl font-black text-slate-900">{appointments.length}</p>
                <p className="text-[8px] sm:text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Visits logged</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-12">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900">Appointment Archive</h1>
            <Link to="/doctors" className="bg-blue-600 text-white px-4 sm:px-6 lg:px-8 py-3 sm:py-4 rounded-full font-bold shadow-xl shadow-blue-500/20 text-sm sm:text-base"><Plus className="h-4 w-4 sm:h-5 sm:w-5 inline mr-2" /> Book New</Link>
          </div>
          <div className="space-y-4 sm:space-y-6">
            {appointments.length > 0 ? (
              appointments.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(appt => (
                <div key={appt.id} className="bg-white p-4 sm:p-6 lg:p-10 rounded-2xl sm:rounded-3xl lg:rounded-[3rem] shadow-xl border border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 lg:gap-10 group transition-all hover:border-blue-200">
                  <div className="flex items-center space-x-4 sm:space-x-6 lg:space-x-8">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-blue-50 rounded-xl sm:rounded-2xl lg:rounded-[1.5rem] flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-500">
                      <Stethoscope className="h-6 w-6 sm:h-8 sm:w-8 lg:h-10 lg:w-10 text-blue-600 group-hover:text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-base sm:text-lg lg:text-2xl text-slate-900">{appt.doctorName}</h4>
                      <p className="text-blue-600 font-black uppercase text-[8px] sm:text-[10px] tracking-widest">{appt.department}</p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 lg:gap-10">
                    <div>
                      <p className="text-[8px] sm:text-[10px] font-black text-slate-400 uppercase mb-1 sm:mb-2">Schedule</p>
                      <p className="font-black text-slate-800 text-sm sm:text-base lg:text-lg">{appt.date}</p>
                      <p className="text-slate-500 text-xs sm:text-sm font-bold">{appt.time}</p>
                    </div>
                    <div className="flex flex-col items-start sm:items-center">
                      <p className="text-[8px] sm:text-[10px] font-black text-slate-400 uppercase mb-1 sm:mb-3">Status</p>
                      <span className={`px-3 sm:px-4 lg:px-6 py-1 sm:py-1.5 lg:py-2 rounded-full text-[8px] sm:text-[10px] font-black uppercase tracking-widest ${getStatusColor(appt.status)}`}>{appt.status}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-end">
                    {(appt.status === AppointmentStatus.PENDING || appt.status === AppointmentStatus.APPROVED) && (
                      <button onClick={() => handleCancel(appt.id)} className="p-3 sm:p-4 lg:p-5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl sm:rounded-2xl lg:rounded-[1.5rem] transition-all"><Trash2 className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7" /></button>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-16 sm:py-24 bg-white rounded-2xl sm:rounded-[3rem] border-2 border-dashed border-slate-100">
                <p className="text-slate-300 font-bold text-sm sm:text-base">No appointments found.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Admin Components ---

const AdminSidebar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  
  const menuItems = [
    { id: 'dashboard', icon: <LayoutDashboard />, label: 'Dashboard' },
    { id: 'doctors', icon: <Stethoscope />, label: 'Specialists' },
    { id: 'appointments', icon: <Calendar />, label: 'Bookings' },
    { id: 'patients', icon: <Users />, label: 'Directory' },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button 
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-slate-900 text-white p-3 rounded-xl"
      >
        {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* Sidebar */}
      <div className={`fixed lg:static inset-y-0 left-0 z-40 transform ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 ease-in-out w-64 sm:w-80 bg-slate-900 min-h-screen text-slate-400 p-6 sm:p-8 lg:p-12 flex flex-col space-y-8 sm:space-y-16 shadow-2xl shrink-0 overflow-y-auto`}>
        <div className="flex items-center space-x-2 sm:space-x-3 text-white">
          <Activity className="h-6 w-6 sm:h-8 sm:w-8 lg:h-10 lg:w-10 text-blue-500" />
          <span className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight">Prescripto</span>
        </div>
        <div className="flex-1 space-y-3 sm:space-y-6">
          {menuItems.map(item => (
            <button key={item.id} onClick={() => { setActiveTab(item.id); setIsMobileOpen(false); }} className={`w-full flex items-center space-x-3 sm:space-x-5 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 lg:py-5 rounded-xl sm:rounded-2xl lg:rounded-[2rem] transition-all duration-500 ${activeTab === item.id ? 'bg-blue-600 text-white shadow-2xl shadow-blue-500/30' : 'hover:bg-slate-800 hover:text-white'}`}>
              {React.cloneElement(item.icon as React.ReactElement<any>, { className: 'h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6' })}
              <span className="font-black text-xs sm:text-sm uppercase tracking-widest">{item.label}</span>
            </button>
          ))}
        </div>
        <div className="pt-6 sm:pt-10 border-t border-slate-800">
          <Link to="/" className="flex items-center space-x-3 sm:space-x-5 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 lg:py-5 rounded-xl sm:rounded-2xl lg:rounded-[2rem] hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-all">
            <LogOut className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
            <span className="font-black text-xs sm:text-sm uppercase tracking-widest">Sign Out</span>
          </Link>
        </div>
      </div>
    </>
  );
};

const ManageDoctors = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingDoctorId, setEditingDoctorId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [newSlotTime, setNewSlotTime] = useState('');
  
  const inputStyle = "w-full p-3 sm:p-4 lg:p-5 rounded-xl sm:rounded-2xl border border-slate-100 bg-slate-50 font-bold text-sm sm:text-base focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all";

  const initialFormState: Omit<Doctor, 'id'> = {
    name: '',
    email: '',
    password: '',
    department: 'General Physician',
    qualification: '',
    experience: '',
    fees: '',
    address1: '',
    address2: '',
    availableSlots: [],
    image: '',
    description: ''
  };

  const [formData, setFormData] = useState<Omit<Doctor, 'id'>>(initialFormState);

  useEffect(() => {
    setDoctors(api.getDoctors());
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () =>
        setFormData({ ...formData, image: reader.result as string });
      reader.readAsDataURL(file);
    }
  };

  const addSlot = () => {
    if (
      newSlotTime.trim() &&
      !formData.availableSlots.includes(newSlotTime.trim())
    ) {
      setFormData({
        ...formData,
        availableSlots: [...formData.availableSlots, newSlotTime.trim()].sort()
      });
      setNewSlotTime('');
    }
  };

  const removeSlot = (slot: string) =>
    setFormData({
      ...formData,
      availableSlots: formData.availableSlots.filter(s => s !== slot)
    });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingDoctorId) {
      api.updateDoctor(editingDoctorId, formData);
    } else {
      api.addDoctor({
        ...formData,
        image:
          formData.image ||
          'https://images.unsplash.com/photo-1559839734-2b71f1536783?w=400'
      });
    }

    setDoctors(api.getDoctors());
    setIsFormOpen(false);
    setEditingDoctorId(null);
    setFormData(initialFormState);
  };

  const startEdit = (doc: Doctor) => {
    setEditingDoctorId(doc.id);
    setFormData({
      name: doc.name,
      email: doc.email,
      password: doc.password || '',
      department: doc.department,
      qualification: doc.qualification,
      experience: doc.experience,
      fees: doc.fees,
      address1: doc.address1 || '',
      address2: doc.address2 || '',
      availableSlots: [...doc.availableSlots],
      image: doc.image,
      description: doc.description || ''
    });
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Remove this specialist?')) {
      api.deleteDoctor(id);
      setDoctors(api.getDoctors());
    }
  };

  if (isFormOpen) {
    return (
      <div className="p-4 sm:p-8 lg:p-16 max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-12">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900">
            {editingDoctorId ? 'Modify Profile' : 'New Specialist Registration'}
          </h1>
          <button
            onClick={() => setIsFormOpen(false)}
            className="p-3 sm:p-4 lg:p-5 hover:bg-white rounded-full transition-all border border-transparent hover:border-slate-100"
          >
            <X className="h-5 w-5 sm:h-6 sm:w-6 lg:h-8 lg:w-8 text-slate-400" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-4 sm:p-8 lg:p-16 rounded-3xl sm:rounded-[4rem] shadow-2xl border border-slate-100 space-y-6 sm:space-y-8 lg:space-y-12"
        >
          {/* PROFILE IMAGE */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 lg:gap-10">
            <div
              onClick={() => fileInputRef.current?.click()}
              className="w-20 h-20 sm:w-24 sm:h-24 lg:w-32 lg:h-32 bg-blue-50 rounded-2xl sm:rounded-3xl lg:rounded-[2.5rem] border-4 border-white shadow-xl flex items-center justify-center cursor-pointer overflow-hidden relative group"
            >
              {formData.image ? (
                <img
                  src={formData.image}
                  className="w-full h-full object-cover"
                  alt="Preview"
                />
              ) : (
                <UserIcon className="h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 text-blue-200" />
              )}

              <div className="absolute inset-0 bg-blue-600/60 hidden group-hover:flex items-center justify-center backdrop-blur-sm">
                <Upload className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-white" />
              </div>
            </div>

            <div className="text-center sm:text-left">
              <p className="text-slate-900 font-black text-base sm:text-lg mb-1">
                Doctor Portrait
              </p>
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-blue-600 font-bold text-sm hover:underline"
              >
                Change image
              </button>
            </div>
          </div>

          {/* BASIC DETAILS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-12">
            <input
              required
              className={inputStyle}
              placeholder="Full Name"
              value={formData.name}
              onChange={e =>
                setFormData({ ...formData, name: e.target.value })
              }
            />

            <input
              required
              className={inputStyle}
              placeholder="Professional Email"
              value={formData.email}
              onChange={e =>
                setFormData({ ...formData, email: e.target.value })
              }
            />

            <select
              className={inputStyle}
              value={formData.department}
              onChange={e =>
                setFormData({ ...formData, department: e.target.value })
              }
            >
              {[
                'General Physician',
                'Gynecologist',
                'Dermatologist',
                'Pediatrician',
                'Neurologist',
                'Gastroenterologist'
              ].map(s => (
                <option key={s}>{s}</option>
              ))}
            </select>

            <input
              className={inputStyle}
              placeholder="Qualification"
              value={formData.qualification}
              onChange={e =>
                setFormData({ ...formData, qualification: e.target.value })
              }
            />

            <input
              className={inputStyle}
              placeholder="Experience (e.g. 4 Years)"
              value={formData.experience}
              onChange={e =>
                setFormData({ ...formData, experience: e.target.value })
              }
            />

            <input
              type="number"
              className={inputStyle}
              placeholder="Consultation Fees ($)"
              value={formData.fees}
              onChange={e =>
                setFormData({ ...formData, fees: Number(e.target.value) })
              }
            />
          </div>

          {/* ADDRESS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-12">
            <input
              className={inputStyle}
              placeholder="Address Line 1"
              value={formData.address1}
              onChange={e =>
                setFormData({ ...formData, address1: e.target.value })
              }
            />
            <input
              className={inputStyle}
              placeholder="Address Line 2"
              value={formData.address2}
              onChange={e =>
                setFormData({ ...formData, address2: e.target.value })
              }
            />
          </div>

          {/* ABOUT */}
          <textarea
            rows={4}
            className={inputStyle}
            placeholder="About Doctor"
            value={formData.description}
            onChange={e =>
              setFormData({ ...formData, description: e.target.value })
            }
          />

          {/* TIME SLOTS */}
          <div className="bg-slate-50 p-4 sm:p-6 lg:p-10 rounded-2xl sm:rounded-3xl lg:rounded-[3rem] border border-slate-100">
            <h4 className="text-xs font-black uppercase text-slate-400 mb-4 sm:mb-6 tracking-widest">
              Available Time Slots
            </h4>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4 sm:mb-6 lg:mb-8">
              <input
                className="flex-1 p-3 sm:p-4 rounded-xl border border-slate-200 text-sm sm:text-base"
                placeholder="e.g. 09:00 AM"
                value={newSlotTime}
                onChange={e => setNewSlotTime(e.target.value)}
              />
              <button
                type="button"
                onClick={addSlot}
                className="bg-slate-900 text-white px-4 sm:px-6 lg:px-8 py-3 sm:py-4 rounded-xl font-bold text-sm sm:text-base"
              >
                Add
              </button>
            </div>

            <div className="flex flex-wrap gap-2 sm:gap-3 lg:gap-4">
              {formData.availableSlots.map(s => (
                <div
                  key={s}
                  className="bg-white border border-slate-200 px-3 sm:px-4 lg:px-6 py-1.5 sm:py-2 rounded-full flex items-center gap-2 sm:gap-3 shadow-sm"
                >
                  <span className="font-bold text-slate-700 text-xs sm:text-sm">{s}</span>
                  <button
                    type="button"
                    onClick={() => removeSlot(s)}
                    className="text-red-300 hover:text-red-500"
                  >
                    <X className="h-3 w-3 sm:h-4 sm:w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-4 sm:py-5 lg:py-6 rounded-full font-bold text-base sm:text-lg hover:bg-blue-700 transition-all shadow-2xl active:scale-[0.98]"
          >
            {editingDoctorId ? 'Commit Modifications' : 'Confirm Registration'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-8 lg:p-16">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8 sm:mb-12 lg:mb-16">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900">
          Medical Specialists
        </h1>
        <button
          onClick={() => {
            setEditingDoctorId(null);
            setFormData(initialFormState);
            setIsFormOpen(true);
          }}
          className="bg-slate-900 text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 rounded-xl sm:rounded-2xl font-bold hover:bg-blue-600 transition-all shadow-xl text-sm sm:text-base"
        >
          <Plus className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 inline mr-2" /> Register Specialist
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 xl:gap-12">
        {doctors.map(doc => (
          <div
            key={doc.id}
            className="bg-white rounded-2xl sm:rounded-3xl lg:rounded-[2.5rem] overflow-hidden shadow-xl border border-slate-100 group hover:shadow-2xl transition-all"
          >
            <div className="relative h-48 sm:h-56 lg:h-64 overflow-hidden">
              <img
                src={doc.image}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                alt={doc.name}
              />
              <div className="absolute top-2 sm:top-3 lg:top-4 right-2 sm:right-3 lg:right-4 flex space-x-1 sm:space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => startEdit(doc)}
                  className="p-2 sm:p-3 lg:p-4 bg-white/95 rounded-xl sm:rounded-2xl text-blue-600 shadow-xl"
                >
                  <Edit className="h-3 w-3 sm:h-4 sm:w-4 lg:h-5 lg:w-5" />
                </button>
                <button
                  onClick={() => handleDelete(doc.id)}
                  className="p-2 sm:p-3 lg:p-4 bg-white/95 rounded-xl sm:rounded-2xl text-red-600 shadow-xl"
                >
                  <Trash2 className="h-3 w-3 sm:h-4 sm:w-4 lg:h-5 lg:w-5" />
                </button>
              </div>
            </div>
            <div className="p-4 sm:p-6 lg:p-8 xl:p-10">
              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-900 group-hover:text-blue-600">
                {doc.name}
              </h3>
              <p className="text-slate-400 font-bold text-[10px] sm:text-xs uppercase tracking-widest mt-1 sm:mt-2">
                {doc.department}
              </p>
              <p className="text-blue-600 font-bold mt-1 sm:mt-2 text-sm sm:text-base">
                {doc.experience}
              </p>
              <div className="mt-2 sm:mt-3 lg:mt-4 text-slate-900 font-black text-lg sm:text-xl lg:text-2xl">
                ₹{doc.fees}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ManageAppointments = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  useEffect(() => { setAppointments(api.getAppointments()); }, []);

  const handleStatusUpdate = (id: string, status: AppointmentStatus) => {
    api.updateAppointmentStatus(id, status);
    setAppointments(api.getAppointments());
  };

  return (
    <div className="p-4 sm:p-8 lg:p-16">
      <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-slate-900 mb-6 sm:mb-10 lg:mb-16">Appointment Registry</h1>
      <div className="bg-white rounded-2xl sm:rounded-3xl lg:rounded-[3.5rem] overflow-hidden border border-slate-100 shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[800px] lg:min-w-full">
            <thead className="bg-slate-50 text-slate-400 text-[8px] sm:text-[10px] font-black uppercase tracking-widest border-b">
              <tr>
                <th className="px-3 sm:px-6 lg:px-10 py-4 sm:py-6 lg:py-8">Patient Identity</th>
                <th className="px-3 sm:px-6 lg:px-10 py-4 sm:py-6 lg:py-8">Medical Specialist</th>
                <th className="px-3 sm:px-6 lg:px-10 py-4 sm:py-6 lg:py-8">Schedule</th>
                <th className="px-3 sm:px-6 lg:px-10 py-4 sm:py-6 lg:py-8 text-center">Protocol Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {appointments.length > 0 ? (
                appointments.sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map(appt => (
                  <tr key={appt.id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="px-3 sm:px-6 lg:px-10 py-4 sm:py-6 lg:py-8">
                      <div className="flex items-center gap-2 sm:gap-3 lg:gap-4">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-blue-50 rounded-full overflow-hidden border border-blue-100 flex items-center justify-center">
                          {appt.patientImage ? <img src={appt.patientImage} className="w-full h-full object-cover" alt="p" /> : <UserIcon className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-blue-600" />}
                        </div>
                        <div>
                          <span className="font-black text-slate-900 text-xs sm:text-sm lg:text-base">{appt.patientName}</span>
                          <p className="text-[8px] sm:text-[10px] font-black uppercase text-slate-400">{appt.status}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 sm:px-6 lg:px-10 py-4 sm:py-6 lg:py-8">
                      <div className="font-bold text-slate-600 text-xs sm:text-sm">{appt.doctorName}</div>
                      <div className="text-[8px] sm:text-[10px] font-black uppercase text-blue-500">{appt.department}</div>
                    </td>
                    <td className="px-3 sm:px-6 lg:px-10 py-4 sm:py-6 lg:py-8 text-slate-800 font-black text-xs sm:text-sm">{appt.date} <br/> <span className="text-slate-400 font-medium text-[10px] sm:text-xs">{appt.time}</span></td>
                    <td className="px-3 sm:px-6 lg:px-10 py-4 sm:py-6 lg:py-8">
                      <div className="flex flex-wrap justify-center gap-1 sm:gap-2 lg:gap-3">
                        {appt.status === AppointmentStatus.PENDING && (
                          <>
                            <button onClick={() => handleStatusUpdate(appt.id, AppointmentStatus.APPROVED)} className="px-2 sm:px-4 lg:px-6 py-1 sm:py-1.5 lg:py-2.5 bg-green-50 text-green-600 rounded-full text-[8px] sm:text-[10px] font-black uppercase hover:bg-green-600 hover:text-white transition-all shadow-sm">Approve</button>
                            <button onClick={() => handleStatusUpdate(appt.id, AppointmentStatus.CANCELLED)} className="px-2 sm:px-4 lg:px-6 py-1 sm:py-1.5 lg:py-2.5 bg-red-50 text-red-600 rounded-full text-[8px] sm:text-[10px] font-black uppercase hover:bg-red-600 hover:text-white transition-all shadow-sm">Reject</button>
                          </>
                        )}
                        {appt.status === AppointmentStatus.APPROVED && (
                           <button onClick={() => handleStatusUpdate(appt.id, AppointmentStatus.COMPLETED)} className="px-2 sm:px-4 lg:px-6 py-1 sm:py-1.5 lg:py-2.5 bg-blue-50 text-blue-600 rounded-full text-[8px] sm:text-[10px] font-black uppercase hover:bg-blue-600 hover:text-white transition-all shadow-sm">Complete</button>
                        )}
                        {(appt.status === AppointmentStatus.CANCELLED || appt.status === AppointmentStatus.COMPLETED) && (
                           <span className="text-slate-300 font-bold italic text-[8px] sm:text-xs">Registry Closed</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan={4} className="p-8 sm:p-12 lg:p-20 text-center text-slate-300 font-bold text-sm sm:text-base">No appointments found in the registry.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// --- Authentication Logic ---

const AuthPage = ({ type, onLogin }: { type: 'login' | 'register', onLogin: (u: User) => void }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (type === 'login') {
      const user = api.login(email);
      if (user) { onLogin(user); navigate(user.role === UserRole.ADMIN ? '/admin' : '/dashboard'); }
      else alert('Credential mismatch. Tip: admin@hospital.com / patient@example.com');
    } else {
      const newUser = api.register({ name, email, role: UserRole.PATIENT });
      onLogin(newUser); navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-8 sm:py-16 lg:py-20 bg-slate-50">
      <div className="bg-white p-6 sm:p-10 lg:p-16 xl:p-20 rounded-3xl sm:rounded-4xl lg:rounded-[4rem] shadow-2xl border border-white max-w-lg sm:max-w-xl w-full text-center">
          <Activity className="h-10 w-10 sm:h-12 sm:w-12 lg:h-16 lg:w-16 text-blue-600 mx-auto mb-6 sm:mb-8 lg:mb-10" />
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-slate-900 mb-6 sm:mb-8 lg:mb-12">{type === 'login' ? 'Identity Authentication' : 'Establish Patient Profile'}</h1>
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 lg:space-y-10 text-left">
            {type === 'register' && (
              <div>
                <label className="block text-[8px] sm:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 sm:mb-2 lg:mb-3">Legal Name</label>
                <input required className="w-full p-3 sm:p-4 lg:p-6 rounded-xl sm:rounded-2xl border border-slate-100 bg-slate-50 font-bold text-sm sm:text-base" placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} />
              </div>
            )}
            <div>
              <label className="block text-[8px] sm:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 sm:mb-2 lg:mb-3">Electronic Mail</label>
              <input required type="email" className="w-full p-3 sm:p-4 lg:p-6 rounded-xl sm:rounded-2xl border border-slate-100 bg-slate-50 font-bold text-sm sm:text-base" placeholder="email@address.com" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div>
              <label className="block text-[8px] sm:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 sm:mb-2 lg:mb-3">Security Phrase</label>
              <input required type="password" className="w-full p-3 sm:p-4 lg:p-6 rounded-xl sm:rounded-2xl border border-slate-100 bg-slate-50 font-bold text-sm sm:text-base" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} />
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white py-4 sm:py-5 lg:py-8 rounded-2xl sm:rounded-3xl lg:rounded-[2.5rem] font-bold text-base sm:text-lg lg:text-xl hover:bg-blue-700 transition-all shadow-2xl shadow-blue-500/30 transform active:scale-95 uppercase tracking-widest">
              {type === 'login' ? 'Authenticate Access' : 'Establish Identity'}
            </button>
          </form>
          <div className="mt-8 sm:mt-10 lg:mt-16 pt-6 sm:pt-8 lg:pt-12 border-t border-slate-50 text-slate-500 font-bold text-sm sm:text-base">
            {type === 'login' ? <p>New patient? <Link to="/register" className="text-blue-600 hover:underline">Establish Profile</Link></p> : <p>Existing profile? <Link to="/login" className="text-blue-600 hover:underline">Authenticate Now</Link></p>}
          </div>
      </div>
    </div>
  );
};

// --- App Root Component ---

const App = () => {
  const [user, setUser] = useState<User | null>(null);
  const [adminTab, setAdminTab] = useState('dashboard');

  const handleLogout = () => { setUser(null); localStorage.removeItem('logged_user'); };
  const handleLogin = (u: User) => { setUser(u); localStorage.setItem('logged_user', JSON.stringify(u)); };
  const handleUserUpdate = (u: User) => { setUser(u); localStorage.setItem('logged_user', JSON.stringify(u)); };

  useEffect(() => {
    // Pull latest data from MongoDB-backed server into localStorage cache.
    api.init();

    const saved = localStorage.getItem('logged_user');
    if (saved) {
      try { setUser(JSON.parse(saved)); } catch (e) { localStorage.removeItem('logged_user'); }
    }
  }, []);

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-slate-50 selection:bg-blue-100">
        <Routes>
          <Route path="/admin/*" element={
            user?.role === UserRole.ADMIN ? (
              <div className="flex flex-col lg:flex-row min-h-screen">
                <AdminSidebar activeTab={adminTab} setActiveTab={setAdminTab} />
                <div className="flex-1 bg-slate-50 min-h-screen overflow-y-auto pt-16 lg:pt-0">
                  {adminTab === 'dashboard' && (
                     <div className="p-4 sm:p-8 lg:p-16 space-y-6 sm:space-y-10 lg:space-y-16">
                        <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-slate-900">Hospital Administration</h1>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 xl:gap-10">
                           <div className="bg-white p-6 sm:p-8 lg:p-10 xl:p-12 rounded-2xl sm:rounded-3xl lg:rounded-[3.5rem] shadow-xl border border-slate-100 text-center">
                              <p className="text-3xl sm:text-4xl lg:text-5xl font-black text-blue-600 mb-2">{api.getUsers().filter(u => u.role === UserRole.PATIENT).length}</p>
                              <p className="text-[8px] sm:text-[10px] font-black uppercase text-slate-400 tracking-widest">Active Patients</p>
                           </div>
                           <div className="bg-white p-6 sm:p-8 lg:p-10 xl:p-12 rounded-2xl sm:rounded-3xl lg:rounded-[3.5rem] shadow-xl border border-slate-100 text-center">
                              <p className="text-3xl sm:text-4xl lg:text-5xl font-black text-indigo-600 mb-2">{api.getDoctors().length}</p>
                              <p className="text-[8px] sm:text-[10px] font-black uppercase text-slate-400 tracking-widest">Medical Staff</p>
                           </div>
                           <div className="bg-white p-6 sm:p-8 lg:p-10 xl:p-12 rounded-2xl sm:rounded-3xl lg:rounded-[3.5rem] shadow-xl border border-slate-100 text-center sm:col-span-2 lg:col-span-1">
                              <p className="text-3xl sm:text-4xl lg:text-5xl font-black text-emerald-600 mb-2">{api.getAppointments().length}</p>
                              <p className="text-[8px] sm:text-[10px] font-black uppercase text-slate-400 tracking-widest">Cumulative Registry</p>
                           </div>
                        </div>
                     </div>
                  )}
                  {adminTab === 'doctors' && <ManageDoctors />}
                  {adminTab === 'appointments' && <ManageAppointments />}
                  {adminTab === 'patients' && (
                     <div className="p-4 sm:p-8 lg:p-16">
                        <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-slate-900 mb-6 sm:mb-10 lg:mb-16">Patient Directory</h1>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 xl:gap-10">
                           {api.getUsers().filter(u => u.role === UserRole.PATIENT).map(p => (
                             <div key={p.id} className="bg-white p-4 sm:p-6 lg:p-8 xl:p-10 rounded-2xl sm:rounded-3xl lg:rounded-[3rem] border border-slate-100 text-center group shadow-xl hover:-translate-y-2 transition-all">
                               <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-blue-50 rounded-xl sm:rounded-2xl lg:rounded-[2rem] mx-auto mb-3 sm:mb-4 lg:mb-6 flex items-center justify-center text-blue-600 overflow-hidden">
                                  {p.image ? <img src={p.image} className="w-full h-full object-cover" alt="p" /> : <UserIcon className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 xl:h-10 xl:w-10" />}
                               </div>
                               <h3 className="font-black text-base sm:text-lg lg:text-xl text-slate-900">{p.name}</h3>
                               <p className="text-blue-600 font-bold text-[10px] sm:text-xs mt-1 break-all">{p.email}</p>
                             </div>
                           ))}
                        </div>
                     </div>
                  )}
                </div>
              </div>
            ) : <Navigate to="/login" />
          } />
          
          <Route path="/*" element={
            <>
              <Navbar user={user} onLogout={handleLogout} />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<HomeContent />} />
                  <Route path="/doctors" element={<DoctorsList />} />
                  <Route path="/appointment/:id" element={<AppointmentBooking user={user} />} />
                  <Route path="/dashboard" element={user ? <PatientDashboard user={user} onUserUpdate={handleUserUpdate} /> : <Navigate to="/login" />} />
                  <Route path="/login" element={<AuthPage type="login" onLogin={handleLogin} />} />
                  <Route path="/register" element={<AuthPage type="register" onLogin={handleLogin} />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                </Routes>
              </main>
              <Footer />
              <FloatingActions />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
};

export default App;