import Link from 'next/link';
import { FiHome, FiKey, FiCalendar, FiSettings, FiDollarSign, FiGlobe } from 'react-icons/fi';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { SERVICES } from '@/lib/constants';
import Badge from '@/components/ui/Badge';

const iconMap: Record<string, React.ReactNode> = {
  FiHome: <FiHome size={28} />,
  FiKey: <FiKey size={28} />,
  FiCalendar: <FiCalendar size={28} />,
  FiSettings: <FiSettings size={28} />,
  FiDollarSign: <FiDollarSign size={28} />,
  FiGlobe: <FiGlobe size={28} />,
};

export default function ServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'Services' }]} />
      <div className="mb-8">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-primary-800">Our Services</h1>
        <p className="text-warm-500 mt-1">Comprehensive property services across Kenya</p>
        <div className="divider-gold mt-3" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((service) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className="group card p-6 hover:shadow-card-hover border-t-4 border-t-transparent hover:border-t-secondary-400 transition-all"
          >
            <div className="w-14 h-14 bg-primary-50 group-hover:bg-secondary-50 text-primary-600 group-hover:text-secondary-600 rounded-xl flex items-center justify-center transition-colors mb-4">
              {iconMap[service.icon] || <FiHome size={28} />}
            </div>
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold text-primary-700 group-hover:text-primary-600 transition-colors">
                {service.title}
              </h3>
              {service.comingSoon && <Badge text="Coming Soon" color="bg-secondary-100 text-secondary-700" />}
            </div>
            <p className="text-sm text-warm-500 leading-relaxed">{service.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
