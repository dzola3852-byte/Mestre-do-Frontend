import { Globe, LanguagesIcon, Rss, SlashSquareIcon } from "lucide-react";

export function Footer() {

    return (
        <footer class="bg-white border-t border-slate-100 py-12">
            <div class="max-w-7xl mx-auto px-4 md:px-10">
                <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div class="col-span-1 md:col-span-1">
                        <div class="flex items-center gap-3 mb-6">
                            <div class="bg-[#9942f0] p-2 rounded-lg text-white">
                                <img src="public/Gemini_Generated_Image_iqcvmjiqcvmjiqcv-removebg-preview.png" className="h-10 w-10 rounded-3xl bg-[#9942f0]" />
                            </div>
                            <h1 class="text-lg font-extrabold tracking-tight text-slate-900">
                                Mestre do <span class="text-[#9942f0]">Frontend</span>
                            </h1>
                        </div>
                        <p class="text-sm text-slate-500 leading-relaxed">
                            A plataforma definitiva para desenvolvedores frontend que buscam aprender,elevar suas habilidades e criar produtos digitais excepcionais.
                        </p>
                    </div>
                    <div>
                        <h5 class="font-bold text-slate-900 mb-6">Explorar</h5>
                        <ul class="space-y-4 text-sm text-slate-500">
                            <li><a class="hover:text-[#9942f0] transition-colors" href="#">Todos os Artigos</a></li>
                            <li><a class="hover:text-[#9942f0] transition-colors" href="#">Projetos Open Source</a></li>
                            <li><a class="hover:text-[#9942f0] transition-colors" href="#">Componentes UI</a></li>
                            <li><a class="hover:text-[#9942f0] transition-colors" href="#">Cursos Premium</a></li>
                        </ul>
                    </div>
                    <div>
                        <h5 class="font-bold text-slate-900 mb-6">Comunidade</h5>
                        <ul class="space-y-4 text-sm text-slate-500">
                            <li><a class="hover:text-[#9942f0] transition-colors" href="#">Discord Guild</a></li>
                            <li><a class="hover:text-[#9942f0] transition-colors" href="#">Twitter (X)</a></li>
                            <li><a class="hover:text-[#9942f0] transition-colors" href="#">GitHub Community</a></li>
                            <li><a class="hover:text-[#9942f0] transition-colors" href="#">Newsletter</a></li>
                        </ul>
                    </div>
                    <div>
                        <h5 class="font-bold text-slate-900 mb-6">Legal</h5>
                        <ul class="space-y-4 text-sm text-slate-500">
                            <li><a class="hover:text-[#9942f0] transition-colors" href="#">Termos de Uso</a></li>
                            <li><a class="hover:text-[#9942f0] transition-colors" href="#">Privacidade</a></li>
                            <li><a class="hover:text-[#9942f0] transition-colors" href="#">Cookies</a></li>
                        </ul>
                    </div>
                </div>
                <div class="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p class="text-xs text-slate-400">© 2026 Mestre do Frontend.</p>
                    <div class="flex gap-6 text-slate-400">
                        <a class="hover:text-[#9942f0] transition-colors" href="#"><span class="material-symbols-outlined">
                            <SlashSquareIcon/>
                            </span></a>
                        <a class="hover:text-[#9942f0] transition-colors" href="#"><span class="material-symbols-outlined">
                            <Rss/>
                            </span></a>
                        <a class="hover:text-[#9942f0] transition-colors" href="#"><span class="material-symbols-outlined">
                            
                            <Globe/>
                        
                            </span></a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer;