import { IService } from '../interface/IService';

export default function ServiceCard({ service }: { service: IService }) {
    return (
        <div className="border border-stone-200 p-6 bg-white hover:shadow-md transition-shadow">
            <h3 className="text-xl font-medium mb-3 border-b border-stone-100 pb-2">{service.title}</h3>
            <p className="text-stone-600 leading-relaxed">{service.description}</p>
        </div>
    );
}