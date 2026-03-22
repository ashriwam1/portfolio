import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExploreButton } from '../components/Buttons';

/* ─── Skill data ─────────────────────────────────────────── */
const ALL_SKILLS = [
  // Core Languages
  { name: 'C++',        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',    cat: 'Core Languages' },
  { name: 'Python',     icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',          cat: 'Core Languages' },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',  cat: 'Core Languages' },
  { name: 'Java',       icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',              cat: 'Core Languages' },
  { name: 'C',          icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg',                   cat: 'Core Languages' },
  // Frontend
  { name: 'React',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',           cat: 'Frontend' },
  { name: 'HTML5',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',           cat: 'Frontend' },
  { name: 'CSS3',       icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',             cat: 'Frontend' },
  { name: 'Bootstrap',  icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg',   cat: 'Frontend' },
  { name: 'Tailwind',   icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg', cat: 'Frontend' },
  // Backend
  { name: 'Node.js',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',         cat: 'Backend' },
  { name: 'Spring Boot',icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg',         cat: 'Backend' },
  { name: 'Django',     icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg',            cat: 'Backend' },
  // Database
  { name: 'MySQL',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',           cat: 'Database' },
  { name: 'MongoDB',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',       cat: 'Database' },
  // Tools
  { name: 'Git',        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',               cat: 'Tools' },
  { name: 'Power BI',   icon: 'https://img.icons8.com/color/48/power-bi.png',                                          cat: 'Tools' },
  { name: 'Tableau',    icon: 'https://img.icons8.com/color/48/tableau-software.png',                                  cat: 'Tools' },
  { name: 'Excel',      icon: 'https://img.icons8.com/color/48/microsoft-excel-2019--v1.png',                          cat: 'Tools' },
  { name: 'Pandas',     icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg',         cat: 'Tools' },
  { name: 'NumPy',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg',           cat: 'Tools' },
  { name: 'Scikit-learn',icon:'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg',       cat: 'Tools' },
];

const TABS = ['All', 'Core Languages', 'Frontend', 'Backend', 'Database', 'Tools'];

/* ─── Education entries ──────────────────────────────────── */
const EDU = [
  {
    period: '2023 – 2027',
    institution: 'Lovely Professional University',
    degree: 'Bachelor of Technology – Computer Science & Engineering',
    detail: 'CGPA: 7.5',
    location: 'PHAGWARA, PUNJAB',
  },
  {
    period: '2020 – 2022',
    institution: 'Jeewan Public School',
    degree: 'Intermediate (PCM)',
    detail: null,
    location: 'MOTIHARI, BIHAR',
  },
  {
    period: '2019 – 2020',
    institution: 'Duv Public School',
    degree: 'Matriculation',
    detail: null,
    location: 'MOTIHARI, BIHAR',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.45, ease: 'easeOut' } }),
};

const Education = () => {
  const [activeTab, setActiveTab] = useState('All');
  const filtered = activeTab === 'All' ? ALL_SKILLS : ALL_SKILLS.filter(s => s.cat === activeTab);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col h-full"
    >
      {/* ── Top row: title + explore btn ── */}
      <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible"
        className="flex items-start justify-between mb-6">
        <div>
          <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-1">Background</p>
          <h2 className="text-2xl md:text-3xl font-black text-gray-900">
            My Education &amp; <span className="text-[#3800c2]">Expertise.</span>
          </h2>
        </div>
        <ExploreButton to="/certificates" text="certificates" />
      </motion.div>

      {/* ── Main two-column layout ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

        {/* LEFT — Timeline */}
        <motion.div custom={1} variants={fadeUp} initial="hidden" animate="visible" className="relative">
          {/* Vertical line */}
          <div className="absolute left-[72px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-[#3800c2]/50 via-[#c8a2fc]/40 to-transparent rounded-full" />

          <div className="flex flex-col gap-5">
            {EDU.map((edu, i) => (
              <div key={i} className="flex items-start gap-3">
                {/* Year + dot */}
                <div className="flex flex-col items-end w-[68px] shrink-0 pt-1">
                  <span className="text-[11px] font-bold text-[#3800c2] whitespace-nowrap">{edu.period}</span>
                </div>
                {/* Dot on line */}
                <div className="relative flex items-center justify-center shrink-0 mt-[5px]">
                  <div className="w-3.5 h-3.5 rounded-full border-2 border-[#3800c2] bg-white shadow-[0_0_0_3px_rgba(56,0,194,0.12)]" />
                </div>
                {/* Card */}
                <div className="flex-1 bg-white border border-gray-100 rounded-xl p-3 shadow-sm hover:shadow-md hover:border-[#d0b0ff] transition-all duration-300">
                  <h3 className="font-black text-gray-900 text-sm leading-tight">{edu.institution}</h3>
                  <p className="text-xs text-gray-600 mt-0.5 font-inter">{edu.degree}
                    {edu.detail && <span className="font-bold text-[#3800c2]"> · {edu.detail}</span>}
                  </p>
                  <p className="text-[10px] text-gray-400 font-semibold tracking-wide mt-1">({edu.location})</p>
                </div>
              </div>
            ))}
          </div>

          {/* Cipher Schools training */}
          <div className="mt-5 flex items-start gap-3">
            <div className="w-[68px] shrink-0 pt-1 text-right">
              <span className="text-[11px] font-bold text-amber-600 whitespace-nowrap">Jul–Aug '25</span>
            </div>
            <div className="relative flex items-center justify-center shrink-0 mt-[5px]">
              <div className="w-3.5 h-3.5 rounded-full border-2 border-amber-400 bg-white shadow-[0_0_0_3px_rgba(251,191,36,0.15)]" />
            </div>
            <div className="flex-1 bg-amber-50 border border-amber-100 rounded-xl p-3 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-[9px] font-black tracking-widest text-amber-600 uppercase">Training</span>
              </div>
              <h3 className="font-black text-gray-900 text-sm leading-tight">Cipher Schools</h3>
              <p className="text-xs text-gray-600 font-inter mt-0.5">Data Structures &amp; Algorithms using C++</p>
              <p className="text-[10px] text-gray-400 font-semibold tracking-wide mt-1">(EDTECH COMPANY)</p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT — About Me + images */}
        <motion.div custom={2} variants={fadeUp} initial="hidden" animate="visible" className="flex flex-col gap-4">
          <div>
            <h3 className="font-black text-gray-900 text-base mb-2 tracking-wide">ABOUT ME</h3>
            <p className="text-sm text-gray-600 leading-relaxed font-inter">
              Hi, I'm <span className="font-bold text-gray-900">Shivam</span>. I'm a Computer Science student and passionate developer with strong foundations in{' '}
              <span className="text-[#3800c2] font-semibold">Data Science</span>,{' '}
              <span className="text-[#3800c2] font-semibold">Machine Learning</span>, and{' '}
              <span className="text-[#3800c2] font-semibold">Full Stack Development</span>.
              Whether I'm predicting stock prices with ML models, building task management systems with Java &amp; DSA,
              or crafting user-friendly web apps — I love turning complex problems into elegant solutions.
            </p>
          </div>

          {/* Image grid */}
          <div className="grid grid-cols-2 gap-2 h-[200px]">
            <div className="flex flex-col gap-2">
              <div className="flex-1 rounded-xl overflow-hidden bg-gradient-to-br from-[#1e1b4b] to-[#3730a3] flex items-center justify-center shadow-md">
                <div className="text-center px-3">
                  <div className="text-3xl font-black text-white mb-1">360+</div>
                  <div className="text-[10px] text-purple-200 font-semibold tracking-wider">LEETCODE SOLVED</div>
                </div>
              </div>
              <div className="flex-1 rounded-xl overflow-hidden bg-gradient-to-br from-[#064e3b] to-[#065f46] flex items-center justify-center shadow-md">
                <div className="text-center px-3">
                  <div className="text-3xl font-black text-white mb-1">7.5</div>
                  <div className="text-[10px] text-emerald-200 font-semibold tracking-wider">CGPA · LPU</div>
                </div>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden bg-gradient-to-br from-[#4c1d95] to-[#5b21b6] flex flex-col items-center justify-center shadow-md gap-2 p-4">
              <div className="text-3xl font-black text-white">3rd</div>
              <div className="text-[10px] text-purple-200 font-semibold tracking-wider text-center">HACKATHON<br/>RANK</div>
              <div className="w-8 h-[2px] bg-purple-300/50 rounded" />
              <div className="text-[10px] text-purple-300 font-semibold text-center">HACKERBEAST<br/>IIIT Delhi</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── Skills Section ── */}
      <motion.div custom={3} variants={fadeUp} initial="hidden" animate="visible">
        <div className="text-center mb-4">
          <h3 className="text-xl font-black text-gray-900">My <span className="text-[#3800c2]">Skill Sets</span></h3>
          <p className="text-xs text-gray-500 mt-1 font-inter">A showcase of technologies I've mastered on my journey</p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-5">
          {TABS.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-bold tracking-wide transition-all duration-200 border ${
                activeTab === tab
                  ? 'bg-[#3800c2] text-white border-[#3800c2] shadow-[0_4px_12px_rgba(56,0,194,0.3)]'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-[#3800c2] hover:text-[#3800c2]'
              }`}>
              {tab}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <motion.div layout className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-7 gap-3">
          {filtered.map((skill, i) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.03, duration: 0.3 }}
              className="flex flex-col items-center gap-1.5 p-2.5 bg-white border border-gray-100 rounded-xl hover:border-[#c8a2fc] hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-default group"
            >
              <img
                src={skill.icon}
                alt={skill.name}
                className="w-8 h-8 object-contain group-hover:scale-110 transition-transform duration-200"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
              <span className="text-[9px] font-bold text-gray-600 text-center leading-tight group-hover:text-[#3800c2] transition-colors">{skill.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Navigate */}
      <motion.div custom={4} variants={fadeUp} initial="hidden" animate="visible" className="mt-6 flex justify-end">
        <ExploreButton to="/certificates" text="certificates" />
      </motion.div>
    </motion.div>
  );
};

export default Education;
