import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Code2 } from 'lucide-react'; 

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Projetos', path: '/projetos' },
        { name: 'Labs', path: '/labs' },
        { name: 'Artigos', path: '/artigos' },
    ];

    return (
        <>
            <div className="fixed inset-0 bg-grid -z-10"></div>

            <header className="sticky top-0 z-50 px-2 md:px-10 py-4">
                <nav className="max-w-7xl mx-auto glass rounded-xl px-4 md:px-6 py-3 shadow-sm border border-white/40 bg-white/70 backdrop-blur-md">
                    <div className="flex items-center justify-between">

                        
                        <div className="flex items-center gap-2 md:gap-3">
                            <div className="bg-[#9942f0] p-1.5 md:p-2 rounded-lg text-white">
                                <Code2 size={20} className="md:w-6 md:h-6"/>
                            </div>
                            <h1 className="text-base md:text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap">
                                Mestre do <span className="text-[#9942f0]">Frontend</span>
                            </h1>
                        </div>

                        
                        <div className="hidden lg:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <NavLink
                                    key={link.path}
                                    to={link.path}
                                    className={({ isActive }) =>
                                        `text-sm font-semibold hover:text-[#9942f0] transition-colors ${isActive ? 'text-[#9942f0]' : 'text-slate-600 '}`
                                    }
                                >
                                    {link.name}
                                </NavLink>
                            ))}
                        </div>

                       
                        <div className="flex items-center gap-2">
                            <div className="hidden md:flex items-center gap-2">
                                <Link to="/Login" className="px-4 py-2 text-sm font-bold text-[#9942f0] hover:bg-[#9942f0]/5 rounded-lg transition-all active:scale-95">
                                     Entrar
                                </Link>
                                <Link to="/Siginup" className="bg-[#9942f0] text-white px-5 py-2 rounded-lg text-sm font-bold shadow-lg hover:bg-[#8331d6] transition-all active:scale-95">
                                    Inscrever-se
                                </Link>
                            </div>

                            
                            <button
                                className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                                onClick={() => setIsOpen(!isOpen)}
                                aria-label="Toggle Menu"
                            >
                                {isOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>

               
                    {isOpen && (
                        <div className="lg:hidden pt-4 pb-2 border-t border-slate-100 mt-3 flex flex-col gap-1 animate-in fade-in slide-in-from-top-2 duration-200">
                            {navLinks.map((link) => (
                                <NavLink
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className={({ isActive }) =>
                                        `text-base font-medium px-4 py-3 rounded-md transition-colors ${
                                            isActive 
                                            ? 'text-[#9942f0] bg-[#9942f0]/5' 
                                            : 'text-slate-600 hover:text-[#9942f0] hover:bg-slate-50'
                                        }`
                                    }
                                >
                                    {link.name}
                                </NavLink>
                            ))}
                           
                            <div className="flex flex-col gap-2 pt-4 border-t border-slate-50 mt-2 md:hidden">
                                <Link 
                                    to="/Login" 
                                    onClick={() => setIsOpen(false)}
                                    className="w-full flex items-center justify-center py-3 text-[#9942f0] font-bold border border-[#9942f0]/20 rounded-lg active:scale-95"
                                >
                                    Entrar
                                </Link>
                                <Link 
                                    to="/Siginup" 
                                    onClick={() => setIsOpen(false)}
                                    className="w-full flex items-center justify-center py-3 bg-[#9942f0] text-white font-bold rounded-lg active:scale-95 shadow-md"
                                >
                                     Inscrever-se
                                </Link>
                            </div>
                        </div>
                    )}
                </nav>
            </header>
        </>
    );
}

export default Navbar;