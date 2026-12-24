import Link from 'next/link';
import { FiSearch, FiPlusCircle } from 'react-icons/fi';

export default function CtaSection() {
  return (
    <section className="py-16 bg-primary-600">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white/10 backdrop-blur rounded-2xl p-8 text-center">
            <FiSearch size={40} className="text-white mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Looking for a property?</h3>
            <p className="text-primary-100 mb-6">
              Browse thousands of properties across Kenya and find your perfect match.
            </p>
            <Link
              href="/properties"
              className="inline-flex items-center px-6 py-3 bg-white text-primary-600 hover:bg-gray-100 font-semibold rounded-lg transition-colors"
            >
              Browse Properties
            </Link>
          </div>

          <div className="bg-white/10 backdrop-blur rounded-2xl p-8 text-center">
            <FiPlusCircle size={40} className="text-white mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Want to list your property?</h3>
            <p className="text-primary-100 mb-6">
              Reach thousands of potential buyers and tenants by listing with us.
            </p>
            <Link
              href="/list-your-property"
              className="inline-flex items-center px-6 py-3 bg-secondary-500 hover:bg-secondary-600 text-white font-semibold rounded-lg transition-colors"
            >
              List With Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
