import { motion } from 'framer-motion';
import { ExploreButton } from '../components/Buttons';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.45, ease: 'easeOut' }
  })
};

const achievements = [
  {
    title: 'Top 20% Students at University',
    description: 'Recognized for outstanding academic performance and active participation in extracurricular activities at Lovely Professional University.',
    icon: '🏆',
    color: 'from-[#fff8e1] to-[#fffdf5]',
    accent: '#b07800',
    tag: 'Academic',
  },
  {
    title: '3rd Rank — HACKERBEAST Hackathon',
    description: 'Secured 3rd position in HACKERBEAST, a competitive hackathon organized by IIIT Delhi. Demonstrated strong problem-solving skills and team collaboration under pressure.',
    icon: '🥉',
    color: 'from-[#ede9ff] to-[#f7f4ff]',
    accent: '#3800c2',
    tag: 'Hackathon',
  },
];

const leetcodeStats = {
  problemsSolved: 360,
  profileUrl: 'https://leetcode.com/u/Ashriwam/',
  badges: [
    {
      name: '100 Days Badge',
      description: 'Solved at least one problem every day for 100 consecutive days.',
      icon: '🔥',
      color: 'from-[#fff3e0] to-[#fffaf5]',
      accent: '#e65100',
    },
    {
      name: '50 Days Badge',
      description: 'Maintained a 50-day solving streak on LeetCode.',
      icon: '⚡',
      color: 'from-[#fff8e1] to-[#fffdf5]',
      accent: '#b07800',
    },
  ],
};

const Achievements = () => {
  return (
    <motion.div initial="hidden" animate="visible" className="flex flex-col gap-6 pb-4">
      {/* Header */}
      <motion.div variants={fadeUp} custom={0}>
        <span className="text-[11px] font-bold tracking-[0.25em] text-[#3800c2] uppercase">Milestones</span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mt-1">Achievements</h1>
        <p className="text-[13px] text-gray-500 mt-1 font-inter">Recognition, rankings, and coding milestones.</p>
      </motion.div>

      {/* Main Achievements */}
      <div className="flex flex-col gap-4">
        {achievements.map((item, i) => (
          <motion.div
            key={item.title}
            variants={fadeUp}
            custom={i + 1}
            className={`rounded-2xl bg-gradient-to-br ${item.color} border border-white/60 p-5`}
          >
            <div className="flex items-start gap-3">
              <span className="text-3xl shrink-0">{item.icon}</span>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-extrabold text-[14px] text-gray-900 leading-tight">{item.title}</h3>
                  <span className="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full text-white"
                    style={{ backgroundColor: item.accent }}>
                    {item.tag}
                  </span>
                </div>
                <p className="text-[12.5px] text-gray-600 mt-1.5 leading-relaxed font-inter">{item.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* LeetCode Section */}
      <motion.div variants={fadeUp} custom={achievements.length + 1}>
        <h2 className="text-[11px] font-bold tracking-[0.2em] text-gray-400 uppercase mb-3">LeetCode Progress</h2>

        {/* Stats card */}
        <a
          href={leetcodeStats.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-2xl bg-gradient-to-br from-[#fff3e0] to-[#fffaf5] border border-white/60 p-5 hover:shadow-lg transition-shadow group"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-[#FFA116] flex items-center justify-center shadow-[0_4px_14px_rgba(255,161,22,0.4)]">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="white">
                  <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
                </svg>
              </div>
              <div>
                <p className="text-[11px] font-bold text-[#e65100] tracking-widest">LEETCODE · @Ashriwam</p>
                <p className="text-3xl font-extrabold text-gray-900">{leetcodeStats.problemsSolved}<span className="text-base font-bold text-gray-400 ml-1">solved</span></p>
                <p className="text-[11px] text-gray-500 font-semibold">Problems Solved · Click to view profile</p>
              </div>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e65100" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </div>
        </a>

        {/* Badges */}
        <div className="grid grid-cols-2 gap-3 mt-3">
          {leetcodeStats.badges.map((badge, i) => (
            <motion.a
              key={badge.name}
              href={leetcodeStats.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeUp}
              custom={achievements.length + 2 + i}
              className={`rounded-xl bg-gradient-to-br ${badge.color} border border-white/60 p-4 flex flex-col items-center text-center hover:shadow-md transition-shadow`}
            >
              <span className="text-3xl mb-1.5">{badge.icon}</span>
              <p className="font-extrabold text-[13px] text-gray-900">{badge.name}</p>
              <p className="text-[11px] text-gray-500 mt-1 font-inter leading-snug">{badge.description}</p>
            </motion.a>
          ))}
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div variants={fadeUp} custom={achievements.length + 4} className="flex items-center justify-between pt-2 border-t border-gray-100">
        <p className="text-[12px] text-gray-400 font-semibold">Back to start →</p>
        <ExploreButton to="/" text="about me" />
      </motion.div>
    </motion.div>
  );
};

export default Achievements;
