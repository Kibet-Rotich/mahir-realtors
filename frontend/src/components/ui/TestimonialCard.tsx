import { FiStar } from 'react-icons/fi';

interface Props {
  name: string;
  location: string;
  rating: number;
  text: string;
}

export default function TestimonialCard({ name, location, rating, text }: Props) {
  return (
    <div className="bg-primary-800/50 backdrop-blur-sm rounded-2xl p-6 border border-primary-600/30">
      <div className="flex items-center gap-1 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <FiStar
            key={i}
            size={16}
            className={i < rating ? 'fill-secondary-400 text-secondary-400' : 'text-primary-500'}
          />
        ))}
      </div>
      <p className="text-white text-sm leading-relaxed mb-4">&ldquo;{text}&rdquo;</p>
      <div>
        <p className="font-medium text-sm text-secondary-300">{name}</p>
        <p className="text-xs text-primary-300">{location}</p>
      </div>
    </div>
  );
}
