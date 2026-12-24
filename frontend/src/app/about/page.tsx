import { FiTarget, FiEye, FiHeart, FiAward } from 'react-icons/fi';
import Breadcrumb from '@/components/ui/Breadcrumb';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'About Us' }]} />

      {/* Hero */}
      <div className="bg-hero-gradient rounded-2xl p-8 md:p-12 text-white mb-12">
        <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">About Mahir Realtors</h1>
        <div className="divider-gold mb-4" />
        <p className="text-lg text-primary-200 max-w-2xl leading-relaxed">
          We are Kenya&apos;s trusted property marketplace, connecting buyers, sellers, landlords
          and tenants across all 47 counties. Our mission is to make property transactions
          transparent, accessible and seamless for everyone.
        </p>
      </div>

      {/* Story */}
      <div className="max-w-3xl mx-auto mb-16">
        <h2 className="font-display text-2xl font-bold text-primary-800 mb-4">Our Story</h2>
        <div className="text-warm-600 space-y-4 leading-relaxed">
          <p>
            Mahir Realtors was founded with a simple belief: everyone deserves access to quality
            property services, whether you&apos;re buying your first home in Nairobi, investing in coastal
            property from the diaspora, or looking for agricultural land upcountry.
          </p>
          <p>
            We started as a small team of passionate real estate professionals who saw the gaps
            in Kenya&apos;s property market — fragmented listings, lack of transparency, and limited
            reach beyond major cities. We set out to build a platform that changes all of that.
          </p>
          <p>
            Today, Mahir Realtors is growing into Kenya&apos;s leading property marketplace, with
            listings spanning residential, commercial, land, hospitality and agricultural properties
            across the country.
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="mb-16">
        <h2 className="font-display text-2xl font-bold text-primary-800 text-center mb-8">What We Stand For</h2>
        <div className="divider-gold mx-auto mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: <FiTarget size={28} />, title: 'Transparency', desc: 'Honest pricing, verified listings and clear communication at every step.' },
            { icon: <FiEye size={28} />, title: 'Local Expertise', desc: 'Our agents know their areas inside out — every neighbourhood, every market shift.' },
            { icon: <FiHeart size={28} />, title: 'Client First', desc: 'Your goals are our goals. We succeed only when you find the right property.' },
            { icon: <FiAward size={28} />, title: 'Excellence', desc: 'Professional service, accurate data, and a platform that just works.' },
          ].map((v) => (
            <div key={v.title} className="text-center p-6 card border-t-4 border-t-secondary-400">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-primary-50 text-secondary-500 rounded-xl mb-3">
                {v.icon}
              </div>
              <h3 className="font-semibold text-primary-700 mb-2">{v.title}</h3>
              <p className="text-sm text-warm-500">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Office */}
      <div className="bg-warm-100 rounded-2xl p-8 text-center">
        <h2 className="font-display text-2xl font-bold text-primary-800 mb-2">Visit Our Office</h2>
        <p className="text-warm-600 mb-4">Placeholder Address, Nairobi, Kenya</p>
        <p className="text-sm text-warm-500">Monday – Friday: 8:00 AM – 6:00 PM | Saturday: 9:00 AM – 2:00 PM</p>
      </div>
    </div>
  );
}
