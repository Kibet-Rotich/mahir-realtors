'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { SERVICES } from '@/lib/constants';

const serviceDetails: Record<string, { steps: string[]; benefits: string[] }> = {
  'property-sales': {
    steps: [
      'Tell us what you\'re looking for — location, type, budget',
      'We match you with suitable properties from our listings',
      'Schedule viewings at your convenience',
      'Our agents guide you through negotiation and due diligence',
      'We help you close the deal smoothly',
    ],
    benefits: [
      'Access to verified properties across Kenya',
      'Expert negotiation support',
      'Due diligence and legal guidance',
      'Transparent pricing — no hidden fees',
    ],
  },
  'property-rentals': {
    steps: [
      'Share your requirements — area, budget, move-in date',
      'Browse curated rental options',
      'Visit shortlisted properties',
      'We handle lease agreements and move-in logistics',
    ],
    benefits: [
      'Wide selection of rental properties',
      'Tenant screening and verification',
      'Lease management support',
      'Quick turnaround times',
    ],
  },
  'airbnb-management': {
    steps: [
      'We assess your property for short-stay potential',
      'Professional photography and listing setup',
      'We manage bookings, guests and pricing',
      'Regular maintenance and cleaning coordination',
      'Monthly reports and earnings disbursement',
    ],
    benefits: [
      'Maximise your property\'s earning potential',
      'Hands-off management — we handle everything',
      'Professional guest communication',
      'Dynamic pricing for optimal occupancy',
    ],
  },
  'property-management': {
    steps: [
      'Onboard your property with our management team',
      'We handle tenant sourcing and screening',
      'Monthly rent collection and disbursement',
      'Maintenance coordination and property inspections',
      'Regular financial reporting',
    ],
    benefits: [
      'Reliable rent collection',
      'Reduced vacancy periods',
      'Professional maintenance management',
      'Peace of mind for property owners',
    ],
  },
  'property-valuation': {
    steps: [
      'Request a valuation for your property',
      'Our team visits and inspects the property',
      'We analyse comparable sales and market trends',
      'Receive a detailed valuation report',
    ],
    benefits: [
      'Accurate market valuations',
      'Experienced property assessors',
      'Detailed reports for banks and legal purposes',
      'Quick turnaround',
    ],
  },
  'diaspora-services': {
    steps: [
      'Connect with us from anywhere in the world',
      'Virtual viewings and property walkthroughs',
      'We handle site visits on your behalf',
      'Secure payment and documentation support',
      'Post-purchase property management',
    ],
    benefits: [
      'Trusted representation on the ground',
      'Virtual viewing technology',
      'International payment support',
      'End-to-end investment management',
    ],
  },
};

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find((s) => s.slug === slug);
  const details = serviceDetails[slug] || { steps: [], benefits: [] };

  if (!service) {
    return <div className="max-w-7xl mx-auto px-4 py-16 text-center"><h1 className="text-2xl font-display font-bold text-primary-800">Service not found</h1></div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'Services', href: '/services' }, { label: service.title }]} />

      <h1 className="text-2xl md:text-3xl font-display font-bold text-primary-800 mb-2">{service.title}</h1>
      <p className="text-warm-600 text-lg mb-8">{service.description}</p>

      {details.steps.length > 0 && (
        <div className="mb-10">
          <h2 className="text-xl font-display font-semibold text-primary-800 mb-4">How It Works</h2>
          <div className="space-y-4">
            {details.steps.map((step, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center shrink-0 text-sm font-bold">
                  {i + 1}
                </div>
                <p className="text-warm-600 pt-1">{step}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {details.benefits.length > 0 && (
        <div className="mb-10">
          <h2 className="text-xl font-display font-semibold text-primary-800 mb-4">Why Choose Us</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {details.benefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-2 text-warm-600">
                <div className="w-5 h-5 bg-secondary-100 text-secondary-600 rounded-full flex items-center justify-center shrink-0">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                </div>
                {benefit}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-secondary-50 rounded-2xl p-6 text-center">
        <h3 className="text-lg font-display font-semibold text-primary-800 mb-2">Interested in this service?</h3>
        <p className="text-warm-600 mb-4">Get in touch and let&apos;s discuss how we can help you.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors">
            Contact Us
          </Link>
          <Link href="/properties" className="px-6 py-2.5 border border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white font-medium rounded-lg transition-colors">
            Browse Properties
          </Link>
        </div>
      </div>
    </div>
  );
}
