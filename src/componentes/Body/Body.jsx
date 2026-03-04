import { ArrowRight, Calendar, Mail, Play, PlayCircle } from 'lucide-react';
import React from 'react';


export function Body() {
  return (
    <main className="max-w-7xl mx-auto px-4 md:px-10 pb-20">
      {/* Hero Section */}
      <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 flex flex-col items-center text-center">
        {/* Decorative Code Snippets */}
        <div className="absolute top-10 left-0 opacity-20 hidden lg:block code-float text-[#9942f0] -rotate-12">
          <pre>
            <code>
              {`const animate = () => {
  requestAnimationFrame(draw);
}`}
            </code>
          </pre>
        </div>
        <div className="absolute bottom-10 right-0 opacity-20 hidden lg:block code-float text-blue-500 rotate-[8deg]">
          <pre>
            <code>
              {`.hero-card {
  backdrop-filter: blur(12px);
  display: flex;
}`}
            </code>
          </pre>
        </div>
        {/* Glass Card */}
        <div className="glass p-8 md:p-12 rounded-xl max-w-4xl border border-white/50 shadow-2xl relative overflow-hidden">
          {/* Top Gradient */}
          <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-[#9942f0] to-transparent"></div>
          
          {/* Badge */}
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold uppercase tracking-widest bg-[#9942f0]/10 text-[#9942f0] rounded-full">
            Bem-vindo ao Futuro da Web
          </span>
          
          {/* Title */}
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 leading-tight mb-6">
            Mestre do <span className="bg-clip-text text-transparent bg-linear-to-r from-[#9942f0] to-blue-600">Frontend</span>
          </h2>
          
          {/* Description */}
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed mb-10">
            Explorando a arte de criar interfaces incríveis com React, CSS moderno e UX de alto nível. Um espaço para desenvolvedores que buscam a excelência visual e técnica.
          </p>
          
          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 cursor-pointer bg-[#9942f0] text-white rounded-xl font-bold text-lg shadow-xl shadow-[#c892ff] /2050 hover:-translate-y-1 transition-all">
              Começar a Ler
            </button>
            <button className="w-full sm:w-auto px-8 py-4 glass cursor-pointer text-slate-700 border-slate-400 rounded-xl font-bold text-lg  shadow-xl shadow-slate-300 hover:bg-white  hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">
                <PlayCircle className='text-black'/>
              </span>
              Ver Workshops
            </button>
          </div>
        </div>
      </section>

      {/* Featured Articles Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div>
          <h3 className="text-3xl font-bold text-slate-900 mb-2">Artigos em Destaque</h3>
          <p className="text-slate-500">As últimas tendências e guias técnicos selecionados para você.</p>
        </div>
        {/* Tags Scroll */}
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          <span className="px-4 py-2 rounded-lg bg-[#9942f0] text-white text-sm font-semibold whitespace-nowrap cursor-pointer">Tudo</span>
          <span className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-slate-600 text-sm font-semibold whitespace-nowrap hover:border-[#9942f0]/40 transition-colors cursor-pointer">React</span>
          <span className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-slate-600 text-sm font-semibold whitespace-nowrap hover:border-[#9942f0]/40 transition-colors cursor-pointer">CSS Art</span>
          <span className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-slate-600 text-sm font-semibold whitespace-nowrap hover:border-[#9942f0]/40 transition-colors cursor-pointer">UX Design</span>
          <span className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-slate-600 text-sm font-semibold whitespace-nowrap hover:border-[#9942f0]/40 transition-colors cursor-pointer">Performance</span>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Artigo 1 */}
        <article className="group bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:border-[#0b080e]/20 transition-all">
          <div className="aspect-video overflow-hidden relative">
            <img
              alt="Retro computer aesthetic"
              src="src/assets/c842ccd4-103f-4b39-955f-38e09d556e03.jpeg"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-[#0b080e]/90 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded">CSS ART</span>
            </div>
          </div>
          <div className="p-6">
            {/* Metadata */}
            <div className="flex items-center gap-2 text-slate-400 text-xs mb-3 font-medium">
              <span className="material-symbols-outlined text-sm"> <Calendar/></span>
              <span>12 de Out, 2023</span>
              <span className="mx-1">•</span>
              <span>8 min de leitura</span>
            </div>
            {/* Título */}
            <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#0b080e] transition-colors">
              Mastering CSS Grid: Além do Básico com Layouts Complexos
            </h4>
            {/* Resumo */}
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              Aprenda como criar layouts de revistas e dashboards ultra-responsivos utilizando apenas propriedades nativas do CSS...
            </p>
            {/* Autor e Link */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full bg-slate-200"
                  style={{
                    backgroundImage:
                      "url('src/assets/c842ccd4-103f-4b39-955f-38e09d556e03.jpeg')",
                    backgroundSize: 'cover',
                  }}
                />
                <span className="text-xs font-bold text-slate-700">André Santos</span>
              </div>
              <span className="material-symbols-outlined text-[#0b080e] group-hover:translate-x-1 transition-transform"><ArrowRight className = "cursor-pointer"/></span>
            </div>
          </div>
        </article>

        {/* Artigo 2 */}
        <article className="group bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:border-[#0b080e]/20 transition-all">
          <div className="aspect-video overflow-hidden relative">
            <img
              alt="React framework logo"
              src="src/assets/c842ccd4-103f-4b39-955f-38e09d556e03.jpeg"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-blue-600/90 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded">REACT</span>
            </div>
          </div>
          <div className="p-6">
            {/* Metadata */}
            <div className="flex items-center gap-2 text-slate-400 text-xs mb-3 font-medium">
              <span className="material-symbols-outlined text-sm"> <Calendar/></span>
              <span>08 de Out, 2023</span>
              <span className="mx-1">•</span>
              <span>12 min de leitura</span>
            </div>
            {/* Título */}
            <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#0b080e] transition-colors">
              O Futuro do React Server Components (RSC)
            </h4>
            {/* Resumo */}
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              Um mergulho profundo na nova geração do React. Entenda como o RSC está mudando a forma como pensamos em performance...
            </p>
            {/* Autor e Link */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full bg-slate-200"
                  style={{
                    backgroundImage:
                      "url('src/assets/c842ccd4-103f-4b39-955f-38e09d556e03.jpeg')",
                    backgroundSize: 'cover',
                  }}
                />
                <span className="text-xs font-bold text-slate-700">Lucas Lima</span>
              </div>
              <span className="material-symbols-outlined text-[#0b080e] group-hover:translate-x-1 transition-transform"><ArrowRight className = "cursor-pointer"/></span>
            </div>
          </div>
        </article>

        {/* Artigo 3 */}
        <article className="group bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:border-[#0b080e]/20 transition-all">
          <div className="aspect-video overflow-hidden relative">
            <img
              alt="Design tools"
              src="src/assets/c842ccd4-103f-4b39-955f-38e09d556e03.jpeg"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-emerald-600/90 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded">UX DESIGN</span>
            </div>
          </div>
          <div className="p-6">
            {/* Metadata */}
            <div className="flex items-center gap-2 text-slate-400 text-xs mb-3 font-medium">
              <span className="material-symbols-outlined text-sm">
                <Calendar/>
              </span>
              <span>05 de Out, 2023</span>
              <span className="mx-1">•</span>
              <span>6 min de leitura</span>
            </div>
            {/* Título */}
            <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#0b080e] transition-colors">
              Princípios de UX que Todo Desenvolvedor Deve Saber
            </h4>
            {/* Resumo */}
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              Design não é apenas como parece, mas como funciona. Descubra conceitos essenciais de engenharia de interface para devs...
            </p>
            {/* Autor e Link */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full bg-slate-200"
                  style={{
                    backgroundImage:
                      "url('src/assets/c842ccd4-103f-4b39-955f-38e09d556e03.jpeg')",
                    backgroundSize: 'cover',
                  }}
                />
                <span className="text-xs font-bold text-slate-700">Carla Vieira</span>
              </div>
              <span className="material-symbols-outlined text-[#0b080e] group-hover:translate-x-1 transition-transform"><ArrowRight className = "cursor-pointer"/></span>
            </div>
          </div>
        </article>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-5">
        {/* Artigo 1 */}
        <article className="group bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:border-[#0b080e]/20 transition-all">
          <div className="aspect-video overflow-hidden relative">
            <img
              alt="Retro computer aesthetic"
              src="src/assets/c842ccd4-103f-4b39-955f-38e09d556e03.jpeg"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-[#0b080e]/90 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded">NEXT.JS</span>
            </div>
          </div>
          <div className="p-6">
            {/* Metadata */}
            <div className="flex items-center gap-2 text-slate-400 text-xs mb-3 font-medium">
              <span className="material-symbols-outlined text-sm"> <Calendar/></span>
              <span>12 de Out, 2023</span>
              <span className="mx-1">•</span>
              <span>8 min de leitura</span>
            </div>
            {/* Título */}
            <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#0b080e] transition-colors">
              Perfomance & Core Web Vitals
            </h4>
            {/* Resumo */}
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              Como atingir 100/100 no PageSpeed usando Next.js...
            </p>
            {/* Autor e Link */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full bg-slate-200"
                  style={{
                    backgroundImage:
                      "url('src/assets/c842ccd4-103f-4b39-955f-38e09d556e03.jpeg')",
                    backgroundSize: 'cover',
                  }}
                />
                <span className="text-xs font-bold text-slate-700">André Santos</span>
              </div>
              <span className="material-symbols-outlined text-[#0b080e] group-hover:translate-x-1 transition-transform"><ArrowRight className = "cursor-pointer"/></span>
            </div>
          </div>
        </article>

        {/* Artigo 2 */}
        <article className="group bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:border-[#0b080e]/20 transition-all">
          <div className="aspect-video overflow-hidden relative">
            <img
              alt="React framework logo"
             src="src/assets/c842ccd4-103f-4b39-955f-38e09d556e03.jpeg"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-blue-600/90 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded">REACT</span>
            </div>
          </div>
          <div className="p-6">
            {/* Metadata */}
            <div className="flex items-center gap-2 text-slate-400 text-xs mb-3 font-medium">
              <span className="material-symbols-outlined text-sm"> <Calendar/></span>
              <span>08 de Out, 2023</span>
              <span className="mx-1">•</span>
              <span>12 min de leitura</span>
            </div>
            {/* Título */}
            <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#0b080e] transition-colors">
              Animações Avançadas
            </h4>
            {/* Resumo */}
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              Dominando Framer Motion para interfaces fluidas...
            </p>
            {/* Autor e Link */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full bg-slate-200"
                  style={{
                    backgroundImage:
                      "url('src/assets/c842ccd4-103f-4b39-955f-38e09d556e03.jpeg')",
                    backgroundSize: 'cover',
                  }}
                />
                <span className="text-xs font-bold text-slate-700">Lucas Lima</span>
              </div>
              <span className="material-symbols-outlined text-[#0b080e] group-hover:translate-x-1 transition-transform"><ArrowRight className = "cursor-pointer"/></span>
            </div>
          </div>
        </article>

        {/* Artigo 3 */}
        <article className="group bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:border-[#0b080e]/20 transition-all">
          <div className="aspect-video overflow-hidden relative">
            <img
              alt="Design tools"
              src="src/assets/c842ccd4-103f-4b39-955f-38e09d556e03.jpeg"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-emerald-600/90 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded">CSS</span>
            </div>
          </div>
          <div className="p-6">
            {/* Metadata */}
            <div className="flex items-center gap-2 text-slate-400 text-xs mb-3 font-medium">
              <span className="material-symbols-outlined text-sm"> <Calendar/></span>
              <span>05 de Out, 2023</span>
              <span className="mx-1">•</span>
              <span>6 min de leitura</span>
            </div>
            {/* Título */}
            <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#0b080e] transition-colors">
              Aquitetura CSS
            </h4>
            {/* Resumo */}
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
             Tailwind vs Styled Components:Qual escolher em 2026? ...
            </p>
            {/* Autor e Link */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full bg-slate-200"
                  style={{
                    backgroundImage:
                      "url('src/assets/c842ccd4-103f-4b39-955f-38e09d556e03.jpeg')",
                    backgroundSize: 'cover',
                  }}
                />
                <span className="text-xs font-bold text-slate-700">Carla Vieira</span>
              </div>
              <span className="material-symbols-outlined text-[#0b080e] group-hover:translate-x-1 transition-transform"><ArrowRight className = "cursor-pointer"/></span>
            </div>
          </div>
        </article>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-5">
        {/* Artigo 1 */}
        <article className="group bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:border-[#0b080e]/20 transition-all">
          <div className="aspect-video overflow-hidden relative">
            <img
              alt="Retro computer aesthetic"
              src="src/assets/c842ccd4-103f-4b39-955f-38e09d556e03.jpeg"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-[#0b080e]/90 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded">CSS ART</span>
            </div>
          </div>
          <div className="p-6">
            {/* Metadata */}
            <div className="flex items-center gap-2 text-slate-400 text-xs mb-3 font-medium">
              <span className="material-symbols-outlined text-sm"> <Calendar/></span>
              <span>12 de Out, 2023</span>
              <span className="mx-1">•</span>
              <span>8 min de leitura</span>
            </div>
            {/* Título */}
            <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#0b080e] transition-colors">
              TypeScript
            </h4>
            {/* Resumo */}
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              Padrões que todo dev Frontend deveria usar em 2026 ...
            </p>
            {/* Autor e Link */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full bg-slate-200"
                  style={{
                    backgroundImage:
                      "url('src/assets/c842ccd4-103f-4b39-955f-38e09d556e03.jpeg')",
                    backgroundSize: 'cover',
                  }}
                />
                <span className="text-xs font-bold text-slate-700">André Santos</span>
              </div>
              <span className="material-symbols-outlined text-[#0b080e] group-hover:translate-x-1 transition-transform">
                <ArrowRight className = "cursor-pointer"/>
              </span>
            </div>
          </div>
        </article>

        {/* Artigo 2 */}
        <article className="group bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:border-[#0b080e]/20 transition-all">
          <div className="aspect-video overflow-hidden relative">
            <img
              alt="React framework logo"
              src="src/assets/c842ccd4-103f-4b39-955f-38e09d556e03.jpeg"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-blue-600/90 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded">REACT</span>
            </div>
          </div>
          <div className="p-6">
            {/* Metadata */}
            <div className="flex items-center gap-2 text-slate-400 text-xs mb-3 font-medium">
              <span className="material-symbols-outlined text-sm"> <Calendar/></span>
              <span>08 de Out, 2023</span>
              <span className="mx-1">•</span>
              <span>12 min de leitura</span>
            </div>
            {/* Título */}
            <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#0b080e] transition-colors">
              Testes
            </h4>
            {/* Resumo */}
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              Como testar componentes React com Vitest e Testing Library...
            </p>
            {/* Autor e Link */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full bg-slate-200"
                  style={{
                    backgroundImage:
                      "url('src/assets/c842ccd4-103f-4b39-955f-38e09d556e03.jpeg')",
                    backgroundSize: 'cover',
                  }}
                />
                <span className="text-xs font-bold text-slate-700">Lucas Lima</span>
              </div>
              <span className="material-symbols-outlined text-[#0b080e] group-hover:translate-x-1 transition-transform"><ArrowRight className = "cursor-pointer"/></span>
            </div>
          </div>
        </article>

        {/* Artigo 3 */}
        <article className="group bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:border-[#0b080e]/20 transition-all">
          <div className="aspect-video overflow-hidden relative">
            <img
              alt="Design tools"
              src="src/assets/c842ccd4-103f-4b39-955f-38e09d556e03.jpeg"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-emerald-600/90 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded">UX DESIGN</span>
            </div>
          </div>
          <div className="p-6">
            {/* Metadata */}
            <div className="flex items-center gap-2 text-slate-400 text-xs mb-3 font-medium">
              <span className="material-symbols-outlined text-sm">
                <Calendar/>
              </span>
              <span>05 de Out, 2023</span>
              <span className="mx-1">•</span>
              <span>6 min de leitura</span>
            </div>
            {/* Título */}
            <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#0b080e] transition-colors">
              Node & Vite
            </h4>
            {/* Resumo */}
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              Observe como o Node e o Vite melhoraram o um mundo da web para devs frontend em 2026...
            </p>
            {/* Autor e Link */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full bg-slate-200"
                  style={{
                    backgroundImage:
                      "url('src/assets/c842ccd4-103f-4b39-955f-38e09d556e03.jpeg')",
                    backgroundSize: 'cover',
                  }}
                />
                <span className="text-xs font-bold text-slate-700">Carla Vieira</span>
              </div>
              <span className="material-symbols-outlined text-[#0b080e] group-hover:translate-x-1 transition-transform"><ArrowRight className = "cursor-pointer"/></span>
            </div>
          </div>
        </article>
      </div>

      {/* Newsletter Section */}
      <section className="mt-32 glass rounded-3xl p-8 md:p-16 relative overflow-hidden">
        {/* Decorativo */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#0b080e]/5 rounded-full -mr-32 -mt-32"></div>
        {/* Conteúdo */}
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
          {/* Texto */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Mantenha-se Atualizado</h2>
            <p className="text-lg text-slate-600">
              Receba semanalmente as melhores novidades de frontend, hacks de produtividade e tutoriais exclusivos diretamente no seu email.
            </p>
          </div>
          {/* Formulário */}
          <div className="flex-1 w-full max-w-md">
            <form className="flex flex-col sm:flex-row gap-3">
              {/* Input */}
              <div className="flex-1 relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <Mail/>
                </span>
                <input
                  type="email"
                  placeholder="seu@email.com"
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 focus:ring-[#9942f0] focus:border-[#9942f0]"
                />
              </div>
              {/* Botão */}
              <button className="bg-[#9942f0] text-white px-8 py-4 rounded-xl font-bold cursor-pointer hover:bg-[#9942f0]/90 transition-all shadow-lg shadow-[#0b080e]/20">
                Assinar
              </button>
            </form>
            {/* Aviso */}
            <p className="text-[14px] text-slate-400 mt-4 text-center">
              Respeitamos sua privacidade. Sem spam, prometido.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Body;
