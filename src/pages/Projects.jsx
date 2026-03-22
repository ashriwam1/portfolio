import { motion } from 'framer-motion';
import { ExploreButton } from '../components/Buttons';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.45, ease: 'easeOut' }
  })
};

const projects = [
  {
    title: 'Smart Task Management System',
    description: 'A full-featured task management application built using Java and Spring Boot, leveraging core DSA concepts for efficient task scheduling, prioritization, and management.',
    tech: ['Java', 'Spring Boot', 'DSA', 'REST API'],
    github: 'https://github.com/ashriwam1/Smart-task-management-system',
    color: 'from-[#ede9ff] to-[#f7f4ff]',
    accent: '#3800c2',
    icon: '📋',
    featured: true,
  },
  {
    title: 'Stock Price Prediction',
    description: 'A machine learning project that predicts stock prices using historical data. Implements various ML algorithms including Linear Regression and Random Forest for accurate forecasting.',
    tech: ['Python', 'scikit-learn', 'Pandas', 'NumPy', 'Matplotlib'],
    github: 'https://github.com/ashriwam1/Stock-Price-Prediction',
    color: 'from-[#e8f5e9] to-[#f0faf0]',
    accent: '#2e7d32',
    icon: '📈',
    featured: true,
  },
  {
    title: 'Grades Management System',
    description: 'A comprehensive system to collect and manage student marks. Implements analytics to identify low-performing students and automates teacher assignment based on performance data.',
    tech: ['Python', 'React', 'HTML', 'CSS'],
    github: null,
    color: 'from-[#e8f4ff] to-[#f0f8ff]',
    accent: '#0066cc',
    icon: '🎓',
    featured: false,
  },
  {
    title: 'Water Availability Webpage',
    description: 'A web application to collect and analyse water availability data with an interactive frontend for clear data visualization and a Python backend delivering real-time insights.',
    tech: ['Python', 'HTML', 'CSS', 'JavaScript'],
    github: null,
    color: 'from-[#e0f7fa] to-[#f0fcff]',
    accent: '#007a8c',
    icon: '💧',
    featured: false,
  },
  {
    title: 'Security System',
    description: 'A secure user authentication system in C++ featuring registration, login, and password modification functionality with a focus on data protection and system reliability.',
    tech: ['C++', 'OOP', 'File I/O'],
    github: null,
    color: 'from-[#fce4ec] to-[#fff0f3]',
    accent: '#880e4f',
    icon: '🔐',
    featured: false,
  },
];

const Projects = () => {
  return (
    <motion.div initial="hidden" animate="visible" className="flex flex-col gap-6 pb-4">
      {/* Header */}
      <motion.div variants={fadeUp} custom={0}>
        <span className="text-[11px] font-bold tracking-[0.25em] text-[#3800c2] uppercase">My Work</span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mt-1">Projects</h1>
        <p className="text-[13px] text-gray-500 mt-1 font-inter">Things I've built — from ML models to full-stack apps.</p>
      </motion.div>

      {/* Projects Grid */}
      <div className="flex flex-col gap-4">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            variants={fadeUp}
            custom={i + 1}
            className={`relative rounded-2xl bg-gradient-to-br ${project.color} border border-white/60 p-5 overflow-hidden group`}
          >
            {project.featured && (
              <span className="absolute top-3 right-3 text-[10px] font-bold tracking-widest text-white px-2 py-0.5 rounded-full"
                style={{ backgroundColor: project.accent }}>
                FEATURED
              </span>
            )}
            <div className="flex items-start gap-3">
              <span className="text-2xl mt-0.5 shrink-0">{project.icon}</span>
              <div className="flex-1 min-w-0">
                <h3 className="font-extrabold text-[15px] text-gray-900 leading-tight">{project.title}</h3>
                <p className="text-[12.5px] text-gray-600 mt-1.5 leading-relaxed font-inter">{project.description}</p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {project.tech.map(t => (
                    <span key={t} className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-white/70 border border-white"
                      style={{ color: project.accent }}>
                      {t}
                    </span>
                  ))}
                </div>

                {/* GitHub link */}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-bold transition-opacity hover:opacity-70"
                    style={{ color: project.accent }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    View on GitHub
                  </a>
                )}
                {!project.github && (
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                    Private Project
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <motion.div variants={fadeUp} custom={projects.length + 1} className="flex items-center justify-between pt-2 border-t border-gray-100">
        <p className="text-[12px] text-gray-400 font-semibold">See my education →</p>
        <ExploreButton to="/education" text="education" />
      </motion.div>
    </motion.div>
  );
};

export default Projects;
