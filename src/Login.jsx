import { Link } from "react-router-dom";

export function Login() {
    return (
        <div className="h-screen w-full flex flex-col bg-slate-50 overflow-hidden">
            {/* Botão Voltar menor para não empurrar o card */}
            <div className="p-4">
                <Link to="/" className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 rounded-xl text-xs font-bold text-slate-600 hover:text-purple-600 transition-all border border-slate-100">
                    ← Voltar
                </Link>
            </div>

            <main className="grow flex items-center justify-center px-4">
                <div className="glass-card w-full max-w-md rounded-4xl p-6 md:p-10 shadow-2xl shadow-purple-100/50 border border-white/40 bg-white/70 backdrop-blur-xl">
                    
                    <div className="text-center mb-6">
                        <span className="inline-block px-3 py-1 rounded-full bg-purple-50 text-purple-600 text-[9px] font-bold uppercase mb-3 border border-purple-100">
                            Login
                        </span>
                        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                            Bem-vindo de <span className="text-purple-600">Volta</span>
                        </h1>
                    </div>

                    <form action="#" className="space-y-4" method="POST">
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-600 uppercase ml-1" htmlFor="email">E-mail</label>
                            <input className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all outline-none bg-white text-sm" id="email" placeholder="seu@email.com" required type="email" />
                        </div>

                        <div className="space-y-1">
                            <div className="flex justify-between items-center ml-1">
                                <label className="text-[10px] font-bold text-slate-600 uppercase" htmlFor="password">Senha</label>
                                <a className="text-[10px] font-bold text-purple-600" href="#">Esqueceu?</a>
                            </div>
                            <input className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all outline-none bg-white text-sm" id="password" placeholder="••••••••" required type="password" />
                        </div>

                        <button className="w-full bg-purple-600 text-white text-sm font-bold py-3.5 rounded-xl shadow-lg shadow-purple-200 hover:bg-purple-700 transition-all active:scale-95 mt-2" type="submit">
                            Acessar Conta
                        </button>
                    </form>

                    <div className="mt-6 pt-5 border-t border-slate-100 text-center">
                        <p className="text-xs text-slate-500">
                            Novo por aqui?
                            <Link className="text-purple-600 font-bold hover:underline ml-1" to="/siginup">Criar conta</Link>
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Login;