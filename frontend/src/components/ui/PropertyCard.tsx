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

  const badgeClass =
    property.listingType === 'Sale' ? 'badge-sale' :
    property.listingType === 'Rent' ? 'badge-rent' :
    property.listingType === 'Airbnb' ? 'badge-airbnb' :
    property.listingType === 'ShortStay' ? 'badge-shortstay' : 'badge-sale';

  return (
    <Link href={`/properties/${property.slug}`} className="group block">
      <div className="card overflow-hidden group-hover:-translate-y-1 transition-all duration-300 hover:shadow-card-hover">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-warm-100">
          <Image
            src={property.primaryImageUrl || '/images/placeholder-property.svg'}
            alt={property.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {/* Gradient overlay at bottom for badge readability */}
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />

          {/* Listing type — bottom left, over gradient */}
          <div className="absolute bottom-3 left-3">
            <span className={badgeClass}>
              {badge.label}
            </span>
          </div>

          {/* Featured — top right, frosted pill */}
          {property.isFeatured && (
            <div className="absolute top-3 right-3">
              <span className="badge-featured">
                <svg className="w-3 h-3 mr-1 text-secondary-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                Featured
              </span>
            </div>
          )}

          {/* Verified — top left, small circle */}
          {property.isVerified && (
            <div className="absolute top-3 left-3 w-7 h-7 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-sm" title="Verified">
              <svg className="w-4 h-4 text-sage-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Location */}
          <div className="flex items-center gap-1 text-sm text-warm-600 mb-1">
            <FiMapPin size={14} className="shrink-0 text-secondary-500" />
            <span className="truncate">
              {property.locationName}
              {property.countyName && property.countyName !== property.locationName && `, ${property.countyName}`}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-semibold text-warm-800 mb-2 line-clamp-2 leading-snug group-hover:text-primary-600 transition-colors">
            {truncateText(property.title, 60)}
          </h3>

          {/* Price */}
          <p className="text-xl font-bold text-primary-700 font-display mb-3">
            {formatPrice(property.price)}
            {property.listingType === 'Rent' && <span className="text-sm font-normal text-warm-500 font-sans">/month</span>}
            {property.listingType === 'Airbnb' && <span className="text-sm font-normal text-warm-500 font-sans">/night</span>}
          </p>

          {/* Details */}
          <div className="flex items-center gap-4 text-sm text-warm-600 pt-3 border-t border-secondary-200/50">
            {property.bedrooms != null && (
              <div className="flex items-center gap-1">
                <IoBedOutline size={16} className="text-warm-400" />
                <span>{property.bedrooms} {property.bedrooms === 1 ? 'Bed' : 'Beds'}</span>
              </div>
            )}
            {property.bathrooms != null && (
              <div className="flex items-center gap-1">
                <IoWaterOutline size={16} className="text-warm-400" />
                <span>{property.bathrooms} {property.bathrooms === 1 ? 'Bath' : 'Baths'}</span>
              </div>
            )}
            {property.sizeInSqm != null && (
              <div className="flex items-center gap-1">
                <FiMaximize2 size={14} className="text-warm-400" />
                <span>{formatArea(property.sizeInSqm)}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
