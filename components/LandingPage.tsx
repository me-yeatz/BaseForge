import React from 'react';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-black font-sans">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4 sm:px-8 bg-white border-b-4 border-black">
        <div className="max-w-6xl mx-auto text-center relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-8 flex justify-center space-x-24 text-[10px] font-black text-black opacity-40">
            <span>UNIT: BF-01</span>
            <span className="bg-[#FF5F1F] text-black px-4 py-1 opacity-100">BASEFORGE LANDING</span>
            <span>AUTH: LVL-5</span>
          </div>

          <div className="relative py-12 px-8 border-x border-black/10 inline-block">
            <div className="corner-bracket bracket-tl"></div>
            <div className="corner-bracket bracket-tr"></div>
            <div className="corner-bracket bracket-bl"></div>
            <div className="corner-bracket bracket-br"></div>

            <h1 className="text-5xl md:text-7xl font-black text-center leading-none tracking-tighter uppercase whitespace-nowrap">
              BASEFORGE
            </h1>
            <p className="text-center font-black mt-4 tracking-[0.4em] uppercase text-gray-400 text-sm">
              BRUTALIST NO-CODE DATABASE
            </p>
          </div>

          <div className="mt-16 max-w-2xl mx-auto">
            <p className="text-xl font-bold mb-10 leading-relaxed">
              Build powerful databases with Gantt charts, Kanban boards, and AI integration - all with a brutalist aesthetic
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <a 
                href="/app" 
                className="px-12 py-5 bg-[#FF5F1F] text-black font-black uppercase border-4 border-black hover:bg-black hover:text-[#FF5F1F] transition-all shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
              >
                Launch App
              </a>
              <a 
                href="#features" 
                className="px-12 py-5 bg-white text-black font-black uppercase border-4 border-black hover:bg-black hover:text-white transition-all"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4 sm:px-8 bg-gray-50 border-b-4 border-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-black uppercase text-center mb-20 tracking-tighter">
            FEATURES
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              {
                title: "Table View",
                description: "Full-featured spreadsheet-like interface with inline editing",
                icon: "fa-table"
              },
              {
                title: "Kanban Board",
                description: "Drag-and-drop task management with status columns",
                icon: "fa-columns"
              },
              {
                title: "Gantt Chart",
                description: "Built-in timeline visualization (the missing feature in most no-code tools!)",
                icon: "fa-chart-bar"
              },
              {
                title: "Dashboard",
                description: "Analytics and metrics overview",
                icon: "fa-chart-line"
              },
              {
                title: "AI Integration",
                description: "Natural language commands powered by Gemini, OpenAI, and Hugging Face",
                icon: "fa-brain"
              },
              {
                title: "External Data Sources",
                description: "Connect to PostgreSQL, MongoDB, SQLite",
                icon: "fa-database"
              }
            ].map((feature, index) => (
              <div 
                key={index} 
                className="bg-white border-4 border-black p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-all"
              >
                <div className="text-[#FF5F1F] text-4xl mb-6">
                  <i className={`fas ${feature.icon}`}></i>
                </div>
                <h3 className="text-xl font-black uppercase mb-4">{feature.title}</h3>
                <p className="font-bold opacity-80">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brutalist Design Section */}
      <section className="py-24 px-4 sm:px-8 bg-white border-b-4 border-black">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-black uppercase mb-8 tracking-tighter">
                BRUTALIST DESIGN
              </h2>
              <p className="text-lg font-bold mb-6 leading-relaxed">
                BaseForge embraces the brutalist design philosophy with raw functionality and minimal aesthetic pretense.
              </p>
              <p className="text-lg font-bold mb-8 leading-relaxed">
                Unapologetically bold visual design with clear hierarchy, high contrast, and industrial feel.
              </p>
              
              <div className="space-y-4">
                {[
                  "Raw Aesthetic: Unapologetically bold visual design",
                  "Functional Typography: Clear hierarchy with brutalist fonts",
                  "Bold Colors: Safety orange accents with high contrast",
                  "Industrial Feel: Grid-based layouts with strong borders"
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <div className="text-[#FF5F1F] mr-4 mt-1">
                      <i className="fas fa-check-circle"></i>
                    </div>
                    <span className="font-bold">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="lg:w-1/2 flex justify-center">
              <div className="border-4 border-black p-8 w-full max-w-md bg-[#FF5F1F]/10 blueprint-grid">
                <div className="bg-white border-2 border-black p-6 mb-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-black uppercase">Sample Table</h3>
                    <span className="text-xs font-black bg-black text-[#FF5F1F] px-2 py-1">NEW</span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between border-b border-gray-200 pb-2">
                      <span className="font-bold">Task Name</span>
                      <span className="font-bold">Status</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-200 pb-2">
                      <span className="font-bold">Setup Database</span>
                      <span className="font-bold bg-[#FF5F1F] text-white px-2 py-1 text-xs">IN PROGRESS</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-200 pb-2">
                      <span className="font-bold">Design Schema</span>
                      <span className="font-bold bg-green-100 px-2 py-1 text-xs">DONE</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-bold">Deploy API</span>
                      <span className="font-bold bg-gray-100 px-2 py-1 text-xs">BACKLOG</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-black text-white p-4 text-center">
                  <p className="font-black uppercase">BRUTALIST AESTHETIC SAMPLE</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-8 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-black uppercase mb-6 tracking-tighter">
            READY TO BUILD?
          </h2>
          <p className="text-xl font-bold mb-10 max-w-2xl mx-auto">
            Join thousands of architects, project managers, and power users who appreciate raw functionality with minimal aesthetic pretense.
          </p>
          
          <a 
            href="/app" 
            className="inline-block px-16 py-6 bg-[#FF5F1F] text-black font-black uppercase border-4 border-white hover:bg-white hover:text-[#FF5F1F] transition-all shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)]"
          >
            Get Started Now
          </a>
          
          <p className="mt-10 font-bold opacity-70">
            Free forever • No credit card required • Open source
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-8 bg-gray-100 border-t-4 border-black">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-black rounded-none flex items-center justify-center text-[#FF5F1F] shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]">
                  <i className="fas fa-database text-xl"></i>
                </div>
                <div>
                  <span className="text-2xl font-black uppercase tracking-tighter italic leading-none">BaseForge</span>
                  <p className="text-[9px] font-bold opacity-60 uppercase mt-1">Brutalist No-Code Database</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col items-center md:items-end">
              <p className="font-black uppercase mb-4">Connect With Us</p>
              <div className="flex space-x-6">
                {[
                  { icon: "fa-github", label: "GitHub" },
                  { icon: "fa-twitter", label: "Twitter" },
                  { icon: "fa-envelope", label: "Contact" }
                ].map((social, index) => (
                  <a 
                    key={index} 
                    href="#" 
                    className="w-10 h-10 bg-black text-white flex items-center justify-center hover:bg-[#FF5F1F] hover:text-black transition-all border-2 border-black"
                    aria-label={social.label}
                  >
                    <i className={`fas ${social.icon}`}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-black/20 text-center">
            <p className="font-bold">
              © {new Date().getFullYear()} BaseForge. Licensed under MIT License.
            </p>
            <p className="text-sm mt-2 opacity-70">
              Built for architects, project managers, and power users who appreciate raw functionality with minimal aesthetic pretense.
            </p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .corner-bracket {
          position: absolute;
          width: 20px;
          height: 20px;
          border: 4px solid var(--safety-orange);
        }

        .bracket-tl { top: 0; left: 0; border-right: 0; border-bottom: 0; }
        .bracket-tr { top: 0; right: 0; border-left: 0; border-bottom: 0; }
        .bracket-bl { bottom: 0; left: 0; border-right: 0; border-top: 0; }
        .bracket-br { bottom: 0; right: 0; border-left: 0; border-top: 0; }

        .blueprint-grid {
          background-color: #fff;
          background-image:
            radial-gradient(#000 0.5px, transparent 0.5px),
            linear-gradient(to right, #f0f0f0 1px, transparent 1px),
            linear-gradient(to bottom, #f0f0f0 1px, transparent 1px);
          background-size: 128px 128px, 32px 32px, 32px 32px;
          background-position: center center;
        }
      `}</style>
    </div>
  );
};

export default LandingPage;