import React, { useState } from 'react';

const Projetos = () => {
  const [showMore, setShowMore] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

 const listaProjetos = [
    {
      id: 1,
      titulo: "Nexus Analytics",
      descricao: "Dashboard complexo para visualização de dados em tempo real, focado em performance e acessibilidade extrema.",
      detalhes: "Este projeto utiliza WebSockets para atualizações em tempo real e uma arquitetura de micro-frontends.",
      tag: "Case Study",
      
      imagem: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
      techs: ["React", "Tailwind", "Chart.js"],
      repo: "https://github.com/creative-tim-official/argon-dashboard-react"
    },
   {
      id: 2,
      titulo: "Lumina Design System",
      descricao: "Uma biblioteca de componentes agnóstica a framework com foco em micro-interações fluidas.",
      detalhes: "Documentado com Storybook, este sistema de design utiliza CSS Variables e Framer Motion.",
      tag: "Open Source",
    
      imagem: "https://loremflickr.com/800/600/ui,ux,interface?lock=25",
      techs: ["TypeScript", "Storybook", "Framer Motion"],
      repo: "https://github.com/storybookjs/storybook"
    },
    {
      id: 3,
      titulo: "Calculadora Moderna",
      descricao: "Projeto fundamental para iniciantes praticarem manipulação de DOM e lógica de operadores.",
      detalhes: "Uma calculadora que suporta operações encadeadas e modo escuro automático.",
      tag: "Iniciante",

      imagem: "https://loremflickr.com/800/600/calculator,math?lock=3",
      techs: ["HTML5", "CSS3", "JavaScript"],
      repo: "https://github.com/ahmed0saber/Calculator-JavaScript"
    }
  ];
  const projetosExtras = Array.from({ length: 60 }).map((_, i) => {
  const level = i < 20 ? "Iniciante" : i < 45 ? "Intermediário" : "Avançado";
  const techsList = [["HTML", "CSS"], ["React", "Vite"], ["Next.js", "TypeScript"]];
  const currentTechs = techsList[i % techsList.length];

  const substantivos = ["Portal", "Sistema", "App", "Dashboard", "Interface", "Hub", "Gerenciador"];
  const temas = ["Sustentável", "Cripto", "E-commerce", "Saúde", "Finanças", "Social", "Fitness"];
  const sufixos = ["Pro", "Cloud", "Nexus", "Flow", "Sync"];

  const temaAtual = temas[(i + 2) % temas.length];
  const tituloCriativo = `${substantivos[i % substantivos.length]} ${temaAtual} ${sufixos[i % sufixos.length]}`;

  // Mapeamento de palavras-chave em INGLÊS para o buscador encontrar as imagens certas
  const keywords = {
    "Sustentável": "nature,green",
    "Cripto": "bitcoin,crypto",
    "E-commerce": "shopping,store",
    "Saúde": "hospital,medical",
    "Finanças": "finance,chart",
    "Social": "smartphone,app",
    "Fitness": "gym,fitness"
  };

  const termoBusca = keywords[temaAtual] || "technology";

  return {
    id: i + 7,
    titulo: tituloCriativo,
    descricao: `Exploração prática de ${currentTechs[0]} focado em arquitetura nível ${level}.`,
    detalhes: `Este laboratório aprofunda o domínio em ${currentTechs.join(" e ")}, aplicando padrões de nível ${level.toLowerCase()}.`,
    tag: level,
    
    imagem: `https://loremflickr.com/400/250/${termoBusca}?lock=${i}`,
    techs: currentTechs,
    repo: "https://github.com/"
  };
});

  return (
    <div className="min-h-screen w-full bg-[#fcfcfd] relative overflow-x-hidden font-sans">
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-20">
        <header className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 mb-4 text-[10px] font-bold tracking-[0.2em] text-purple-600 uppercase bg-purple-50 rounded-full border border-purple-100">Portfolio</span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-slate-900 tracking-tight">Projetos em Destaque</h1>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {listaProjetos.map((projeto) => (
            <ProjectCard key={projeto.id} projeto={projeto} onOpen={() => setSelectedProject(projeto)} />
          ))}
        </section>

        {showMore && (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 animate-in fade-in slide-in-from-bottom-10 duration-700">
            {projetosExtras.map((projeto) => (
              <ProjectCard key={projeto.id} projeto={projeto} onOpen={() => setSelectedProject(projeto)} />
            ))}
          </section>
        )}

        <div className="flex justify-center mt-20">
          <button onClick={() => setShowMore(!showMore)} className="group flex items-center gap-3 px-8 py-4 bg-white text-slate-800 border border-slate-200 rounded-2xl font-bold shadow-sm hover:bg-slate-50 transition-all">
            {showMore ? "Recolher Projetos" : "Ver mais projetos"}
            <svg className={`w-5 h-5 text-purple-600 transition-transform ${showMore ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </main>

      {selectedProject && <ProjectModal projeto={selectedProject} onClose={() => setSelectedProject(null)} />}
    </div>
  );
};

// Componentes Auxiliares (Modal e Card) mantidos conforme seu padrão
const ProjectModal = ({ projeto, onClose }) => (
  <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
    <div className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95">
      <div className="relative h-64 overflow-hidden">
        <img src={projeto.imagem} alt={projeto.titulo} className="w-full h-full object-cover" />
        <button onClick={onClose} className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white p-2 rounded-full transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>
      <div className="p-8">
        <span className="px-3 py-1 bg-purple-50 text-purple-600 text-[10px] font-black uppercase rounded-full border border-purple-100">{projeto.tag}</span>
        <h2 className="text-3xl font-bold text-slate-900 mt-4 mb-4">{projeto.titulo}</h2>
        <p className="text-slate-600 leading-relaxed mb-8">{projeto.detalhes || projeto.descricao}</p>
        <a href={projeto.repo} target="_blank" rel="noreferrer" className="w-full flex items-center justify-center gap-2 py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors">
          Ver Repositório no GitHub
        </a>
      </div>
    </div>
  </div>
);

const ProjectCard = ({ projeto, onOpen }) => (
  <article className="bg-white/70 backdrop-blur-md border border-white/40 rounded-[2.5rem] overflow-hidden flex flex-col hover:shadow-2xl transition-all group">
    <div className="relative h-52 overflow-hidden bg-slate-200">
      <img alt={projeto.titulo} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={projeto.imagem} />
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[9px] font-black uppercase text-slate-700 tracking-wider">
        {projeto.tag}
      </div>
    </div>
    <div className="p-8 flex-1 flex flex-col">
      <h3 className="text-xl font-bold text-slate-800 mb-3">{projeto.titulo}</h3>
      <p className="text-sm text-slate-500 leading-relaxed mb-8 flex-1">{projeto.descricao}</p>
      
      <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-100">
        <button onClick={onOpen} className="text-purple-600 font-bold text-sm flex items-center gap-2 hover:text-purple-800 transition-colors">
          Ver Detalhes
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 8l4 4m0 0l-4 4m4-4H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>
        </button>
        <a href={projeto.repo} target="_blank" rel="noreferrer" className="p-2 bg-slate-50 text-slate-400 hover:text-slate-900 rounded-lg transition-all border border-transparent hover:border-slate-200">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
        </a>
      </div>
    </div>
  </article>
);

export default Projetos;