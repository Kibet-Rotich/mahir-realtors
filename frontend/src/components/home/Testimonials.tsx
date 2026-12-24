'use client';

import TestimonialCard from '@/components/ui/TestimonialCard';

const testimonials = [
  {
    name: 'Sarah M.',
    location: 'Kilimani, Nairobi',
    rating: 5,
    text: 'Mahir Realtors helped me find my dream apartment in Kilimani. The agent was professional, responsive and guided me through the entire process. Highly recommend!',
  },
  {
    name: 'James K.',
    location: 'Nyali, Mombasa',
    rating: 5,
    text: 'I was looking for investment property at the coast and the team delivered beyond my expectations. They found me a great deal and handled everything seamlessly.',
  },
  {
    name: 'Grace W.',
    location: 'Karen, Nairobi',
    rating: 5,
    text: 'As a diaspora investor, I was nervous about buying remotely. Mahir Realtors made the whole experience transparent and trustworthy. My new villa in Karen is perfect.',
  },
  {
    name: 'Peter O.',
    location: 'Westlands, Nairobi',
    rating: 4,
    text: 'Great selection of properties and very knowledgeable agents. They understood exactly what I needed and found the right rental for my family within days.',
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 bg-primary-700">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white">What Our Clients Say</h2>
          <p className="text-primary-200 mt-1">Trusted by hundreds of property buyers and sellers</p>
          <div className="divider-gold mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}
