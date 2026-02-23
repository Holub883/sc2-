// src/components/QuickContact.tsx
export default function QuickContact() {
    const phone = "+380951737912";

    return (
        <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
            <a
                href={`viber://add?number=${phone}`}
                className="bg-purple-600 text-white p-4 rounded-full shadow-lg hover:scale-110 transition"
                title="Viber"
            >
                💬
            </a>
            <a
                href={`tel:${phone}`}
                className="bg-green-600 text-white p-4 rounded-full shadow-lg animate-bounce"
                title="Зателефонувати"
            >
                📞
            </a>
        </div>
    );
}