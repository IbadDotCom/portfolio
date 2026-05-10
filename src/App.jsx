export default function App() {
  const projects = [
    {
      title: 'QuickNotes',
      github: 'https://github.com/IbadDotCom/quicknotes',
      stack: 'MERN Stack',
      description:
        'A personal note-taking platform with secure authentication, full CRUD functionality, and a smooth responsive experience.',
      features: [
        'JWT Authentication & Authorization',
        'REST APIs',
        'Responsive UI',
        'Efficient Data Management',
      ],
    },
    {
      title: "Developers' Feedback Hub (devFeed)",
      github: 'https://github.com/IbadDotCom/devfeedback',
      stack: 'MERN Stack',
      description:
        'A platform where developers can share projects, receive feedback, and interact with the community.',
      features: [
        'Real-time Feedback System',
        'Secure Routes',
        'User Dashboards',
        'Scalable Backend Architecture',
      ],
    },
    {
      title: 'Smart Movie App',
      github: 'https://github.com/IbadDotCom/react-smart-movie-app',
      stack: 'React.js + Appwrite',
      description:
        'A modern movie browsing experience with advanced search, filtering, and a clean user-friendly interface.',
      features: [
        'Advanced Search & Filters',
        'Appwrite Integration',
        'Authentication',
        'Modern UI Design',
      ],
    },
  ];

  const experience = [
    {
      role: 'Software Developer',
      company: 'SoftSyncDev',
      duration: 'Dec 2025 – Present',
      points: [
        'Developed scalable backend APIs and integrated dynamic frontend systems.',
        'Optimized application performance and migrated backend systems from Django to Node.js.',
      ],
    },
    {
      role: 'Software Developer Intern',
      company: 'SoftSyncDev',
      duration: 'Jul 2025 – Nov 2025',
      points: [
        'Improved application performance and user experience through optimized code structure and efficient data handling.',
        'Collaborated with team members to deliver production-ready applications and implement new features.',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.15),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.12),transparent_30%)]" />

      <div className="relative z-10 px-4 sm:px-6 md:px-14 lg:px-24 py-6 md:py-10">
        {/* Navbar */}
        <nav className="flex items-center justify-between border border-white/10 bg-white/5 backdrop-blur-xl rounded-2xl px-4 sm:px-6 py-4 sticky top-3 md:top-4 z-50">
          <div>
            <h1 className="text-xl font-bold tracking-wide">Muhammad Ibad</h1>
            <p className="text-sm text-zinc-400">Software Developer</p>
          </div>

          <div className="hidden md:flex gap-8 text-sm text-zinc-300">
            <a href="#about" className="hover:text-white transition">
              About
            </a>
            <a href="#experience" className="hover:text-white transition">
              Experience
            </a>
            <a href="#projects" className="hover:text-white transition">
              Projects
            </a>
            <a href="#future" className="hover:text-white transition">
              Future Goals
            </a>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center py-12 md:py-16">
          <div>
            <div className="inline-flex items-center gap-2 border border-violet-500/30 bg-violet-500/10 rounded-full px-4 py-2 text-sm text-violet-300 mb-6">
              MERN Stack Developer • AI Enthusiast
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black leading-tight tracking-tight">
              Building
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
                {' '}
                modern web
              </span>
              <br />
              experiences.
            </h1>

            <p className="mt-6 md:mt-8 text-zinc-400 text-base sm:text-lg leading-relaxed max-w-xl">
              Full-stack developer focused on scalable backend systems,
              clean interfaces, and future-ready applications powered by
              modern technologies and AI-driven ideas.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl bg-white text-black font-medium hover:scale-105 transition"
              >
                View Projects
              </a>

              <a
                target="_blank"
                href="https://github.com/IbadDotCom"
                className="px-6 py-3 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 transition"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-violet-500/20 to-cyan-500/20 blur-3xl rounded-full" />

            <div className="relative border border-white/10 bg-white/5 backdrop-blur-2xl rounded-3xl p-5 sm:p-8 space-y-6">
              <div>
                <p className="text-zinc-400 text-sm">Current Focus</p>
                <h3 className="text-2xl font-semibold mt-2">
                  AI + Full Stack Development
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="border border-white/10 rounded-2xl p-5 bg-black/30">
                  <h4 className="text-3xl font-bold">1+</h4>
                  <p className="text-zinc-400 text-sm mt-2">
                    Years Experience
                  </p>
                </div>

                <div className="border border-white/10 rounded-2xl p-5 bg-black/30">
                  <h4 className="text-3xl font-bold">3+</h4>
                  <p className="text-zinc-400 text-sm mt-2">Projects Built</p>
                </div>
              </div>

              <div className="border border-white/10 rounded-2xl p-5 bg-gradient-to-br from-white/5 to-transparent">
                <p className="text-zinc-300 leading-relaxed">
                  Passionate about creating scalable products and exploring AI
                  automation systems that solve real-world problems.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-12 md:py-16">
          <div className="max-w-4xl">
            <p className="text-violet-400 uppercase tracking-[0.25em] text-sm mb-5">
              About Me
            </p>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              I build scalable digital products with modern technologies.
            </h2>

            <p className="mt-8 text-zinc-400 text-lg leading-relaxed">
              I am a full-stack software developer from Karachi, Pakistan with
              strong expertise in the MERN stack. I enjoy building modern web
              applications, optimizing backend performance, and designing clean
              user experiences. Alongside development, I actively explore AI,
              automation, and system design concepts to create impactful future-ready products.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            {['React.js', 'Node.js', 'MongoDB', 'Next.js', 'Firebase', 'Django', 'MySQL', 'React Native'].map((skill) => (
              <div
                key={skill}
                className="border border-white/10 bg-white/5 rounded-2xl px-5 py-6 hover:-translate-y-1 transition"
              >
                <p className="text-lg font-medium">{skill}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="py-12 md:py-16">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
            <div>
              <p className="text-violet-400 uppercase tracking-[0.25em] text-sm mb-5">
                Experience
              </p>

              <h2 className="text-4xl md:text-5xl font-bold">
                Professional Journey
              </h2>
            </div>
          </div>

          <div className="space-y-6">
            {experience.map((item, index) => (
              <div
                key={index}
                className="border border-white/10 bg-white/5 rounded-3xl p-8 hover:bg-white/[0.07] transition"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold">{item.role}</h3>
                    <p className="text-zinc-400 mt-2">{item.company}</p>
                  </div>

                  <div className="text-zinc-400">{item.duration}</div>
                </div>

                <div className="grid md:grid-cols-2 gap-5 mt-8 text-zinc-400">
                  {item.points.map((point, i) => (
                    <div
                      key={i}
                      className="border border-white/10 rounded-2xl p-5 bg-black/20"
                    >
                      {point}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-12 md:py-16">
          <div className="mb-16">
            <p className="text-violet-400 uppercase tracking-[0.25em] text-sm mb-5">
              Projects
            </p>

            <h2 className="text-4xl md:text-5xl font-bold max-w-3xl leading-tight">
              Selected projects showcasing development and problem-solving.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group border border-white/10 bg-white/5 rounded-3xl p-7 hover:-translate-y-2 transition duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm text-violet-300 border border-violet-500/20 px-3 py-1 rounded-full bg-violet-500/10">
                    {project.stack}
                  </span>
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block"
                >
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-violet-300 hover:text-violet-300 transition cursor-pointer">
                    {project.title}
                  </h3>
                </a>

                <p className="text-zinc-400 leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="space-y-3">
                  {project.features.map((feature, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 text-sm text-zinc-300"
                    >
                      <div className="w-2 h-2 rounded-full bg-violet-400" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Future Goals */}
        <section id="future" className="py-12 md:py-16">
          <div className="border border-white/10 bg-gradient-to-br from-violet-500/10 to-cyan-500/10 rounded-[2rem] p-10 md:p-16">
            <p className="text-violet-400 uppercase tracking-[0.25em] text-sm mb-5">
              Future Goals
            </p>

            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight max-w-4xl">
              Exploring the future of AI-powered software products.
            </h2>

            <div className="grid md:grid-cols-3 gap-6 mt-10 md:mt-14">
              <div className="border border-white/10 bg-black/20 rounded-3xl p-6">
                <h3 className="text-xl font-semibold mb-4">AI Products</h3>
                <p className="text-zinc-400 leading-relaxed">
                  Building smart AI-driven tools that automate workflows and solve real business problems.
                </p>
              </div>

              <div className="border border-white/10 bg-black/20 rounded-3xl p-6">
                <h3 className="text-xl font-semibold mb-4">System Design</h3>
                <p className="text-zinc-400 leading-relaxed">
                  Learning scalable architectures, distributed systems, and performance engineering.
                </p>
              </div>

              <div className="border border-white/10 bg-black/20 rounded-3xl p-6">
                <h3 className="text-xl font-semibold mb-4">Global Impact</h3>
                <p className="text-zinc-400 leading-relaxed">
                  Working towards building products used globally with strong focus on quality and innovation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 py-10 mt-10 flex flex-col md:flex-row items-center justify-between gap-4 text-zinc-500">
          <p>© 2026 Muhammad Ibad. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com/IbadDotCom"
              className="hover:text-white transition"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/ibad-dot-com/"
              className="hover:text-white transition"
            >
              LinkedIn
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
