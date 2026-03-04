// Navbar.jsx
import { NavLink } from 'react-router';

export function Navbar() {
  return (
    <>
      <div className="fixed inset-0 bg-grid -z-10"></div>
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#0b080e]/10 blur-[120px] rounded-full -z-10"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-400/10 blur-[120px] rounded-full -z-10"></div>

      <header className="sticky top-0 z-50 px-4 md:px-10 py-4">
        <nav className="max-w-7xl mx-auto glass rounded-xl px-6 py-3 flex items-center justify-between shadow-sm border border-white/40">
          <div className="flex items-center gap-3">
            <div className="bg-[#9942f0] p-2 rounded-lg text-white">
              <img
                src="Gemini_Generated_Image_iqcvmjiqcvmjiqcv-removebg-preview.png"
                className="h-10 w-10 rounded-3xl bg-[#9942f0]"
                alt="Logo"
              />
            </div>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
              Mestre do <span className="text-[#9942f0]">Frontend</span>
            </h1>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {/* Use NavLink do react-router-dom para navegação sem recarregar */}
            <NavLink className="text-sm font-semibold hover:text-[#9942f0] transition-colors" to="/">Home</NavLink>
            <NavLink className="text-sm font-semibold hover:text-[#9942f0] transition-colors" to="/projetos">Projetos</NavLink>
            <NavLink className="text-sm font-semibold hover:text-[#9942f0] transition-colors" to="/labs">Labs</NavLink>
            <NavLink className="text-sm font-semibold hover:text-[#9942f0] transition-colors" to="/artigos">Artigos</NavLink>
          </div>
          <div className="flex items-center gap-4">
            <button className="hidden sm:flex cursor-pointer items-center gap-2 px-4 py-2 text-sm font-bold text-[#9942f0] hover:bg-[#9942f0]/5 rounded-lg transition-all">
              Entrar
            </button>
            <button className="bg-[#9942f0] cursor-pointer text-white px-5 py-2 rounded-lg text-sm font-bold shadow-lg shadow-[#c892ff]/25 hover:shadow-[#cdb4e7]/40 transition-all active:scale-95">
              Inscrever-se
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}

export default Navbar;
