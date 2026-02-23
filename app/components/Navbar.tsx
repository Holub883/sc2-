"use client";
import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full z-[100] bg-black/80 backdrop-blur-lg border-b border-stone-800/50">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 border border-stone-700 flex items-center justify-center text-white font-serif text-2xl group-hover:border-white transition-colors">M</div>
                    <div className="flex flex-col">
                        <span className="font-serif text-lg tracking-widest text-white leading-none">МАЙСТЕРНЯ</span>
                        <span className="text-[10px] tracking-[0.4em] text-stone-500 uppercase">Art of Stone</span>
                    </div>
                </Link>

                <div className="hidden md:flex items-center gap-10">
                    {['Каталог', 'Про нас', 'Контакти'].map((item) => (
                        <Link
                            key={item}
                            href={`#${item === 'Каталог' ? 'catalog' : ''}`}
                            className="text-[11px] uppercase tracking-[0.3em] text-stone-400 hover:text-white transition-all italic"
                        >
                            {item}
                        </Link>
                    ))}
                    <a href="tel:+380951737912" className="ml-4 border-l border-stone-800 pl-10 text-white font-serif tracking-tighter hover:text-stone-400 transition">
                        +38 095 173 79 12
                    </a>
                </div>
            </div>
        </nav>
    );
}