import React, { useState } from 'react';

export function Workshop() {
  const [selectedWorkshop, setSelectedWorkshop] = useState(null);
  const [step, setStep] = useState(1); // 1: Detalhes, 2: Inscrição, 3: Cartão

  const workshopsData = [
    { id: 1, titulo: "React Advanced Mastery", nivel: "Avançado", cor: "purple", preco: "R$ 297", desc: "Hooks customizados e Performance.", detalhe: "Foco em renderização e arquitetura escalável.", imagem: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80" },
    { id: 2, titulo: "Next.js 14 Fullstack", nivel: "Intermediário", cor: "blue", preco: "R$ 347", desc: "Server Actions e App Router.", detalhe: "Construa apps modernos com SSR e SEO otimizado.", imagem: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?w=800&q=80" },
    { id: 3, titulo: "Modern CSS Architecture", nivel: "Iniciante", cor: "pink", preco: "R$ 197", desc: "Grid, Flexbox e Subgrid.", detalhe: "Layouts responsivos sem bibliotecas externas.", imagem: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&q=80" },
    { id: 4, titulo: "TypeScript for Pro", nivel: "Avançado", cor: "indigo", preco: "R$ 257", desc: "Genéricos e Inferência.", detalhe: "Segurança de tipo em larga escala.", imagem: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80" },
    { id: 5, titulo: "Node.js & Clean Arch", nivel: "Avançado", cor: "green", preco: "R$ 397", desc: "Arquitetura Limpa e TDD.", detalhe: "Backends robustos e testáveis.", imagem: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80" },
    { id: 6, titulo: "GraphQL Mastery", nivel: "Intermediário", cor: "magenta", preco: "R$ 287", desc: "Apollo e Query Efficiency.", detalhe: "Consuma APIs de forma inteligente.", imagem: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80" },
    { id: 7, titulo: "Testing with Cypress", nivel: "Intermediário", cor: "cyan", preco: "R$ 227", desc: "E2E Testing Moderno.", detalhe: "Garanta a qualidade total do seu fluxo.", imagem: "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?w=800&q=80" },
    { id: 8, titulo: "Mobile with Expo", nivel: "Iniciante", cor: "yellow", preco: "R$ 317", desc: "React Native Simplificado.", detalhe: "Apps nativos para iOS e Android.", imagem: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80" },
    { id: 9, titulo: "Cloud Fundamentals", nivel: "Iniciante", cor: "slate", preco: "R$ 247", desc: "AWS, Docker e Deploy.", detalhe: "Coloque seus projetos no mundo real.", imagem: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80" },
  ];

  const handleClose = () => {
    setSelectedWorkshop(null);
    setStep(1);
  };

  return (
    <div className="min-h-screen w-full bg-[#fcfcfd] relative font-sans overflow-hidden">
      {/* BOKEH BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-120 h-120 bg-purple-100/40 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-100 h-100 bg-blue-100/40 rounded-full blur-[120px]"></div>
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-black text-slate-900 mb-12 text-center tracking-tight">Cursos & Workshops</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {workshopsData.map((item) => (
            <article key={item.id} className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all group flex flex-col">
              <div className="h-48 overflow-hidden relative">
                <img src={item.imagem} alt={item.titulo} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className={`absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase text-${item.cor}-600 shadow-sm`}>
                  {item.nivel}
                </div>
              </div>
              
              <div className="p-8 flex flex-col grow">
                <h3 className="text-xl font-bold mb-2 text-slate-800">{item.titulo}</h3>
                <p className="text-slate-500 text-sm mb-6 grow">{item.desc}</p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
                  <span className="text-xl font-black text-slate-900">{item.preco}</span>
                  <button 
                    onClick={() => setSelectedWorkshop(item)}
                    className={`px-6 py-3 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-${item.cor}-600 transition-colors shadow-lg shadow-slate-200`}
                  >
                    Matricular
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      {/* MODAL CHECKOUT */}
      {selectedWorkshop && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-all">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl animate-in zoom-in-95">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold tracking-tight">Checkout</h2>
              <button onClick={handleClose} className="p-2 bg-slate-50 rounded-full hover:bg-slate-100 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </div>

            {/* STATUS BAR */}
            <div className="flex gap-2 mb-8">
              {[1, 2, 3].map(i => (
                <div key={i} className={`h-1.5 flex-1 rounded-full ${step >= i ? `bg-${selectedWorkshop.cor}-500` : 'bg-slate-100'}`} />
              ))}
            </div>

            {step === 1 && (
              <div className="animate-in slide-in-from-right-4">
                <div className="mb-6 rounded-2xl overflow-hidden h-32">
                   <img src={selectedWorkshop.imagem} className="w-full h-full object-cover" alt="" />
                </div>
                <p className="text-slate-600 mb-6 leading-relaxed">{selectedWorkshop.detalhe}</p>
                <button onClick={() => setStep(2)} className={`w-full py-4 bg-${selectedWorkshop.cor}-600 text-white rounded-2xl font-bold shadow-lg shadow-${selectedWorkshop.cor}-100`}>
                  Continuar para Cadastro
                </button>
              </div>
            )}

            {step === 2 && (
              <form className="space-y-4 animate-in slide-in-from-right-4" onSubmit={(e) => { e.preventDefault(); setStep(3); }}>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase text-slate-400 ml-2">Dados Pessoais</label>
                  <input type="text" placeholder="Nome Completo" className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-slate-200 outline-none" required />
                  <input type="email" placeholder="Seu melhor e-mail" className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-slate-200 outline-none" required />
                </div>
                <button type="submit" className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold">Ir para Pagamento</button>
                <button type="button" onClick={() => setStep(1)} className="w-full text-sm text-slate-400">Voltar</button>
              </form>
            )}

            {step === 3 && (
              <form className="space-y-4 animate-in slide-in-from-right-4" onSubmit={(e) => { e.preventDefault(); alert("Pagamento Processado!"); handleClose(); }}>
                <div className="space-y-4">
                  <label className="text-[10px] font-bold uppercase text-slate-400 ml-2">Dados do Cartão</label>
                  <div className="relative">
                    <input type="text" placeholder="0000 0000 0000 0000" maxLength="19" className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-slate-200 outline-none" required />
                    <div className="absolute right-4 top-4 flex gap-1">
                      <div className="w-6 h-4 bg-slate-200 rounded-sm"></div>
                      <div className="w-6 h-4 bg-slate-300 rounded-sm"></div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <input type="text" placeholder="MM/AA" maxLength="5" className="flex-1 p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-slate-200 outline-none" required />
                    <input type="text" placeholder="CVV" maxLength="3" className="w-24 p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-slate-200 outline-none" required />
                  </div>
                </div>
                <button type="submit" className="w-full py-4 bg-green-600 text-white rounded-2xl font-bold shadow-lg shadow-green-100">
                  Pagar {selectedWorkshop.preco}
                </button>
                <button type="button" onClick={() => setStep(2)} className="w-full text-sm text-slate-400">Voltar para cadastro</button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Workshop;