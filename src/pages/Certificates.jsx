import { motion } from 'framer-motion';
import { ExploreButton } from '../components/Buttons';
import { ExternalLink } from 'lucide-react';

const certificates = [
  {
    title: 'Complete JavaScript Programming',
    subtitle: 'From Novice to Expert',
    issuer: 'Udemy',
    instructor: 'Knowledge Nest',
    date: 'Sept 20, 2025',
    duration: '3.5 hrs',
    credentialId: 'UC-1420fede-900b-4db5-baea-cd9d2c40daed',
    verifyUrl: 'https://ude.my/UC-1420fede-900b-4db5-baea-cd9d2c40daed',
    from: 'from-amber-50 to-yellow-50',
    border: 'border-amber-200',
    badge: 'bg-amber-100 text-amber-700',
    dot: 'bg-amber-400',
  },
  {
    title: 'Machine Learning with C++',
    subtitle: 'From Fundamentals to Deployment',
    issuer: 'Udemy',
    instructor: 'Stefan Toshkov Zhelyazkov',
    date: 'Sept 30, 2025',
    duration: '4 hrs',
    credentialId: 'UC-2dd70134-c814-4053-a342-34c20971f815',
    verifyUrl: 'https://ude.my/UC-2dd70134-c814-4053-a342-34c20971f815',
    from: 'from-violet-50 to-purple-50',
    border: 'border-violet-200',
    badge: 'bg-violet-100 text-violet-700',
    dot: 'bg-violet-400',
  },
  {
    title: 'Complete DSA with C++',
    subtitle: 'Data Structures & Algorithms',
    issuer: 'CipherSchool',
    instructor: 'CipherSchool Team',
    date: 'Aug 2025',
    duration: 'Intensive',
    credentialId: null,
    verifyUrl: 'https://drive.google.com/file/d/163LjZiLbOFzTWbWnV8lvh57q6VUQRBAj/view?usp=sharing',
    from: 'from-blue-50 to-indigo-50',
    border: 'border-blue-200',
    badge: 'bg-blue-100 text-blue-700',
    dot: 'bg-blue-400',
  },
  {
    title: 'Programming in JavaScript',
    subtitle: 'Core JS Concepts',
    issuer: 'NeoColab',
    instructor: 'NeoColab Instructors',
    date: '2025',
    duration: null,
    credentialId: null,
    verifyUrl: null,
    from: 'from-emerald-50 to-teal-50',
    border: 'border-emerald-200',
    badge: 'bg-emerald-100 text-emerald-700',
    dot: 'bg-emerald-400',
  },
  {
    title: '100 Days of Code – Streak Badge',
    subtitle: 'Consistent Competitive Programming',
    issuer: 'LeetCode',
    instructor: 'LeetCode Platform',
    date: '2025',
    duration: '100+ days',
    credentialId: null,
    verifyUrl: 'https://leetcode.com/u/Ashriwam/',
    from: 'from-orange-50 to-amber-50',
    border: 'border-orange-200',
    badge: 'bg-orange-100 text-orange-700',
    dot: 'bg-orange-400',
  },
  {
    title: '50 Days of Code – Streak Badge',
    subtitle: 'Consistent Daily Problem Solving',
    issuer: 'LeetCode',
    instructor: 'LeetCode Platform',
    date: '2025',
    duration: '50+ days',
    credentialId: null,
    verifyUrl: 'https://leetcode.com/u/Ashriwam/',
    from: 'from-rose-50 to-pink-50',
    border: 'border-rose-200',
    badge: 'bg-rose-100 text-rose-700',
    dot: 'bg-rose-400',
  },
];

const issuerLogo = {
  Udemy: '🎓',
  CipherSchool: '⚡',
  NeoColab: '🌐',
  LeetCode: '💻',
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.4, ease: 'easeOut' } }),
};

const Certificates = () => (
  <motion.div
    initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }}
    transition={{ duration: 0.4 }}
    className="flex flex-col h-full"
  >
    {/* Header */}
    <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible" className="mb-6">
      <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-1">Credentials</p>
      <h2 className="text-2xl md:text-3xl font-black text-gray-900">
        My <span className="text-[#3800c2]">Certificates</span>
      </h2>
      <p className="text-sm text-gray-500 mt-1 font-inter">Verified learning milestones &amp; platform badges</p>
    </motion.div>

    {/* Grid — 2 cols on desktop */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 flex-1">
      {certificates.map((cert, i) => (
        <motion.div key={cert.title} custom={i + 1} variants={fadeUp} initial="hidden" animate="visible"
          className={`bg-gradient-to-br ${cert.from} border ${cert.border} rounded-2xl p-4 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 flex flex-col justify-between`}>
          
          <div>
            {/* Top row */}
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="text-base">{issuerLogo[cert.issuer] || '📜'}</span>
                <div>
                  <span className="text-[10px] font-black tracking-widest uppercase text-gray-500">{cert.issuer}</span>
                  {cert.duration && <span className="text-[9px] text-gray-400 font-medium ml-1">· {cert.duration}</span>}
                </div>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-[9px] font-black ${cert.badge} whitespace-nowrap`}>✓ DONE</span>
            </div>

            {/* Title */}
            <h3 className="font-black text-gray-900 text-sm leading-tight">{cert.title}</h3>
            <p className="text-[11px] text-gray-500 font-semibold mt-0.5">{cert.subtitle}</p>
            <p className="text-[10px] text-gray-400 mt-1 font-inter">by {cert.instructor} · {cert.date}</p>
          </div>

          {/* Bottom row */}
          <div className="mt-3 flex items-center justify-between gap-2">
            {cert.credentialId
              ? <p className="text-[9px] text-gray-400 font-mono truncate flex-1">ID: {cert.credentialId}</p>
              : <div />
            }
            {cert.verifyUrl && (
              <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer"
                className={`flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-lg border ${cert.border} hover:bg-white/80 transition-colors whitespace-nowrap text-gray-600 hover:text-[#3800c2]`}>
                <ExternalLink size={10} />
                {cert.issuer === 'CipherSchool' ? 'View Cert' : cert.issuer === 'LeetCode' ? 'View Profile' : 'Verify'}
              </a>
            )}
          </div>
        </motion.div>
      ))}
    </div>

    {/* Navigate */}
    <motion.div custom={certificates.length + 1} variants={fadeUp} initial="hidden" animate="visible" className="mt-6 flex justify-end">
      <ExploreButton to="/achievements" text="achievements" />
    </motion.div>
  </motion.div>
);

export default Certificates;
