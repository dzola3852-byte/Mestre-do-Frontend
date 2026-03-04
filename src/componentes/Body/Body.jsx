import { ArrowRight, Calendar, Mail, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export function Body() {
  const [filtroAtivo, setFiltroAtivo] = useState('Tudo');

  // 1. Dados dos artigos atualizados com caminhos de imagem
  const artigos = [
    {
      id: 1,
      categoria: 'React',
      titulo: 'Arquitetura de Componentes Escaláveis no React 19',
      data: '15 Jan 2026',
      cor: 'text-[#9942f0] bg-purple-50',
      // Certifique-se que o caminho da imagem está correto na sua pasta public ou assets
      img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 2,
      categoria: 'CSS',
      titulo: 'CSS Grid Avançado: Criando Layouts Complexos sem Esforço',
      data: '12 Jan 2026',
      cor: 'text-blue-600 bg-blue-50',
      img: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 3,
      categoria: 'JavaScript',
      titulo: 'Domine o Event Loop e Performance em Aplicações JS',
      data: '10 Jan 2026',
      cor: 'text-amber-600 bg-amber-50',
      img: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?q=80&w=800&auto=format&fit=crop"
    }
  ];

  const artigosFiltrados = filtroAtivo === 'Tudo' 
    ? artigos 
    : artigos.filter(artigo => artigo.categoria === filtroAtivo);

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-10 pb-20">
      {/* Hero Section - Mantida igual */}
      <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 flex flex-col items-center text-center">
        {/* ... código decorativo anterior ... */}
        
        <div className="glass p-8 md:p-12 rounded-xl max-w-4xl border border-white/50 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-[#9942f0] "></div>
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#9942f0]/10 text-[#9942f0] text-xs font-bold tracking-wider mb-6 animate-pulse uppercase">
             Plataforma de Elite para devs Frontend
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 leading-[1.1] tracking-tight">
            Domine a Arte de Criar <span className="text-[#9942f0] ">Interfaces Épicas</span>
          </h1>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Aprenda as técnicas e ferramentas para criar interfaces épicas que se destacam no mercado.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <Link to="/Read" className="bg-[#9942f0] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#9942f0]/90 transition-all shadow-xl shadow-[#9942f0]/20 flex items-center justify-center gap-2 group active:scale-95">
                Começar agora <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/>
             </Link>
             <Link to="/Workshop" className="bg-white text-slate-700 px-8 py-4 rounded-xl font-bold border border-slate-200 hover:border-[#9942f0]/30 hover:bg-slate-50 transition-all flex items-center justify-center gap-2 active:scale-95">
                <PlayCircle size={20}/> Ver Workshop
             </Link>
          </div>
        </div>
      </section>

      {/* Seção de Artigos Atualizada */}
      <section className="py-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="text-left">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Artigos em Destaque</h2>
            <div className="flex flex-wrap gap-2">
              {['Tudo', 'React', 'CSS', 'JavaScript'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFiltroAtivo(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-bold transition-all active:scale-95 ${
                    filtroAtivo === cat 
                    ? 'bg-[#9942f0] text-white shadow-lg shadow-[#9942f0]/30' 
                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <Link to="/artigos" className="text-[#9942f0] font-bold flex items-center gap-2 hover:underline decoration-2 underline-offset-4">
             Ver todos os artigos <ArrowRight size={18}/>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {artigosFiltrados.map((artigo) => (
            <article key={artigo.id} className="group cursor-pointer">
              {/* CONTAINER DA IMAGEM */}
              <div className="relative h-64 rounded-2xl bg-slate-100 mb-6 overflow-hidden border border-slate-100 shadow-sm transition-all group-hover:shadow-xl group-hover:-translate-y-1">
                 {/* IMAGEM RENDERIZADA */}
                 <img 
                    src={artigo.img} 
                    alt={artigo.titulo}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                 />
                 <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                 <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm ${artigo.cor}`}>
                      {artigo.categoria}
                    </span>
                 </div>
              </div>

              <div className="flex items-center gap-3 text-slate-400 text-xs mb-3">
                 <Calendar size={14}/> <span>{artigo.data}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 leading-snug group-hover:text-[#9942f0] transition-colors">
                {artigo.titulo}
              </h3>
            </article>
          ))}
        </div>
      </section>

      {/* Newsletter - Mantida igual */}
      <section className="bg-slate-900 rounded-[2.5rem] p-8 md:p-16 text-center md:text-left overflow-hidden relative border border-white/5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#9942f0] opacity-10 blur-[120px] -mr-48 -mt-48"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">Mantenha-se Atualizado</h2>
            <p className="text-lg text-slate-400">
              Receba semanalmente as melhores novidades de frontend diretamente no seu email.
            </p>
          </div>
          <div className="flex-1 w-full max-w-md">
            <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
              <div className="flex-1 relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <Mail size={20}/>
                </span>
                <input
                  type="email"
                  placeholder="seu@email.com"
                  className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#9942f0]/50"
                />
              </div>
              <button className="bg-[#9942f0] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#9942f0]/90 transition-all shadow-lg active:scale-95">
                Assinar
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Body;