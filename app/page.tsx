import { Metadata } from 'next';
import ServiceCard from './components/ServiceCard';
import About from "./components/AboutUs";
import QuickContact from "@/app/components/QuickContact";
import Catalog from "@/app/components/Catalog";

export const metadata: Metadata = {
    title: "Пам'ятники та меморіали | Студія каменю",
    description: "Створення вічних меморіалів: від класики до індивідуальних проектів.",
};

export default function Home() {
    return (
        <main className="min-h-screen bg-[#1a1a1a] text-stone-200">
            <QuickContact />

            {/* --- Hero Section: Cinematic Design --- */}
            <section className="relative h-[90vh] flex items-center overflow-hidden">
                {/* Фонове зображення з градієнтом (замінити на реальне фото за потреби) */}
                <div className="absolute inset-0 bg-[url('/hero-bg.jpg')] bg-cover bg-center opacity-40 scale-105" />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />

                <div className="container mx-auto px-6 relative z-10">
                    <div className="max-w-3xl">
                        <span className="inline-block mb-4 text-sm tracking-[0.3em] uppercase text-stone-400 border-b border-stone-700 pb-2">
                            Майстерня художньої обробки каменю
                        </span>
                        <h1 className="text-6xl md:text-8xl font-light font-serif leading-tight mb-8">
                            Вічність, застигла <br />
                            <span className="italic text-stone-400">в граніті</span>
                        </h1>
                        <div className="flex flex-col sm:flex-row gap-5">
                            <a href="#catalog" className="bg-stone-100 text-stone-900 px-10 py-5 text-sm uppercase tracking-widest font-semibold hover:bg-white transition-all text-center">
                                Відкрити каталог
                            </a>
                            <a href="#contact" className="border border-stone-500 px-10 py-5 text-sm uppercase tracking-widest font-semibold hover:bg-stone-800 transition-all text-center">
                                Консультація майстра
                            </a>
                        </div>
                    </div>
                </div>

                {/* Декоративний елемент внизу */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
                    <div className="w-px h-12 bg-white" />
                </div>
            </section>

            {/* --- About Section: Clean & Structured --- */}
            <section className="py-24 bg-stone-50 text-stone-900">
                <div className="container mx-auto">
                    <About />
                </div>
            </section>

            {/* --- Catalog Section: Gallery Style --- */}
            <section id="catalog" className="py-24 bg-[#111111]">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                        <div>
                            <h2 className="text-4xl font-serif mb-4">Наші роботи</h2>
                            <p className="text-stone-400 max-w-md">
                                Виберіть готове рішення або замовте індивідуальний ескіз у наших художників.
                            </p>
                        </div>
                        <div className="h-px flex-grow bg-stone-800 mx-10 hidden md:block" />
                        <span className="text-stone-500 text-sm italic">Каталог 2024 — 2025</span>
                    </div>

                    <Catalog />
                </div>
            </section>

            {/* --- Footer Signature --- */}
            <footer className="py-12 border-t border-stone-800 bg-[#0a0a0a] text-center">
                <p className="text-stone-600 text-xs tracking-widest uppercase">
                    © {new Date().getFullYear()} Майстерня Пам'ятників. Мистецтво пам'ятати.
                </p>
            </footer>
        </main>
    );
}