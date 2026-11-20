import React from 'react';

export default function TechStack() {
  const stackCategories = [
    {
      title: 'AI Systems & Architecture',
      subtitle: 'Agentic workflows, model context protocol & evaluation',
      skills: [
        { name: 'Model Context Protocol (MCP)', highlight: true },
        { name: 'Claude API', highlight: true },
        { name: 'Subagents Architecture', highlight: true },
        { name: 'Prompt Engineering', highlight: false },
        { name: 'MQM Linguistic Evaluation', highlight: true },
        { name: 'Agent Skills Development', highlight: false },
        { name: 'Antigravity AI Agent', highlight: true },
      ]
    },
    {
      title: 'Languages & Core Frameworks',
      subtitle: 'Modern reactive interfaces and robust backend logic',
      skills: [
        { name: 'TypeScript', highlight: true },
        { name: 'JavaScript (ES6+)', highlight: false },
        { name: 'React', highlight: true },
        { name: 'Next.js', highlight: true },
        { name: 'Python', highlight: true },
        { name: 'Node.js', highlight: false },
        { name: 'Express', highlight: false },
        { name: 'Tailwind CSS', highlight: true },
        { name: 'WebGL / Three.js', highlight: true },
        { name: 'Framer Motion', highlight: false },
        { name: 'MQL5', highlight: false },
      ]
    },
    {
      title: 'Tools, Data & Infrastructure',
      subtitle: 'Databases, validation standards, IPC and CI/CD pipelines',
      skills: [
        { name: 'PostgreSQL', highlight: true },
        { name: 'SQL', highlight: false },
        { name: 'Docker', highlight: true },
        { name: 'Git & GitHub', highlight: true },
        { name: 'ZeroMQ IPC', highlight: true },
        { name: 'RESTful APIs', highlight: false },
        { name: 'Linux / Bash', highlight: false },
        { name: 'XML / C14N', highlight: true },
        { name: 'Unit Testing (Jest)', highlight: false },
        { name: 'Vercel / Netlify', highlight: false },
      ]
    }
  ];

  return (
    <section 
      id="skills" 
      data-sc-act="flow"
      className="py-24 px-6 md:px-16 border-t border-black/10 dark:border-white/10 paper-bg"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#66635c] dark:text-[#959086] block mb-2">
            Capabilities & Mastery
          </span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight uppercase text-[#111111] dark:text-[#f0ede6]">
            Tech Stack.
          </h2>
          <p className="mt-3 text-base text-[#666] dark:text-[#999] max-w-xl">
            Battle-tested technologies applied across production client applications, quant systems, and compliance prototypes.
          </p>
        </div>

        {/* Stack Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {stackCategories.map((cat, idx) => (
            <div 
              key={cat.title}
              className="p-8 rounded-2xl bg-[#ece8df] dark:bg-[#15161c] border border-black/5 dark:border-white/5 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-xs text-[#888] font-bold block mb-1">0{idx + 1}</span>
                <h3 className="text-xl font-bold tracking-tight text-[#111] dark:text-[#f0ede6]">
                  {cat.title}
                </h3>
                <p className="text-xs text-[#666] dark:text-[#888] font-mono mt-1 mb-6">
                  {cat.subtitle}
                </p>

                {/* Badge Pills Matrix */}
                <div className="flex flex-wrap gap-2.5">
                  {cat.skills.map(skill => (
                    <span
                      key={skill.name}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-transform duration-200 hover:-translate-y-0.5 cursor-default ${
                        skill.highlight
                          ? 'bg-[#111111] text-[#f5f3ec] dark:bg-[#f0ede6] dark:text-[#111111] shadow-sm font-semibold'
                          : 'bg-[#dfdbd1] text-[#222] dark:bg-[#20222a] dark:text-[#ddd] border border-black/5 dark:border-white/5'
                      }`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-black/10 dark:border-white/10 flex justify-between items-center text-[11px] font-mono text-[#777]">
                <span>Status</span>
                <span className="text-emerald-700 dark:text-emerald-400 font-bold">&bull; Production Ready</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
