import { motion } from 'framer-motion';
import { ExploreButton } from '../components/Buttons';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: 'easeOut' }
  })
};

const skills = [
  { label: 'C++', color: 'bg-[#ede9ff] text-[#3800c2]' },
  { label: 'Python', color: 'bg-[#e8f4ff] text-[#0066cc]' },
  { label: 'JavaScript', color: 'bg-[#fff8e1] text-[#b07800]' },
  { label: 'Java', color: 'bg-[#ffe8e8] text-[#c20000]' },
  { label: 'React', color: 'bg-[#e0f7fa] text-[#007a8c]' },
  { label: 'Node.js', color: 'bg-[#e8f5e9] text-[#2e7d32]' },
  { label: 'SQL', color: 'bg-[#f3e5f5] text-[#7b1fa2]' },
  { label: 'Machine Learning', color: 'bg-[#fff3e0] text-[#e65100]' },
  { label: 'Pandas / NumPy', color: 'bg-[#e8f5e9] text-[#1b5e20]' },
  { label: 'scikit-learn', color: 'bg-[#fce4ec] text-[#880e4f]' },
  { label: 'MongoDB', color: 'bg-[#e8f5e9] text-[#2e6b34]' },
  { label: 'Power BI', color: 'bg-[#fff8e1] text-[#b06000]' },
];

const About = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-col gap-8 pb-4"
    >
      {/* Hero Greeting */}
      <motion.div variants={fadeUp} custom={0} className="flex flex-col gap-1">
        <span className="text-[11px] font-bold tracking-[0.25em] text-[#3800c2] uppercase">Hello, World! 👋</span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight">
          I'm <span className="text-[#3800c2]">Shivam Kumar</span>
        </h1>
        <p className="text-[15px] font-semibold text-gray-500 tracking-wide mt-1">
          B.Tech CSE · Lovely Professional University · 3rd Year
        </p>
      </motion.div>

      {/* Bio */}
      <motion.div variants={fadeUp} custom={1} className="bg-[#f7f4ff] rounded-2xl p-5 border border-[#e8e0ff]">
        <p className="text-[14px] text-gray-700 leading-relaxed font-inter">
          I'm a passionate Computer Science undergraduate with a strong interest in
          <span className="text-[#3800c2] font-semibold"> Data Science</span>,
          <span className="text-[#3800c2] font-semibold"> Machine Learning</span>, and
          <span className="text-[#3800c2] font-semibold"> Full-Stack Development</span>.
          I love building real-world solutions — from intelligent web applications to
          algorithmic problem-solving. Currently exploring the intersection of AI and software engineering.
        </p>
      </motion.div>

      {/* Quick Stats */}
      <motion.div variants={fadeUp} custom={2} className="grid grid-cols-3 gap-3">
        {[
          { value: '360+', label: 'LeetCode\nProblems', href: 'https://leetcode.com/u/Ashriwam/' },
          { value: '7.5', label: 'CGPA\nLPU', href: null },
          { value: '5+', label: 'Projects\nBuilt', href: null },
        ].map((stat, i) => (
          <motion.div key={i} variants={fadeUp} custom={2 + i * 0.3}>
            {stat.href ? (
              <a href={stat.href} target="_blank" rel="noopener noreferrer"
                className="flex flex-col items-center justify-center bg-white border border-[#e8e0ff] rounded-xl py-4 gap-1 hover:border-[#3800c2] hover:shadow-[0_0_0_1px_#3800c2] transition-all cursor-pointer group">
                <span className="text-2xl font-extrabold text-[#3800c2] group-hover:scale-105 transition-transform">{stat.value}</span>
                <span className="text-[10px] text-gray-500 font-semibold tracking-wide text-center whitespace-pre-line leading-tight">{stat.label}</span>
              </a>
            ) : (
              <div className="flex flex-col items-center justify-center bg-white border border-[#e8e0ff] rounded-xl py-4 gap-1">
                <span className="text-2xl font-extrabold text-[#3800c2]">{stat.value}</span>
                <span className="text-[10px] text-gray-500 font-semibold tracking-wide text-center whitespace-pre-line leading-tight">{stat.label}</span>
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>

      {/* Skills */}
      <motion.div variants={fadeUp} custom={3}>
        <h2 className="text-[11px] font-bold tracking-[0.2em] text-gray-400 uppercase mb-3">Tech Stack</h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, i) => (
            <motion.span
              key={skill.label}
              custom={3 + i * 0.05}
              variants={fadeUp}
              className={`px-3 py-1.5 rounded-lg text-[12px] font-bold tracking-wide ${skill.color}`}
            >
              {skill.label}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {/* Links row */}
      <motion.div variants={fadeUp} custom={5} className="flex flex-wrap items-center gap-3">
        <a href="https://github.com/ashriwam1" target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg text-[12px] font-bold tracking-wide hover:bg-gray-700 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/ashriwam/" target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-[#0077b5] text-white rounded-lg text-[12px] font-bold tracking-wide hover:bg-[#005e8e] transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
          LinkedIn
        </a>
        <a href="https://leetcode.com/u/Ashriwam/" target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-[#FFA116] text-white rounded-lg text-[12px] font-bold tracking-wide hover:bg-[#e08c00] transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/></svg>
          LeetCode
        </a>
        <a href="/cv.pdf" download="Shivam_Kumar_CV.pdf"
          className="flex items-center gap-2 px-4 py-2 bg-[#3800c2] text-white rounded-lg text-[12px] font-bold tracking-wide hover:bg-[#2c0099] transition-colors shadow-[0_4px_14px_0_rgba(56,0,194,0.3)]">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Download CV
        </a>
      </motion.div>

      {/* CTA */}
      <motion.div variants={fadeUp} custom={6} className="flex items-center justify-between pt-2 border-t border-gray-100">
        <p className="text-[12px] text-gray-400 font-semibold">Explore my work →</p>
        <ExploreButton to="/projects" text="my projects" />
      </motion.div>
    </motion.div>
  );
};

export default About;
