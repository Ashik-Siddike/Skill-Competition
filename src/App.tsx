import { Mail, Github, Linkedin, Code2, Palette, Database, ArrowDown, ExternalLink } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Portfolio
            </h1>
            <div className="hidden md:flex gap-8">
              <a href="#about" className="text-slate-600 hover:text-teal-600 transition-colors">About</a>
              <a href="#skills" className="text-slate-600 hover:text-teal-600 transition-colors">Skills</a>
              <a href="#projects" className="text-slate-600 hover:text-teal-600 transition-colors">Projects</a>
              <a href="#contact" className="text-slate-600 hover:text-teal-600 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 animate-fade-in">
            <div className="w-32 h-32 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full mx-auto mb-6 flex items-center justify-center shadow-xl">
              <Code2 className="w-16 h-16 text-white" />
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 tracking-tight">
            Hi, I'm <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">Alex Morgan</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 mb-8 leading-relaxed">
            Full-Stack Developer & Creative Problem Solver
          </p>
          <p className="text-lg text-slate-500 mb-12 max-w-2xl mx-auto">
            I craft beautiful, functional web experiences with modern technologies.
            Passionate about clean code, user experience, and bringing ideas to life.
          </p>
          <div className="flex gap-4 justify-center">
            <a
              href="#contact"
              className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              Get In Touch
            </a>
            <a
              href="#projects"
              className="bg-white text-slate-700 px-8 py-4 rounded-lg font-semibold border-2 border-slate-200 hover:border-teal-600 hover:text-teal-600 transition-all duration-300"
            >
              View Work
            </a>
          </div>
          <div className="mt-16 animate-bounce">
            <ArrowDown className="w-6 h-6 text-slate-400 mx-auto" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 text-center">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-teal-600 to-cyan-600 mx-auto mb-12"></div>
          <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
            <p>
              I'm a passionate full-stack developer with 5+ years of experience building web applications
              that users love. My journey in tech started with a curiosity about how things work on the web,
              and it's evolved into a career dedicated to creating exceptional digital experiences.
            </p>
            <p>
              I specialize in modern JavaScript frameworks, responsive design, and building scalable applications.
              When I'm not coding, you'll find me exploring new technologies, contributing to open source,
              or sharing knowledge with the developer community.
            </p>
            <p>
              My approach combines technical expertise with creative problem-solving, always keeping the end
              user in mind. I believe great software is not just about clean code—it's about solving real
              problems and creating delightful experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 text-center">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-teal-600 to-cyan-600 mx-auto mb-16"></div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-lg flex items-center justify-center mb-6">
                <Code2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Frontend Development</h3>
              <p className="text-slate-600 mb-4">Creating responsive, interactive user interfaces with modern frameworks.</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-sm font-medium">React</span>
                <span className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-sm font-medium">TypeScript</span>
                <span className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-sm font-medium">Tailwind CSS</span>
                <span className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-sm font-medium">Next.js</span>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center mb-6">
                <Database className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Backend Development</h3>
              <p className="text-slate-600 mb-4">Building robust APIs and scalable server-side applications.</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-full text-sm font-medium">Node.js</span>
                <span className="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-full text-sm font-medium">PostgreSQL</span>
                <span className="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-full text-sm font-medium">REST APIs</span>
                <span className="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-full text-sm font-medium">Supabase</span>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-slate-500 rounded-lg flex items-center justify-center mb-6">
                <Palette className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">UI/UX Design</h3>
              <p className="text-slate-600 mb-4">Designing intuitive interfaces focused on user experience.</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">Figma</span>
                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">Responsive Design</span>
                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">Accessibility</span>
                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">Prototyping</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 text-center">Featured Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-teal-600 to-cyan-600 mx-auto mb-16"></div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="group bg-slate-50 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="h-48 bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center">
                <Code2 className="w-20 h-20 text-white opacity-50" />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-3">E-Commerce Platform</h3>
                <p className="text-slate-600 mb-4">
                  A full-featured online store with payment processing, inventory management, and admin dashboard.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-white text-slate-600 rounded-full text-sm border border-slate-200">React</span>
                  <span className="px-3 py-1 bg-white text-slate-600 rounded-full text-sm border border-slate-200">Node.js</span>
                  <span className="px-3 py-1 bg-white text-slate-600 rounded-full text-sm border border-slate-200">Stripe</span>
                </div>
                <a href="#" className="inline-flex items-center gap-2 text-teal-600 font-semibold hover:gap-3 transition-all">
                  View Project <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="group bg-slate-50 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="h-48 bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
                <Database className="w-20 h-20 text-white opacity-50" />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-3">Task Management App</h3>
                <p className="text-slate-600 mb-4">
                  Collaborative project management tool with real-time updates, team spaces, and progress tracking.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-white text-slate-600 rounded-full text-sm border border-slate-200">Next.js</span>
                  <span className="px-3 py-1 bg-white text-slate-600 rounded-full text-sm border border-slate-200">Supabase</span>
                  <span className="px-3 py-1 bg-white text-slate-600 rounded-full text-sm border border-slate-200">WebSocket</span>
                </div>
                <a href="#" className="inline-flex items-center gap-2 text-teal-600 font-semibold hover:gap-3 transition-all">
                  View Project <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="group bg-slate-50 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="h-48 bg-gradient-to-br from-blue-400 to-slate-500 flex items-center justify-center">
                <Palette className="w-20 h-20 text-white opacity-50" />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-3">Design System Library</h3>
                <p className="text-slate-600 mb-4">
                  Comprehensive component library with documentation, accessibility features, and theming support.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-white text-slate-600 rounded-full text-sm border border-slate-200">React</span>
                  <span className="px-3 py-1 bg-white text-slate-600 rounded-full text-sm border border-slate-200">TypeScript</span>
                  <span className="px-3 py-1 bg-white text-slate-600 rounded-full text-sm border border-slate-200">Storybook</span>
                </div>
                <a href="#" className="inline-flex items-center gap-2 text-teal-600 font-semibold hover:gap-3 transition-all">
                  View Project <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="group bg-slate-50 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="h-48 bg-gradient-to-br from-slate-400 to-teal-500 flex items-center justify-center">
                <Code2 className="w-20 h-20 text-white opacity-50" />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-3">Weather Dashboard</h3>
                <p className="text-slate-600 mb-4">
                  Real-time weather application with geolocation, forecasts, and beautiful data visualizations.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-white text-slate-600 rounded-full text-sm border border-slate-200">React</span>
                  <span className="px-3 py-1 bg-white text-slate-600 rounded-full text-sm border border-slate-200">APIs</span>
                  <span className="px-3 py-1 bg-white text-slate-600 rounded-full text-sm border border-slate-200">Chart.js</span>
                </div>
                <a href="#" className="inline-flex items-center gap-2 text-teal-600 font-semibold hover:gap-3 transition-all">
                  View Project <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's Work Together</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-teal-400 to-cyan-400 mx-auto mb-12"></div>
          <p className="text-xl text-slate-300 mb-12 leading-relaxed">
            I'm always interested in hearing about new projects and opportunities.
            Whether you have a question or just want to say hi, feel free to reach out!
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <a
              href="mailto:alex.morgan@example.com"
              className="inline-flex items-center gap-3 bg-white text-slate-900 px-8 py-4 rounded-lg font-semibold hover:bg-teal-50 transition-all duration-300 hover:-translate-y-1 shadow-xl"
            >
              <Mail className="w-5 h-5" />
              alex.morgan@example.com
            </a>
          </div>
          <div className="flex gap-6 justify-center">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 bg-slate-800 hover:bg-teal-600 rounded-full flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 bg-slate-800 hover:bg-teal-600 rounded-full flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-8 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p>&copy; 2024 Alex Morgan. Built with React & Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
