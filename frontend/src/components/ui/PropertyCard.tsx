'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FiMapPin, FiMaximize2 } from 'react-icons/fi';
import { IoBedOutline, IoWaterOutline } from 'react-icons/io5';
import { formatPrice, formatArea, truncateText, getListingTypeBadge } from '@/lib/utils';
import type { PropertyListItem } from '@/lib/types';

interface Props {
  property: PropertyListItem;
}

export default function PropertyCard({ property }: Props) {
  const badge = getListingTypeBadge(property.listingType);

  return (
    <Link href={`/properties/${property.slug}`} className="group block">
      <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
          <Image
            src={property.primaryImageUrl || '/images/placeholder-property.svg'}
            alt={property.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {/* Badges */}
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${badge.color}`}>
              {badge.label}
            </span>
            {property.isFeatured && (
              <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-secondary-500 text-white">
                Featured
              </span>
            )}
          </div>
          {property.isVerified && (
            <div className="absolute top-3 right-3 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center" title="Verified">
              <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Location */}
          <div className="flex items-center gap-1 text-sm text-gray-500 mb-1">
            <FiMapPin size={14} className="shrink-0 text-primary-600" />
            <span className="truncate">
              {property.locationName}
              {property.countyName && property.countyName !== property.locationName && `, ${property.countyName}`}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 leading-snug group-hover:text-primary-600 transition-colors">
            {truncateText(property.title, 60)}
          </h3>

          {/* Price */}
          <p className="text-lg font-bold text-primary-600 mb-3">
            {formatPrice(property.price)}
            {property.listingType === 'Rent' && <span className="text-sm font-normal text-gray-500">/month</span>}
            {property.listingType === 'Airbnb' && <span className="text-sm font-normal text-gray-500">/night</span>}
          </p>

          {/* Details */}
          <div className="flex items-center gap-4 text-sm text-gray-600 pt-3 border-t border-gray-100">
            {property.bedrooms != null && (
              <div className="flex items-center gap-1">
                <IoBedOutline size={16} className="text-gray-400" />
                <span>{property.bedrooms} {property.bedrooms === 1 ? 'Bed' : 'Beds'}</span>
              </div>
            )}
            {property.bathrooms != null && (
              <div className="flex items-center gap-1">
                <IoWaterOutline size={16} className="text-gray-400" />
                <span>{property.bathrooms} {property.bathrooms === 1 ? 'Bath' : 'Baths'}</span>
              </div>
            )}
            {property.sizeInSqm != null && (
              <div className="flex items-center gap-1">
                <FiMaximize2 size={14} className="text-gray-400" />
                <span>{formatArea(property.sizeInSqm)}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
