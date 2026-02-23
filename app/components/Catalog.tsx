"use client";
import { useState } from 'react';
import Link from "next/link";

// Типізація для пам'ятника
interface Monument {
    id: number;
    title: string;
    category: 'single' | 'double' | 'complex';
    price: string;
    image: string;
}

const monuments: Monument[] = [
    { id: 1, title: 'Одинарний класичний', category: 'single', price: 'від 12 000 грн', image: '/mon1.jpg' },
    { id: 2, title: 'Меморіальний комплекс', category: 'complex', price: 'від 45 000 грн', image: '/mon2.jpg' },
    { id: 3, title: 'Подвійний пам’ятник', category: 'double', price: 'від 25 000 грн', image: '/mon3.jpg' },
    { id: 4, title: 'Ексклюзивна стела', category: 'single', price: 'від 18 000 грн', image: '/mon4.jpg' },
];

export default function Catalog() {
    const [filter, setFilter] = useState<'all' | 'single' | 'double' | 'complex'>('all');

    const filteredMonuments = filter === 'all'
        ? monuments
        : monuments.filter(m => m.category === filter);

    return (
        <section id="catalog" className="py-24 bg-[#111111] text-stone-200">
            <div className="max-w-6xl mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <h2 className="text-4xl font-serif mb-4">Наші роботи</h2>
                        <p className="text-stone-400 max-w-md">Виберіть готове рішення або замовте індивідуальний ескіз.</p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        {['all', 'single', 'double', 'complex'].map((id) => (
                            <button
                                key={id}
                                onClick={() => setFilter(id as any)}
                                className={`px-5 py-2 text-xs uppercase tracking-widest transition-all border ${
                                    filter === id
                                        ? 'bg-stone-100 text-stone-900 border-white'
                                        : 'border-stone-800 text-stone-500 hover:text-white'
                                }`}
                            >
                                {id === 'all' ? 'Всі' : id === 'single' ? 'Одинарні' : id === 'double' ? 'Подвійні' : 'Комплекси'}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                    {filteredMonuments.map((item) => (
                        <div key={item.id} className="group bg-[#1a1a1a] border border-stone-800 p-4 transition-all duration-500 hover:border-stone-500">
                            <div className="relative overflow-hidden aspect-[3/4] mb-6">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>
                            <h3 className="text-xl font-serif text-stone-100 mb-2 uppercase tracking-wider">{item.title}</h3>
                            <p className="text-stone-500 text-sm italic font-light">{item.price}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}