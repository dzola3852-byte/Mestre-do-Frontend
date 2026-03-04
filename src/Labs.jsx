import React, { useState } from 'react';


const Labs = () => {
  const [showAll, setShowAll] = useState(false); // Estado para controlar o "Ver mais"
  const [selectedCode, setSelectedCode] = useState(null);

  const experimentos = [
    {
      id: 1,
      titulo: "Glassmorphism Engine",
      descricao: "Gerador dinâmico de camadas de vidro usando filtros de desfoque e transparência.",
      tag: "React",
      imagem: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400",
      tutorialUrl: "https://web.dev/glassmorphism/",
      codigo: `// Glassmorphism CSS\n.card {\n  background: rgba(255, 255, 255, 0.2);\n  backdrop-filter: blur(10px);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n}`
    },
    {
      id: 2,
      titulo: "Neon Shader Button",
      descricao: "Efeito de brilho neon fisicamente preciso usando sombras internas e externas em camadas.",
      tag: "CSS / SVG",
      imagem: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=400",
      tutorialUrl: "https://css-tricks.com/how-to-create-neon-effects-with-css/",
      codigo: `.neon-btn {\n  box-shadow: 0 0 10px #bc13fe, 0 0 40px #bc13fe;\n  text-shadow: 0 0 5px #fff;\n}`
    },
    {
      id: 3,
      titulo: "Particle Web Canvas",
      descricao: "Sistema de partículas leve otimizado para backgrounds com interação de mouse.",
      tag: "Canvas API",
      imagem: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=400",
      tutorialUrl: "https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API",
      codigo: `const ctx = canvas.getContext('2d');\nparticles.forEach(p => {\n  ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);\n});`
    },
    {
      id: 4,
      titulo: "Custom Hook: LocalStorage",
      descricao: "Sincronização automática de estado do React com o armazenamento do navegador.",
      tag: "React Hooks",
      imagem: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=400",
      tutorialUrl: "https://react.dev/reference/react/useState",
      codigo: `function useLocalStorage(key, initial) {\n  const [val, setVal] = useState(() => \n    JSON.parse(localStorage.getItem(key)) || initial\n  );\n}`
    },
    {
      id: 5,
      titulo: "Flexbox Layout Master",
      descricao: "Guia visual interativo para alinhar elementos complexos no eixo principal e transversal.",
      tag: "HTML/CSS",
      imagem: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=400",
      tutorialUrl: "https://flexboxfroggy.com/",
      codigo: `.container {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}`
    },
    {
      id: 6,
      titulo: "Vanilla JS Observer",
      descricao: "Detecte quando elementos entram na viewport para disparar animações de scroll.",
      tag: "JavaScript",
      imagem: "https://images.unsplash.com/photo-1517134191118-9d595e4c8c2b?q=80&w=400",
      tutorialUrl: "https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API",
      codigo: `const observer = new IntersectionObserver((entries) => {\n  entries.forEach(e => e.target.classList.toggle('visible', e.isIntersecting));\n});`
    },
    {
      id: 7,
      titulo: "Grid Image Gallery",
      descricao: "Galeria responsiva usando CSS Grid com o algoritmo 'dense' para preenchimento.",
      tag: "CSS Grid",
      imagem: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=400",
      tutorialUrl: "https://gridbyexample.com/",
      codigo: `.gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  grid-auto-flow: dense;\n}`
    },
    {
      id: 8,
      titulo: "Theme Switcher API",
      descricao: "Implementação de Dark Mode usando variáveis CSS e `prefers-color-scheme`.",
      tag: "JavaScript",
      imagem: "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?q=80&w=400",
      tutorialUrl: "https://web.dev/prefers-color-scheme/",
      codigo: `document.documentElement.setAttribute('data-theme', 'dark');`
    },
    {
      id: 9,
      titulo: "Framer Motion Modal",
      descricao: "Transições de entrada e saída suaves com controle de presença no React.",
      tag: "React/Animation",
      imagem: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=400",
      tutorialUrl: "https://www.framer.com/motion/",
      codigo: `<motion.div \n  initial={{ opacity: 0 }}\n  animate={{ opacity: 1 }}\n  exit={{ opacity: 0 }}\n/>`
    },
    {
      id: 10,
      titulo: "API Fetch Lab",
      descricao: "Gerenciamento de estados de carregamento e erro ao consumir APIs REST externas.",
      tag: "React/API",
      imagem: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=400",
      tutorialUrl: "https://react.dev/learn/synchronizing-with-effects#fetching-data",
      codigo: `useEffect(() => {\n  fetch(url)\n    .then(res => res.json())\n    .then(data => setData(data));\n}, []);`
    }
  ];

  // Lógica para filtrar os experimentos visíveis
  const experimentosVisiveis = showAll ? experimentos : experimentos.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#fcfcfd] text-slate-900 font-sans selection:bg-purple-100 pb-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-24 pb-16 text-center">
        <span 
          
          className="inline-block px-4 py-1.5 mb-6 text-[11px] font-bold tracking-widest text-purple-600 uppercase bg-purple-50 rounded-full border border-purple-100"
        >
          Laboratório Experimental
        </span>
        <h1 
         
          className="text-5xl md:text-7xl font-black mb-8 tracking-tight"
        >
          Labs de <span className="text-purple-600 ">Inovação</span>
        </h1>
        <p 
          className="max-w-3xl mx-auto text-slate-500 text-lg md:text-xl leading-relaxed"
        >
          Protótipos, experimentos visuais e fragmentos de código. Explorando os limites das tecnologias modernas de frontend.
        </p>
      </section>

      {/* Grid de Experimentos */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
            {experimentosVisiveis.map((exp, index) => (
              <div
                key={exp.id}
                layout
                
                className="group bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <div className="relative h-56 overflow-hidden">
                  <img src={exp.imagem} alt={exp.titulo} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-linear-to-t from-white/10 to-transparent" />
                </div>
                
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-slate-800 group-hover:text-purple-600 transition-colors">{exp.titulo}</h3>
                    <span className="px-3 py-1 bg-slate-50 text-slate-400 text-[9px] font-black uppercase rounded-lg border border-slate-100">
                      {exp.tag}
                    </span>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed mb-8 h-12 overflow-hidden">
                    {exp.descricao}
                  </p>
                  
                  <div className="flex gap-3">
                    <a 
                      href={exp.tutorialUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex-1 py-3 bg-purple-600 text-white rounded-2xl text-sm font-bold text-center hover:bg-purple-700 hover:shadow-lg transition-all"
                    >
                      Live Preview
                    </a>
                    <button 
                      onClick={() => setSelectedCode(exp)}
                      className="p-3 bg-white text-slate-400 rounded-2xl border border-slate-200 hover:text-slate-900 transition-all"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
       
        </div>

        {/* Botão Ver Mais / Ver Menos */}
        <div className="flex justify-center mt-16">
          <button 
            onClick={() => setShowAll(!showAll)}
            className="group flex items-center gap-3 px-10 py-4 bg-white text-slate-800 border border-slate-200 rounded-2xl font-bold shadow-sm hover:bg-slate-50 transition-all active:scale-95"
          >
            {showAll ? "Ver menos" : "Ver todos os experimentos"}
            <svg 
              className={`w-5 h-5 text-purple-600 transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </section>

      {/* Call to Action (Pronto para testar?) */}
      <section className="max-w-5xl mx-auto px-6 mt-32">
        <div className="bg-white rounded-[3rem] border border-slate-100 p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 shadow-2xl shadow-purple-100/50">
          <div className="flex-1 text-left">
            <h2 className="text-4xl font-black mb-6 text-slate-900">Pronto para testar?</h2>
            <p className="text-slate-500 text-lg mb-8 leading-relaxed">
              Todos os componentes do Labs estão disponíveis para estudo. Você pode copiar os trechos de código ou baixar o boilerplate.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="flex items-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all">
                Download Boilerplate
              </button>
              <button className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-2xl font-bold hover:bg-slate-50 transition-all">
                Documentação API
              </button>
            </div>
          </div>
          <div className="flex-1 w-full">
            <div className="bg-[#0b1120] rounded-3xl p-6 font-mono text-sm text-purple-300 shadow-2xl">
              <div className="flex gap-1.5 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
              </div>
              <pre className="overflow-x-auto">
                <code>{`// labs-config.js
export const experimentalTheme = {
  primary: '#9333ea',
  effects: ['neon', 'glass'],
  ready: true
};`}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Modal de Código (Oculto por padrão) */}
      
        {selectedCode && (
          <div 
            
            className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md"
            onClick={() => setSelectedCode(null)}
          >
            <div 
             
              className="bg-[#0b1120] w-full max-w-2xl rounded-4xl overflow-hidden border border-white/10"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-6 border-b border-white/5 flex justify-between items-center">
                <span className="text-slate-400 font-mono text-xs uppercase tracking-widest">{selectedCode.titulo}</span>
                <button onClick={() => setSelectedCode(null)} className="text-slate-400 hover:text-white">
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
              </div>
              <div className="p-8 font-mono text-sm text-purple-200">
                <pre><code>{selectedCode.codigo}</code></pre>
              </div>
            </div>
          </div>
        )}
      
    </div>
  );
};

export default Labs;