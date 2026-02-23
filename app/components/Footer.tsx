import Link from 'next/link';

export default function Footer() {
    return (
        <footer id="contact" className="bg-[#0a0a0a] text-stone-400 py-20 border-t border-stone-900">
            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12">
                <div className="md:col-span-5">
                    <h3 className="text-white font-serif text-2xl mb-8 italic">Майстерня каменю</h3>
                    <p className="text-sm leading-relaxed max-w-sm">
                        Ми перетворюємо природний граніт на вічні символи пам'яті. Власне виробництво та художня обробка з 2010 року.
                    </p>
                </div>

                <div className="md:col-span-3">
                    <h3 className="text-stone-100 text-xs uppercase tracking-[0.2em] mb-8 font-semibold">Навігація</h3>
                    <ul className="space-y-4 text-sm">
                        <li><Link href="#catalog" className="hover:text-white transition-colors">Каталог робіт</Link></li>
                        <li><Link href="#about" className="hover:text-white transition-colors">Про майстерню</Link></li>
                        <li><Link href="#" className="hover:text-white transition-colors">Процес роботи</Link></li>
                    </ul>
                </div>

                <div className="md:col-span-4">
                    <h3 className="text-stone-100 text-xs uppercase tracking-[0.2em] mb-8 font-semibold">Зв'язок</h3>
                    <div className="space-y-4 text-sm font-light">
                        <p>Україна, Житомирська область</p>
                        <p className="text-xl text-white font-serif tracking-tight">
                            <a href="tel:+380951737912">+38 (095) 173-79-12</a>
                        </p>
                        <div className="flex gap-6 pt-2 uppercase text-[10px] tracking-widest font-bold">
                            <a href="#" className="text-stone-500 hover:text-white transition">Viber</a>
                            <a href="#" className="text-stone-500 hover:text-white transition">Telegram</a>
                            <a href="#" className="text-stone-500 hover:text-white transition">Instagram</a>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 mt-20 pt-8 border-t border-stone-900/50 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.3em] opacity-40">
                <p>© {new Date().getFullYear()} Art of Stone</p>
                <p>Ексклюзивні меморіали</p>
            </div>
        </footer>
    );
}