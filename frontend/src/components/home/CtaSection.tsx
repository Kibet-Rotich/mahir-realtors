import Link from 'next/link';
import { FiSearch, FiPlusCircle } from 'react-icons/fi';

export default function CtaSection() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-primary-800 rounded-2xl p-8 text-center">
            <FiSearch size={40} className="text-secondary-400 mx-auto mb-4" />
            <h3 className="font-display text-xl font-bold text-white mb-2">Looking for a property?</h3>
            <p className="text-primary-200 mb-6">
              Browse thousands of properties across Kenya and find your perfect match.
            </p>
            <Link
              href="/properties"
              className="inline-flex items-center px-6 py-3 bg-white text-primary-700 hover:bg-warm-100 font-semibold rounded-xl transition-colors"
            >
              Browse Properties
            </Link>
          </div>

          <div className="bg-secondary-500 rounded-2xl p-8 text-center">
            <FiPlusCircle size={40} className="text-white mx-auto mb-4" />
            <h3 className="font-display text-xl font-bold text-white mb-2">Want to list your property?</h3>
            <p className="text-secondary-100 mb-6">
              Reach thousands of potential buyers and tenants by listing with us.
            </p>
            <Link
              href="/list-your-property"
              className="inline-flex items-center px-6 py-3 bg-primary-800 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors"
            >
              List With Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
