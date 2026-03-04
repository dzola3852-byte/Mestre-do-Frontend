import { Link } from "react-router-dom";

export function Siginup() {
    return (
        /* h-screen + overflow-hidden mata a barra lateral */
        <div className="h-screen w-full flex items-center justify-center bg-slate-50 overflow-hidden">
            
            <main className="w-full max-w-md px-4">
                <div className="glass-card rounded-4xl p-6 md:p-8 shadow-2xl shadow-purple-100/50 border border-white/40 bg-white/70 backdrop-blur-xl">
                    
                    <div className="text-center mb-6">
                        <div className="mb-3 inline-flex items-center px-3 py-1 rounded-full bg-purple-50 border border-purple-100 text-purple-600 text-[9px] font-bold uppercase tracking-wider">
                            Novo Registro
                        </div>
                        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                            Crie sua <span className="text-purple-600">conta</span>
                        </h1>
                    </div>

                    <form action="#" className="space-y-3" method="POST">
                        <div className="space-y-1">
                            <label className="block text-[10px] font-bold text-slate-600 uppercase ml-1" htmlFor="name">Nome</label>
                            <input className="w-full px-4 py-2.5 bg-white/50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-purple-100 focus:border-purple-500 transition-all outline-none text-sm" id="name" placeholder="Seu nome" required type="text" />
                        </div>

                        <div className="space-y-1">
                            <label className="block text-[10px] font-bold text-slate-600 uppercase ml-1" htmlFor="email">E-mail</label>
                            <input className="w-full px-4 py-2.5 bg-white/50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-purple-100 focus:border-purple-500 transition-all outline-none text-sm" id="email" placeholder="email@exemplo.com" required type="email" />
                        </div>

                        <div className="space-y-1">
                            <label className="block text-[10px] font-bold text-slate-600 uppercase ml-1" htmlFor="password">Senha</label>
                            <input className="w-full px-4 py-2.5 bg-white/50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-purple-100 focus:border-purple-500 transition-all outline-none text-sm" id="password" placeholder="••••••••" required type="password" />
                        </div>

                        <div className="flex items-center gap-2 py-1">
                            <input className="h-3.5 w-3.5 rounded border-slate-300 text-purple-600 focus:ring-purple-500" id="terms" required type="checkbox" />
                            <label className="text-[10px] text-slate-500" htmlFor="terms">
                                Aceito os <span className="text-purple-600 font-bold">Termos de Serviço</span>.
                            </label>
                        </div>

                        <button className="w-full py-3.5 bg-purple-600 text-white text-sm font-bold rounded-xl shadow-lg shadow-purple-200 hover:bg-purple-700 transition-all active:scale-95" type="submit">
                            Começar Agora
                        </button>
                    </form>

                    <div className="mt-6 pt-4 border-t border-slate-100 text-center">
                        <p className="text-xs text-slate-500">
                            Já tem conta? 
                            <Link className="text-purple-600 font-bold ml-1 hover:underline" to="/Login">Entrar</Link>
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Siginup;