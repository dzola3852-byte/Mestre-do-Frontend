import React, { useState } from 'react';

export function Artigos() {
    const [filtro, setFiltro] = useState('Todas as Categorias');
    const [artigoAberto, setArtigoAberto] = useState(null);

    const todosArtigos = [
        {
            id: 1,
            titulo: "Dominando Composition: O segredo para componentes reutilizáveis",
            desc: "Descubra como os padrões de composição podem transformar a base do seu código React moderno e evitar o Prop Drilling.",
            conteudo: "A composição de componentes é um padrão onde você projeta componentes que podem conter outros componentes. No React, isso é feito usando a prop 'children'. Isso permite que você crie layouts flexíveis e evite passar dados por muitos níveis da árvore de componentes. Ao invés de passar 20 props para um componente pai tentar configurar um filho, você simplesmente passa o filho já configurado.",
            categoria: "React",
            leitura: "8 min",
            img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800",
            cor: "bg-purple-50 text-purple-600"
        },
        {
            id: 2,
            titulo: "Next.js 14: Server Actions e o fim do useEffect?",
            desc: "Explorando as novas APIs que permitem lidar com mutações de dados diretamente no servidor, reduzindo o JS no cliente.",
            conteudo: "Server Actions no Next.js 14 permitem que você defina funções assíncronas que rodam no servidor e podem ser chamadas diretamente de componentes cliente ou formulários. Isso simplifica drasticamente o gerenciamento de estado e chamadas de API, eliminando a necessidade de criar rotas de API separadas para operações simples de escrita no banco de dados.",
            categoria: "Performance",
            leitura: "10 min",
            img: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?q=80&w=800",
            cor: "bg-slate-900 text-white"
        },
        {
            id: 3,
            titulo: "Vite: Por que ele é o sucessor definitivo do Webpack?",
            desc: "Entenda como o uso de ES Modules nativos e esbuild transformou o tempo de inicialização de segundos para milissegundos.",
            conteudo: "O Vite mudou o jogo ao não empacotar todo o código durante o desenvolvimento. Ele serve módulos via ESM nativo, deixando o navegador fazer o trabalho pesado. Para produção, ele usa o Rollup, garantindo bundles otimizados. Se você ainda usa Create React App, está na hora de migrar.",
            categoria: "Ferramentas",
            leitura: "5 min",
            img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800", // Imagem corrigida
            cor: "bg-pink-50 text-pink-600"
        },
        {
            id: 4,
            titulo: "TypeScript 5.0: Decorators e Performance",
            desc: "As novidades da versão 5.0 que tornam o código mais limpo e a tipagem ainda mais poderosa para grandes projetos.",
            conteudo: "O TypeScript 5.0 trouxe melhorias significativas de performance e a implementação oficial dos Decorators. Além disso, as 'const type parameters' permitem capturar tipos literais de forma muito mais intuitiva, evitando o uso excessivo de 'as const'.",
            categoria: "JavaScript",
            leitura: "7 min",
            img: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=800",
            cor: "bg-blue-50 text-blue-700"
        },
        {
            id: 5,
            titulo: "Playwright: O futuro dos testes E2E",
            desc: "Esqueça a lentidão do Selenium. Aprenda como o Playwright oferece testes resilientes, rápidos e multi-browser.",
            conteudo: "Playwright permite testar em Chromium, Firefox e WebKit com uma única API. Com funcionalidades como auto-waiting e trace viewer, debugar testes que falham na CI tornou-se uma tarefa de minutos, não de horas.",
            categoria: "Ferramentas",
            leitura: "9 min",
            img: "https://images.unsplash.com/photo-1509966756634-9c23dd6e6815?q=80&w=800",
            cor: "bg-green-50 text-green-600"
        },
        {
            id: 6,
            titulo: "Arquitetura de Micro-frontends",
            desc: "Quando dividir sua aplicação em partes menores realmente vale a pena e quais as armadilhas comuns.",
            conteudo: "Micro-frontends não são para todos. Eles resolvem problemas de escalabilidade de times, mas trazem complexidade de infraestrutura. Exploramos aqui Module Federation e bibliotecas como Single-SPA para gerenciar essa fragmentação.",
            categoria: "Performance",
            leitura: "15 min",
            img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800",
            cor: "bg-orange-50 text-orange-600"
        },
        {
            id: 7,
            titulo: "Zustand vs Redux em 2026",
            desc: "A simplicidade venceu? Analisamos por que o gerenciamento de estado minimalista está ganhando o mercado.",
            conteudo: "Zustand oferece uma API baseada em hooks sem o boilerplate do Redux. Para a maioria das aplicações, menos é mais. Discutimos aqui quando o Redux Toolkit ainda faz sentido e quando o Zustand é a escolha óbvia.",
            categoria: "React",
            leitura: "6 min",
            img: "https://images.unsplash.com/photo-1550439062-609e1531270e?q=80&w=800",
            cor: "bg-indigo-50 text-indigo-600"
        },

        

{
    id: 8,
    titulo: "Acessibilidade (a11y): Além do leitor de tela",
    desc: "Como criar interfaces inclusivas usando ARIA labels, gerenciamento de foco e contraste de cores sem comprometer o design.",
    conteudo: "Acessibilidade não é apenas para pessoas com deficiência visual. Envolve navegação por teclado, estados de foco visíveis e semântica clara. Implementar padrões WAI-ARIA corretamente garante que sua aplicação seja utilizável por qualquer pessoa, em qualquer dispositivo ou situação.",
    categoria: "HTML",
    leitura: "12 min",
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=400",
    cor: "bg-orange-50 text-orange-700"
},
{
    id: 9,
    titulo: "CSS Container Queries: O fim das Media Queries?",
    desc: "Aprenda a criar componentes que se adaptam ao tamanho do seu container pai, não apenas à largura da tela do navegador.",
    conteudo: "Container Queries permitem que um componente 'saiba' quanto espaço ele tem disponível. Isso resolve o problema clássico de um card que fica ótimo na sidebar mas quebra no corpo principal. Com @container, a responsividade torna-se verdadeiramente modular e baseada no componente.",
    categoria: "CSS",
    leitura: "7 min",
    img: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?q=80&w=800",
    cor: "bg-cyan-50 text-cyan-700"
},
{
    id: 10,
    titulo: "Clean Architecture no Frontend",
    desc: "Como organizar pastas e lógica de negócio para que seu projeto React suporte anos de manutenção sem virar um legado impossível.",
    conteudo: "Separar a lógica de UI da lógica de negócio (Domain) é vital. Discutimos aqui o uso de Services, Repositories e Hooks customizados para isolar chamadas de API e transformações de dados, permitindo que você troque de biblioteca de UI ou de estado sem reescrever tudo.",
    categoria: "JavaScript",
    leitura: "14 min",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800",
    cor: "bg-slate-100 text-slate-800"
},
{
    id: 11,
    titulo: "React Scan vs React DevTools",
    desc: "A nova era de ferramentas de profiling que detectam renderizações desnecessárias automaticamente enquanto você desenvolve.",
    conteudo: "Ferramentas como o React Scan facilitam a visualização de 'zombies renders'. Analisamos como identificar gargalos de performance em listas complexas e como o uso correto de useMemo e useCallback pode (ou não) salvar sua aplicação de lentidões.",
    categoria: "Performance",
    leitura: "5 min",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800",
    cor: "bg-emerald-50 text-emerald-700"
},
{
    id: 12,
    titulo: "Storybook 8: Documentação viva",
    desc: "Por que o Storybook se tornou a peça central na comunicação entre Designers e Desenvolvedores em Design Systems.",
    conteudo: "O Storybook 8 trouxe melhorias de velocidade e suporte nativo para novas bibliotecas de estilo. Ele permite testar estados de erro, carregamento e interações de componentes isoladamente, servindo como uma documentação técnica automatizada e visual.",
    categoria: "Ferramentas",
    leitura: "10 min",
    img: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=800",
    cor: "bg-rose-50 text-rose-700"
}
    ];

    const categorias = ['Todas as Categorias', 'React', 'CSS', 'JavaScript', 'HTML', 'Performance', 'Ferramentas'];

    const artigosFiltrados = filtro === 'Todas as Categorias' 
        ? todosArtigos 
        : todosArtigos.filter(art => art.categoria === filtro);

    const handleCopyLink = (id) => {
        const url = `${window.location.origin}/artigos/${id}`;
        navigator.clipboard.writeText(url);
        alert("Link do artigo copiado para a área de transferência!");
    };

    return (
        <div className="min-h-screen bg-[#fcfcfd] relative overflow-x-hidden font-sans selection:bg-purple-100 pb-20">
            <div className="absolute inset-0 z-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#9942f0 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
            
            <main className="relative z-10 max-w-7xl mx-auto px-6 py-16">
                
                <header className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
                    <div className="max-w-2xl">
                        <span className="inline-block px-4 py-1.5 mb-4 text-[10px] font-black tracking-widest text-purple-600 uppercase bg-purple-50 rounded-full border border-purple-100">
                            Mestre do Frontend Hub
                        </span>
                        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tighter">
                            Artigos & <span className="text-purple-600">Insights</span>
                        </h1>
                    </div>

                    <div className="relative w-full md:w-72 group">
                        <label className="text-[10px] font-bold text-slate-400 uppercase mb-2 block ml-2 group-hover:text-purple-500 transition-colors">Filtrar Categoria</label>
                        <select 
                            value={filtro}
                            onChange={(e) => setFiltro(e.target.value)}
                            className="w-full bg-white border-2 border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold text-slate-700 appearance-none cursor-pointer focus:border-purple-500 transition-all shadow-sm hover:shadow-md outline-none"
                        >
                            {categorias.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                        <div className="absolute right-6 bottom-5 pointer-events-none text-purple-600">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        </div>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    
                    {/* Artigo Principal */}
                    {artigosFiltrados.length > 0 && (
                        <article className="md:col-span-8 group relative overflow-hidden rounded-[3rem] bg-slate-900 h-125 shadow-2xl border border-white/10">
                            <img src={artigosFiltrados[0].img} className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-1000" alt="Featured" />
                            <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-900/40 to-transparent"></div>
                            <div className="absolute bottom-0 p-12 w-full">
                                <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${artigosFiltrados[0].cor}`}>
                                    {artigosFiltrados[0].categoria}
                                </span>
                                <h2 className="text-4xl md:text-5xl font-bold text-white mt-6 mb-4 leading-tight">{artigosFiltrados[0].titulo}</h2>
                                <p className="text-slate-300 text-lg max-w-xl mb-8 line-clamp-2">{artigosFiltrados[0].desc}</p>
                                <div className="flex gap-4">
                                    <button onClick={() => setArtigoAberto(artigosFiltrados[0])} className="px-8 py-4 bg-purple-600 text-white rounded-2xl font-bold hover:bg-purple-700 transition-all transform active:scale-95 shadow-xl shadow-purple-500/20">
                                        Ler agora
                                    </button>
                                    <button onClick={() => handleCopyLink(artigosFiltrados[0].id)} className="p-4 bg-white/10 backdrop-blur-md text-white rounded-2xl border border-white/20 hover:bg-white/20 transition-all active:scale-90">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                    </button>
                                </div>
                            </div>
                        </article>
                    )}

                    {/* Sidebar Artigos */}
                    <div className="md:col-span-4 flex flex-col gap-6">
                        {artigosFiltrados.slice(1, 3).map((art) => (
                            <article key={art.id} onClick={() => setArtigoAberto(art)} className="cursor-pointer bg-white border border-slate-100 p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-24 h-24 bg-purple-50 rounded-bl-full translate-x-12 -translate-y-12 group-hover:translate-x-8 group-hover:-translate-y-8 transition-transform opacity-50"></div>
                                <span className={`inline-block px-3 py-1 rounded-lg text-[9px] font-black uppercase mb-4 ${art.cor}`}>{art.categoria}</span>
                                <h3 className="text-xl font-bold text-slate-800 mb-6 group-hover:text-purple-600 transition-colors">{art.titulo}</h3>
                                <div className="flex justify-between items-center pt-6 border-t border-slate-50">
                                    <span className="text-xs text-slate-400 font-bold uppercase tracking-tighter">{art.leitura} leitura</span>
                                    <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-purple-600 group-hover:text-white transition-all">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>

                    {/* Outros Artigos */}
                    <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                        {artigosFiltrados.slice(3).map((art) => (
                            <article key={art.id} className="bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden flex flex-col group hover:shadow-2xl transition-all duration-500">
                                <div className="h-56 overflow-hidden relative">
                                    <img src={art.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={art.titulo} />
                                    <div className="absolute top-4 left-4">
                                        <span className={`text-[9px] font-black px-3 py-1.5 rounded-full shadow-lg ${art.cor}`}>{art.categoria}</span>
                                    </div>
                                </div>
                                <div className="p-8 flex flex-col flex-1">
                                    <h4 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-purple-600 transition-colors">{art.titulo}</h4>
                                    <p className="text-sm text-slate-500 line-clamp-3 mb-8 leading-relaxed flex-1">{art.desc}</p>
                                    <button onClick={() => setArtigoAberto(art)} className="w-full py-4 text-sm font-black text-purple-600 border-2 border-purple-50 rounded-2xl hover:bg-purple-600 hover:text-white transition-all flex items-center justify-center gap-2 group/btn">
                                        Explorar Conteúdo 
                                        <svg className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 8l4 4m0 0l-4 4m4-4H3" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                {/* Empty State */}
                {artigosFiltrados.length === 0 && (
                    <div className="py-32 text-center">
                        <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-dashed border-slate-200">
                            <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" strokeWidth="2" strokeLinecap="round"/></svg>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-800">Nenhum insight encontrado</h3>
                        <p className="text-slate-500 max-w-xs mx-auto mt-2">Parece que ainda não temos artigos para a categoria <b>{filtro}</b>.</p>
                        <button onClick={() => setFiltro('Todas as Categorias')} className="mt-8 px-6 py-2 bg-purple-50 text-purple-600 rounded-full font-bold hover:bg-purple-100 transition-all">Ver todos os artigos</button>
                    </div>
                )}
            </main>

            {/* Modal de Leitura */}
            {artigoAberto && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
                    <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={() => setArtigoAberto(null)}></div>
                    <div className="relative bg-white w-full max-w-4xl rounded-[3rem] overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
                        <div className="relative h-64 md:h-80 shrink-0">
                            <img src={artigoAberto.img} className="w-full h-full object-cover" alt="" />
                            <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent"></div>
                            <button onClick={() => setArtigoAberto(null)} className="absolute top-6 right-6 w-12 h-12 bg-white/20 backdrop-blur-xl text-white rounded-full flex items-center justify-center hover:bg-red-500 hover:scale-110 transition-all z-10">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                            </button>
                            <div className="absolute bottom-8 left-12 right-12">
                                <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase ${artigoAberto.cor}`}>{artigoAberto.categoria}</span>
                                <h2 className="text-3xl md:text-4xl font-black text-white mt-4">{artigoAberto.titulo}</h2>
                            </div>
                        </div>
                        <div className="p-8 md:p-12 overflow-y-auto custom-scrollbar">
                            <div className="flex items-center gap-6 mb-10 pb-8 border-b border-slate-100">
                                <div className="flex -space-x-2">
                                    <div className="w-10 h-10 rounded-full border-2 border-white bg-purple-600 flex items-center justify-center text-white text-xs font-bold">MF</div>
                                </div>
                                <div className="text-sm">
                                    <p className="font-bold text-slate-900">Equipe Mestre do Frontend</p>
                                    <p className="text-slate-400">Publicado em • Março, 2026</p>
                                </div>
                                <div className="ml-auto text-xs font-bold text-purple-600 bg-purple-50 px-3 py-1 rounded-full uppercase">
                                    {artigoAberto.leitura} de leitura
                                </div>
                            </div>
                            <p className="text-slate-600 leading-relaxed text-lg mb-6 first-letter:text-5xl first-letter:font-bold first-letter:text-purple-600 first-letter:mr-3 first-letter:float-left">
                                {artigoAberto.conteudo}
                            </p>
                            <div className="bg-slate-50 p-6 rounded-2xl border-l-4 border-purple-500 italic text-slate-700 mb-8">
                                "O aprendizado contínuo no ecossistema frontend não é uma escolha, é a base para criar interfaces que realmente impactam usuários."
                            </div>
                            <p className="text-slate-600 leading-relaxed text-lg">
                                Esperamos que este artigo tenha ajudado a esclarecer conceitos importantes. Continue explorando nosso Knowledge Base para mais conteúdos profundos sobre as ferramentas que moldam o desenvolvimento moderno.
                            </p>
                        </div>
                        <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end shrink-0">
                            <button onClick={() => setArtigoAberto(null)} className="px-10 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-purple-600 transition-all active:scale-95">
                                Finalizar Leitura
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Artigos;