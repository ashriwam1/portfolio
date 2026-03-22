import { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, Smile, Binoculars, GraduationCap, Award, Trophy, Github, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import emailjs from '@emailjs/browser';
import pfp from '../assets/pfp.png';
import { downloadCV } from '../utils/downloadCV';

const RATE_LIMIT_MS = 60 * 60 * 1000;
const ROLES = ['Data Scientist', 'ML Engineer', 'Full Stack Developer', 'Investment Analyst', 'Problem Solver'];

const NEXT_PAGE = {
  '/': '/projects', '/projects': '/education',
  '/education': '/certificates', '/certificates': '/achievements', '/achievements': '/',
};

const navItems = [
  { path: '/', label: 'ABOUT ME', icon: Smile },
  { path: '/projects', label: 'PROJECTS', icon: Binoculars },
  { path: '/education', label: 'EDUCATION', icon: GraduationCap },
  { path: '/certificates', label: 'CERTIFICATES', icon: Award },
  { path: '/achievements', label: 'ACHIEVEMENTS', icon: Trophy },
];

const LeetCodeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="white">
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
  </svg>
);

const MobileHeader = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [roleIndex, setRoleIndex] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sendError, setSendError] = useState(false);
  const [rateLimited, setRateLimited] = useState(() => {
    const last = localStorage.getItem('contact_last_sent');
    return last && Date.now() - Number(last) < RATE_LIMIT_MS;
  });
  const [cooldownLeft, setCooldownLeft] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setRoleIndex(i => (i + 1) % ROLES.length), 2400);
    return () => clearInterval(t);
  }, []);

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const handleContactOpen = () => { setIsMenuOpen(false); setIsContactOpen(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (honeypot) return;
    const last = localStorage.getItem('contact_last_sent');
    if (last && Date.now() - Number(last) < RATE_LIMIT_MS) {
      setCooldownLeft(Math.ceil((RATE_LIMIT_MS - (Date.now() - Number(last))) / 60000));
      setRateLimited(true); return;
    }
    setSending(true); setSent(false); setSendError(false);
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        { from_name: formData.name, from_email: formData.email, subject: formData.subject, message: formData.message, to_email: 'shivamkumarm2320@gmail.com' },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      localStorage.setItem('contact_last_sent', String(Date.now()));
      setSent(true); setRateLimited(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSent(false), 4000);
    } catch {
      setSendError(true); setTimeout(() => setSendError(false), 4000);
    } finally { setSending(false); }
  };

  const nextPath = NEXT_PAGE[location.pathname] ?? '/';

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 md:hidden flex items-center justify-between px-4 py-3 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <button onClick={() => setIsMenuOpen(true)} className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-gray-50 transition-colors">
          <Menu size={20} strokeWidth={2.5} className="text-[#3800c2]" />
        </button>
        <div className="text-center">
          <span className="font-bold text-[13px] tracking-widest text-gray-900 block">SHIVAM KUMAR</span>
          <div className="h-[14px] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span key={roleIndex} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }}
                transition={{ duration: 0.28 }}
                className="text-[9px] text-[#3800c2] font-bold tracking-wider block">
                {ROLES[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
        <button onClick={() => navigate(nextPath)} className="w-9 h-9 flex items-center justify-center rounded-xl border border-[#d8b4ff] hover:bg-[#f0e8ff] hover:border-[#3800c2] transition-all text-[#3800c2]">
          <ChevronRight size={18} strokeWidth={2} />
        </button>
      </header>

      {/* Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-white flex flex-col md:hidden">
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <img src={pfp} alt="Shivam Kumar" className="w-10 h-10 rounded-full object-cover border-2 border-[#c8a2fc]" />
                <div>
                  <span className="font-bold text-[#3800c2] tracking-wider text-sm block">SHIVAM KUMAR</span>
                  <span className="text-[10px] text-gray-500 font-medium">{ROLES[roleIndex]}</span>
                </div>
              </div>
              <button onClick={() => setIsMenuOpen(false)} className="p-2 rounded-full hover:bg-gray-100"><X size={22} strokeWidth={2.5} /></button>
            </div>
            <nav className="flex-1 px-6 pt-6 flex flex-col gap-1">
              {navItems.map((item) => (
                <NavLink key={item.path} to={item.path} onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) => `flex items-center gap-4 px-4 py-3 rounded-xl text-[14px] font-bold tracking-widest transition-colors ${isActive ? 'bg-[#f0e8ff] text-[#3800c2]' : 'text-gray-700 hover:bg-gray-50'}`}>
                  {({ isActive }) => (<><item.icon size={20} strokeWidth={isActive ? 3 : 2} />{item.label}</>)}
                </NavLink>
              ))}
              {/* CV Download — blob approach, always works */}
              <button onClick={() => { setIsMenuOpen(false); downloadCV(); }}
                className="flex items-center gap-4 px-4 py-3 rounded-xl text-[14px] font-bold tracking-widest text-gray-700 hover:bg-[#f0e8ff] hover:text-[#3800c2] transition-colors w-full text-left">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>
                DOWNLOAD CV
              </button>
            </nav>
            <div className="px-6 pb-8 flex flex-col gap-3">
              <div className="grid grid-cols-4 gap-2">
                <a href="https://www.linkedin.com/in/ashriwam/" target="_blank" rel="noopener noreferrer" className="h-11 flex items-center justify-center bg-[#caabff] text-white rounded-xl hover:bg-[#b078fa] transition-colors shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
                <a href="https://github.com/ashriwam1" target="_blank" rel="noopener noreferrer" className="h-11 flex items-center justify-center bg-[#caabff] text-white rounded-xl hover:bg-[#b078fa] transition-colors shadow-sm">
                  <Github size={20} fill="currentColor" strokeWidth={0} />
                </a>
                <a href="https://leetcode.com/u/Ashriwam/" target="_blank" rel="noopener noreferrer" className="h-11 flex items-center justify-center bg-[#caabff] text-white rounded-xl hover:bg-[#b078fa] transition-colors shadow-sm">
                  <LeetCodeIcon />
                </a>
                <a href="mailto:shivamkumarm2320@gmail.com" className="h-11 flex items-center justify-center bg-[#caabff] text-white rounded-xl hover:bg-[#b078fa] transition-colors shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </a>
              </div>
              <button onClick={handleContactOpen} className="w-full py-3 bg-[#c8a2fc] hover:bg-[#b078fa] text-white rounded-xl font-bold tracking-widest text-[13px] transition-colors shadow-sm">
                CONTACT
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contact Modal */}
      <AnimatePresence>
        {isContactOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 flex items-end justify-center md:hidden"
            onClick={(e) => e.target === e.currentTarget && setIsContactOpen(false)}>
            <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-full bg-white rounded-t-3xl shadow-2xl overflow-hidden">
              <div className="w-full bg-[#c8a2fc] py-3 flex items-center justify-between px-6">
                <span className="text-white font-semibold text-xs tracking-widest">CONTACT</span>
                <button onClick={() => setIsContactOpen(false)} className="text-white hover:text-gray-200"><X size={16} strokeWidth={3} /></button>
              </div>
              <form onSubmit={handleSubmit} className="px-6 py-4 space-y-3 max-h-[75vh] overflow-y-auto pb-8">
                <div><label className="block text-[11px] font-bold text-gray-800 mb-1">Name</label><input name="name" value={formData.name} onChange={handleChange} required type="text" className="w-full px-3 py-2 bg-[#f0f0f0] border border-gray-300 rounded-md text-sm focus:outline-none focus:border-[#c8a2fc]" /></div>
                <div><label className="block text-[11px] font-bold text-gray-800 mb-1">Email</label><input name="email" value={formData.email} onChange={handleChange} required type="email" className="w-full px-3 py-2 bg-[#f0f0f0] border border-gray-300 rounded-md text-sm focus:outline-none focus:border-[#c8a2fc]" /></div>
                <div><label className="block text-[11px] font-bold text-gray-800 mb-1">Subject</label><input name="subject" value={formData.subject} onChange={handleChange} required type="text" className="w-full px-3 py-2 bg-[#f0f0f0] border border-gray-300 rounded-md text-sm focus:outline-none focus:border-[#c8a2fc]" /></div>
                <div><label className="block text-[11px] font-bold text-gray-800 mb-1">Message</label><textarea name="message" value={formData.message} onChange={handleChange} required rows="3" className="w-full px-3 py-2 bg-[#f0f0f0] border border-gray-300 rounded-md text-sm focus:outline-none focus:border-[#c8a2fc] resize-none" /></div>
                <input type="text" name="_hp" value={honeypot} onChange={e => setHoneypot(e.target.value)} style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
                {sent && <div className="flex items-center gap-2 text-green-600 text-xs font-semibold"><CheckCircle size={14} /> Sent!</div>}
                {sendError && <div className="flex items-center gap-2 text-red-500 text-xs font-semibold"><AlertCircle size={14} /> Failed. Try again.</div>}
                {rateLimited && <div className="flex items-center gap-2 text-amber-600 text-xs font-semibold"><AlertCircle size={14} /> Wait {cooldownLeft}m.</div>}
                <button type="submit" disabled={sending || rateLimited}
                  className="w-full py-2.5 bg-[#c8a2fc] hover:bg-[#b078fa] disabled:opacity-60 text-white rounded-md font-semibold text-xs tracking-widest flex items-center justify-center gap-2">
                  {sending ? <><Loader size={14} className="animate-spin" /> SENDING...</> : 'SEND'}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MobileHeader;
