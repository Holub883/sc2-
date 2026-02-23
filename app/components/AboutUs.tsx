export default function About() {
    return (
        <section className="py-16 px-4 bg-stone-50">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl font-serif mb-6 text-stone-800">Висловіть свою пам'ять з турботою</h2>
                <p className="text-stone-600 leading-relaxed mb-4">
                    Ми спеціалізуємось на створенні пам'ятників, які відображають вашу любов і повагу до близьких.
                    Наші майстри з багаторічним досвідом виготовляють високоякісні пам'ятники з увагою до кожної деталі.
                </p>
                <div className="grid md:grid-cols-3 gap-6 mt-10">
                    <div className="p-4 border-l-2 border-stone-300 italic">"Унікальні проєкти"</div>
                    <div className="p-4 border-l-2 border-stone-300 italic">"Найкращі матеріали"</div>
                    <div className="p-4 border-l-2 border-stone-300 italic">"Дотримання термінів"</div>
                </div>
            </div>
        </section>
    );
}