const projects = [
    { id: 1, src: '/monument1.jpg', title: 'Одинарний пам’ятник' },
    { id: 2, src: '/monument2.jpg', title: 'Меморіальний комплекс' },
    // Додати інші фото зі скриншотів
];

export function Gallery() {
    return (
        <section className="py-12 grid grid-cols-2 md:grid-cols-3 gap-4 px-4">
            {projects.map((item) => (
                    <div key={item.id} className="group relative overflow-hidden aspect-square">
                <img
                    src={item.src}
                alt={item.title}
                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-light uppercase tracking-widest text-sm">Переглянути</span>
                    </div>
                    </div>
    ))}
    </section>
);
}