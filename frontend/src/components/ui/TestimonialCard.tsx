import { FiStar } from 'react-icons/fi';

interface Props {
  name: string;
  location: string;
  rating: number;
  text: string;
}

export default function TestimonialCard({ name, location, rating, text }: Props) {
  return (
    <div className="bg-white rounded-xl border p-6">
      <div className="flex items-center gap-1 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <FiStar
            key={i}
            size={16}
            className={i < rating ? 'fill-secondary-500 text-secondary-500' : 'text-gray-300'}
          />
        ))}
      </div>
      <p className="text-gray-600 text-sm leading-relaxed mb-4">&ldquo;{text}&rdquo;</p>
      <div>
        <p className="font-medium text-sm text-gray-900">{name}</p>
        <p className="text-xs text-gray-500">{location}</p>
      </div>
    </div>
  );
}
