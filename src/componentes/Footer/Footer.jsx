import { Code2, Globe, Rss, SlashSquareIcon } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-white border-t border-slate-100 py-12">
            <div className="max-w-7xl mx-auto px-4 md:px-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="bg-[#9942f0] p-2 rounded-lg text-white">
                                <Code2/>
                            </div>
                            <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
                                Mestre do <span className="text-[#9942f0]">Frontend</span>
                            </h1>
                        </div>
                        <p className="text-sm text-slate-500 leading-relaxed">
                            A plataforma definitiva para desenvolvedores frontend que buscam aprender, elevar suas habilidades e criar produtos digitais excepcionais.
                        </p>
                    </div>
                    <div>
                        <h5 className="font-bold text-slate-900 mb-6">Explorar</h5>
                        <ul className="space-y-4 text-sm text-slate-500">
                            <li><a className="hover:text-[#9942f0] transition-colors" href="/artigos">Todos os Artigos</a></li>
                            <li><a className="hover:text-[#9942f0] transition-colors" href="/projetos">Projetos Open Source</a></li>
                            <li><a className="hover:text-[#9942f0] transition-colors" href="/labs">Componentes UI</a></li>
                            <li><a className="hover:text-[#9942f0] transition-colors" href="/cursos">Cursos Premium</a></li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="font-bold text-slate-900 mb-6">Comunidade</h5>
                        <ul className="space-y-4 text-sm text-slate-500">
                            <li><a className="hover:text-[#9942f0] transition-colors" href="https://discord.com" target="_blank" rel="noreferrer">Discord Guild</a></li>
                            <li><a className="hover:text-[#9942f0] transition-colors" href="https://x.com" target="_blank" rel="noreferrer">Twitter (X)</a></li>
                            <li><a className="hover:text-[#9942f0] transition-colors" href="https://github.com" target="_blank" rel="noreferrer">GitHub Community</a></li>
                            <li><a className="hover:text-[#9942f0] transition-colors" href="/newsletter">Newsletter</a></li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="font-bold text-slate-900 mb-6">Legal</h5>
                        <ul className="space-y-4 text-sm text-slate-500">
                            <li><a className="hover:text-[#9942f0] transition-colors" href="/termos">Termos de Uso</a></li>
                            <li><a className="hover:text-[#9942f0] transition-colors" href="/privacidade">Privacidade</a></li>
                            <li><a className="hover:text-[#9942f0] transition-colors" href="/cookies">Cookies</a></li>
                        </ul>
                    </div>
                </div>
                <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-slate-400">© 2026 Mestre do Frontend.</p>
                    <div className="flex gap-6 text-slate-400">
                        <a className="hover:text-[#9942f0] transition-colors" href="https://bsky.app" target="_blank" rel="noreferrer"><SlashSquareIcon size={20}/></a>
                        <a className="hover:text-[#9942f0] transition-colors" href="/rss"><Rss size={20}/></a>
                        <a className="hover:text-[#9942f0] transition-colors" href="https://google.com" target="_blank" rel="noreferrer"><Globe size={20}/></a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;