import React, { useState } from 'react';

export function Read() {
  const [showMore, setShowMore] = useState(false);
  const [selected, setSelected] = useState(null);

  // 1. FERRAMENTAS PRINCIPAIS (Ícone do Next.js atualizado)
  const ferramentasPrincipais = [
    { id: 1, icon: "html5-plain", titulo: "HTML5", categoria: "Linguagem", desc: "A base estrutural da web moderna.", detalhe: "Domine tags semânticas, acessibilidade (ARIA) e SEO básico.", link: "https://developer.mozilla.org/pt-BR/docs/Web/HTML" },
    { id: 2, icon: "css3-plain", titulo: "CSS3", categoria: "Estilização", desc: "Responsável pelo design e layout.", detalhe: "Foco em Flexbox, Grid, Variáveis CSS e animações.", link: "https://developer.mozilla.org/pt-BR/docs/Web/CSS" },
    { id: 3, icon: "javascript-plain", titulo: "JavaScript", categoria: "Linguagem", desc: "A inteligência e interatividade do front-end.", detalhe: "Aprenda ES6+, manipulação de DOM, Promises e Async/Await.", link: "https://developer.mozilla.org/pt-BR/docs/Web/JavaScript" },
    { id: 4, icon: "react-original", titulo: "React.js", categoria: "Framework", desc: "A biblioteca mais popular do mercado.", detalhe: "Focada em componentes e gerenciamento de estado (Hooks, Context API).", link: "https://react.dev" },
    { id: 5, icon: "nextjs-plain", titulo: "Next.js", categoria: "Framework", desc: "O framework React para produção.", detalhe: "Foco em renderização no servidor (SSR), geração estática (SSG) e rotas API.", link: "https://nextjs.org/docs" },
    { id: 6, icon: "tailwindcss-plain", titulo: "Tailwind CSS", categoria: "CSS", desc: "Framework utilitário para design rápido.", detalhe: "Estilização direta no HTML com classes utilitárias e alta customização.", link: "https://tailwindcss.com/docs" },
    { id: 7, icon: "typescript-plain", titulo: "TypeScript", categoria: "Linguagem", desc: "JavaScript com superpoderes de tipagem.", detalhe: "Reduz bugs e melhora a manutenção do código com tipagem estática.", link: "https://www.typescriptlang.org/docs/" },
    { id: 8, icon: "vuejs-plain", titulo: "Vue.js", categoria: "Framework", desc: "Framework progressivo e versátil.", detalhe: "Famoso pela curva de aprendizado suave e excelente reatividade.", link: "https://vuejs.org/guide/introduction.html" },
    { id: 9, icon: "angularjs-plain", titulo: "Angular", categoria: "Framework", desc: "Plataforma robusta do Google.", detalhe: "Solução completa com injeção de dependência e arquitetura escalável.", link: "https://angular.io/docs" },
    { id: 10, icon: "sass-original", titulo: "SASS", categoria: "CSS", desc: "Pré-processador CSS poderoso.", detalhe: "Permite usar variáveis, funções e aninhamento para organizar seu estilo.", link: "https://sass-lang.com/documentation/" },
  ];

  const ferramentasExtras = [
    { id: 11, icon: "vite-original", titulo: "Vite", categoria: "Build Tool", desc: "O substituto ultra-rápido do Webpack.", detalhe: "Documentação oficial para domínio de Vite.", link: "https://vitejs.dev/" },
    { id: 12, icon: "figma-plain", titulo: "Figma", categoria: "Design", desc: "Ferramenta colaborativa para UI/UX design.", detalhe: "Documentação oficial para domínio de Figma.", link: "https://help.figma.com/hc/en-us" },
    { id: 13, icon: "storybook-plain", titulo: "Storybook", categoria: "Documentação", desc: "Ambiente isolado para testar componentes UI.", detalhe: "Documentação oficial para domínio de Storybook.", link: "https://storybook.js.org/docs" },
    { id: 14, icon: "graphql-plain", titulo: "GraphQL", categoria: "API", desc: "Linguagem de consulta para APIs eficiente.", detalhe: "Documentação oficial para domínio de GraphQL.", link: "https://graphql.org/learn/" },
    { id: 15, icon: "firebase-plain", titulo: "Firebase", categoria: "Backend", desc: "Plataforma do Google para apps em tempo real.", detalhe: "Documentação oficial para domínio de Firebase.", link: "https://firebase.google.com/docs" },
    { id: 16, icon: "supabase-plain", titulo: "Supabase", categoria: "Backend", desc: "Alternativa open-source ao Firebase.", detalhe: "Documentação oficial para domínio de Supabase.", link: "https://supabase.com/docs" },
    { id: 17, icon: "jest-plain", titulo: "Jest", categoria: "Testes", desc: "Framework de testes JavaScript simples.", detalhe: "Documentação oficial para domínio de Jest.", link: "https://jestjs.io/docs/getting-started" },
    { id: 18, icon: "playwright-plain", titulo: "Playwright", categoria: "Testes", desc: "Testes E2E para browsers modernos.", detalhe: "Documentação oficial para domínio de Playwright.", link: "https://playwright.dev/docs/intro" },
    { id: 19, icon: "vscode-plain", titulo: "VS Code", categoria: "Editor", desc: "O editor preferido dos devs.", detalhe: "Documentação oficial para domínio de VS Code.", link: "https://code.visualstudio.com/docs" },
    { id: 20, icon: "threejs-original", titulo: "Three.js", categoria: "3D", desc: "Gráficos 3D no navegador.", detalhe: "Documentação oficial para domínio de Three.js.", link: "https://threejs.org/docs/" }
  ];

  const listaUnica = [...ferramentasPrincipais, ...ferramentasExtras];

  return (
    <div className="min-h-screen w-full bg-[#fcfcfd] relative font-sans text-slate-900">
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css" />
      
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-black text-slate-900 mb-12 text-center tracking-tight">Ferramentas do Frontend</h2>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {(showMore ? listaUnica : listaUnica.slice(0, 6)).map((tool) => (
            <div key={tool.id} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="mb-6 block">
                <i className={`devicon-${tool.icon} colored text-5xl`}></i>
              </div>
              <h3 className="text-xl font-bold mb-2">{tool.titulo}</h3>
              <p className="text-slate-500 text-sm mb-6">{tool.desc}</p>
              <button 
                onClick={() => setSelected(tool)}
                className="text-purple-600 font-bold text-sm flex items-center gap-2 hover:underline"
              >
                Ver Documentação
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          ))}
        </section>

        <div className="mt-12 flex justify-center">
            <button 
              onClick={() => setShowMore(!showMore)} 
              className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors shadow-lg"
            >
                {showMore ? "Mostrar Menos" : "Ver Todas as Ferramentas"}
            </button>
        </div>
      </main>

      {/* MODAL */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-all">
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] p-10 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center gap-4 mb-6">
              <i className={`devicon-${selected.icon} colored text-5xl`}></i>
              <h2 className="text-2xl font-bold">{selected.titulo}</h2>
            </div>
            <p className="text-slate-600 mb-8 leading-relaxed">{selected.detalhe}</p>
            <div className="flex flex-col gap-3">
                <a 
                  href={selected.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-purple-600 text-white text-center rounded-2xl font-bold hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
                >
                  Ir para Documentação Oficial
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
                <button onClick={() => setSelected(null)} className="w-full py-4 text-slate-400 font-medium hover:text-slate-600 transition-colors">
                  Fechar
                </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Read;