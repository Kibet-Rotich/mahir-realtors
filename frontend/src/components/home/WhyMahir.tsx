import { FiGlobe, FiShield, FiUsers, FiZap } from 'react-icons/fi';

const features = [
  {
    icon: <FiGlobe size={28} />,
    title: 'Nationwide Coverage',
    description: 'Properties across all 47 counties in Kenya — from Nairobi penthouses to coastal villas and upcountry farms.',
  },
  {
    icon: <FiShield size={28} />,
    title: 'Verified Properties',
    description: 'Every listing is reviewed and verified by our team to ensure accuracy, transparency and peace of mind.',
  },
  {
    icon: <FiUsers size={28} />,
    title: 'Expert Agents',
    description: 'Our experienced agents know the local market inside out and guide you from search to signing.',
  },
  {
    icon: <FiZap size={28} />,
    title: 'Seamless Experience',
    description: 'Search, enquire, schedule viewings and manage everything from one platform — fast and simple.',
  },
];

export default function WhyMahir() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-800">Why Mahir Realtors?</h2>
          <p className="text-warm-600 mt-1">Your trusted property partner across Kenya</p>
          <div className="divider-gold mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="text-center p-6 rounded-2xl bg-warm-50 border-t-4 border-t-secondary-400 border border-warm-200 hover:shadow-card transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 bg-primary-50 text-secondary-500 rounded-xl mb-4">
                {feature.icon}
              </div>
              <h3 className="font-semibold text-primary-700 mb-2">{feature.title}</h3>
              <p className="text-sm text-warm-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
