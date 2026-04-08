import React from 'react';

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-xl font-bold text-blue-600">John Doe</div>
          <nav className="space-x-6 text-sm font-medium text-gray-600">
            <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
            <a href="#projects" className="hover:text-blue-600 transition-colors">Projects</a>
            <a href="#contact" className="hover:text-blue-600 transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Hi, I&apos;m John. <br />
              A Passionate <span className="text-blue-600">Software Engineer</span>.
            </h1>
            <p className="text-lg text-gray-600 max-w-lg">
              I build scalable, responsive, and accessible web applications using modern technologies like React, Next.js, and Node.js. Welcome to my digital space.
            </p>
            <div className="flex gap-4">
              <a href="#contact" className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition">
                Get In Touch
              </a>
              <a href="#projects" className="px-6 py-3 bg-gray-100 text-gray-800 font-semibold rounded-lg hover:bg-gray-200 transition">
                View Work
              </a>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            {/* Placeholder for an image */}
            <div className="w-64 h-64 md:w-80 md:h-80 bg-gray-200 rounded-full flex items-center justify-center border-4 border-white shadow-xl">
              <span className="text-gray-400 text-lg">Profile Image</span>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Featured Projects</h2>
            <p className="text-gray-600 mt-4">Some of the recent projects I&apos;ve been working on.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project Card 1 */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div className="h-48 bg-gray-200 flex items-center justify-center">
                <span className="text-gray-400">Project Thumbnail</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">E-commerce Platform</h3>
                <p className="text-gray-600 text-sm mb-4">A full-stack e-commerce solution with Next.js, Stripe integration, and a Sanity CMS backend.</p>
                <div className="flex gap-2 flex-wrap text-xs text-blue-600">
                  <span className="bg-blue-50 px-2 py-1 rounded">Next.js</span>
                  <span className="bg-blue-50 px-2 py-1 rounded">Tailwind</span>
                  <span className="bg-blue-50 px-2 py-1 rounded">Stripe</span>
                </div>
              </div>
            </div>

            {/* Project Card 2 */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div className="h-48 bg-gray-200 flex items-center justify-center">
                <span className="text-gray-400">Project Thumbnail</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Task Management App</h3>
                <p className="text-gray-600 text-sm mb-4">A drag-and-drop Kanban board application built with React, Redux, and Node.js.</p>
                <div className="flex gap-2 flex-wrap text-xs text-blue-600">
                  <span className="bg-blue-50 px-2 py-1 rounded">React</span>
                  <span className="bg-blue-50 px-2 py-1 rounded">Redux</span>
                  <span className="bg-blue-50 px-2 py-1 rounded">Node.js</span>
                </div>
              </div>
            </div>

            {/* Project Card 3 */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div className="h-48 bg-gray-200 flex items-center justify-center">
                <span className="text-gray-400">Project Thumbnail</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Weather Dashboard</h3>
                <p className="text-gray-600 text-sm mb-4">Real-time weather application consuming third-party APIs with beautiful data visualization.</p>
                <div className="flex gap-2 flex-wrap text-xs text-blue-600">
                  <span className="bg-blue-50 px-2 py-1 rounded">TypeScript</span>
                  <span className="bg-blue-50 px-2 py-1 rounded">Chart.js</span>
                  <span className="bg-blue-50 px-2 py-1 rounded">API</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Let&apos;s Work Together</h2>
          <p className="text-gray-600 mb-8 text-lg">
            I&apos;m currently available for freelance work or full-time opportunities. If you have a project that needs some creative magic, let&apos;s talk.
          </p>
          <a href="mailto:hello@example.com" className="inline-block px-8 py-4 bg-gray-900 text-white font-semibold rounded-lg shadow-md hover:bg-gray-800 transition">
            Say Hello
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 py-8 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} John Doe. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-900">GitHub</a>
            <a href="#" className="hover:text-gray-900">LinkedIn</a>
            <a href="#" className="hover:text-gray-900">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
