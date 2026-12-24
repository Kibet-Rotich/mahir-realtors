'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { FiMapPin, FiMaximize2, FiShare2, FiCalendar, FiCopy, FiCheck } from 'react-icons/fi';
import { IoBedOutline, IoWaterOutline, IoCarOutline } from 'react-icons/io5';
import { FaWhatsapp, FaFacebook, FaTwitter } from 'react-icons/fa';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useProperty, useRelatedProperties } from '@/hooks/useProperties';
import Breadcrumb from '@/components/ui/Breadcrumb';
import ImageGallery from '@/components/ui/ImageGallery';
import AgentCard from '@/components/ui/AgentCard';
import EnquiryForm from '@/components/ui/EnquiryForm';
import ViewingRequestForm from '@/components/ui/ViewingRequestForm';
import PropertyCard from '@/components/ui/PropertyCard';
import Badge from '@/components/ui/Badge';
import { formatPrice, formatArea, getListingTypeBadge, getPropertyTypeLabel, buildPropertyWhatsAppMessage, getFullPropertyUrl } from '@/lib/utils';

export default function PropertyDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: property, isLoading } = useProperty(slug);
  const { data: related } = useRelatedProperties(property?.id || 0, 4);
  const [copied, setCopied] = useState(false);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="animate-pulse space-y-6">
          <div className="h-4 bg-warm-200 rounded w-1/3" />
          <div className="aspect-[16/10] bg-warm-200 rounded-2xl" />
          <div className="h-8 bg-warm-200 rounded w-2/3" />
          <div className="h-6 bg-warm-200 rounded w-1/4" />
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-warm-800 mb-2">Property not found</h1>
        <p className="text-warm-500 mb-4">The property you&apos;re looking for doesn&apos;t exist or has been removed.</p>
        <Link href="/properties" className="text-secondary-600 hover:text-secondary-700 font-medium">
          Browse Properties →
        </Link>
      </div>
    );
  }

  const badge = getListingTypeBadge(property.listingType);
  const propertyUrl = getFullPropertyUrl(property.slug);

  function handleCopyLink() {
    navigator.clipboard.writeText(propertyUrl);
    setCopied(true);
    toast.success('Link copied!');
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumb
        items={[
          { label: 'Properties', href: '/properties' },
          { label: property.location?.name || 'Location', href: `/locations/${property.location?.slug}` },
          { label: property.title },
        ]}
      />

      {/* Gallery */}
      <ImageGallery images={property.images} />

      {/* Title + badges */}
      <div className="mt-6 mb-6">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <Badge text={badge.label} color={badge.color} />
          <Badge text={getPropertyTypeLabel(property.propertyType)} />
          {property.isFeatured && <Badge text="Featured" color="bg-secondary-500 text-white" />}
          {property.isVerified && <Badge text="Verified" color="bg-sage-100 text-sage-700" />}
        </div>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-primary-800">{property.title}</h1>
        <div className="flex items-center gap-1.5 text-warm-600 mt-1">
          <FiMapPin size={16} className="text-secondary-500" />
          <span>{property.address || property.location?.name}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Quick stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {property.bedrooms != null && (
              <div className="flex items-center gap-3 p-4 bg-warm-50 rounded-2xl">
                <IoBedOutline size={24} className="text-primary-600" />
                <div>
                  <p className="text-sm text-warm-500">Bedrooms</p>
                  <p className="font-semibold text-warm-800">{property.bedrooms}</p>
                </div>
              </div>
            )}
            {property.bathrooms != null && (
              <div className="flex items-center gap-3 p-4 bg-warm-50 rounded-2xl">
                <IoWaterOutline size={24} className="text-primary-600" />
                <div>
                  <p className="text-sm text-warm-500">Bathrooms</p>
                  <p className="font-semibold text-warm-800">{property.bathrooms}</p>
                </div>
              </div>
            )}
            {property.sizeInSqm != null && (
              <div className="flex items-center gap-3 p-4 bg-warm-50 rounded-2xl">
                <FiMaximize2 size={22} className="text-primary-600" />
                <div>
                  <p className="text-sm text-warm-500">Size</p>
                  <p className="font-semibold text-warm-800">{formatArea(property.sizeInSqm)}</p>
                </div>
              </div>
            )}
            {property.parking != null && (
              <div className="flex items-center gap-3 p-4 bg-warm-50 rounded-2xl">
                <IoCarOutline size={24} className="text-primary-600" />
                <div>
                  <p className="text-sm text-warm-500">Parking</p>
                  <p className="font-semibold text-warm-800">{property.parking} spots</p>
                </div>
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <h2 className="font-display text-lg font-semibold text-primary-700 mb-3">Description</h2>
            <div className="text-warm-600 leading-relaxed whitespace-pre-line">{property.description}</div>
          </div>

          {/* Details */}
          <div>
            <h2 className="font-display text-lg font-semibold text-primary-700 mb-3">Property Details</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-6 text-sm">
              <div className="flex justify-between py-2 border-b border-warm-200">
                <span className="text-warm-500">Type</span>
                <span className="font-medium text-warm-800">{getPropertyTypeLabel(property.propertyType)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-warm-200">
                <span className="text-warm-500">Status</span>
                <span className="font-medium text-warm-800">{property.status}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-warm-200">
                <span className="text-warm-500">Furnishing</span>
                <span className="font-medium text-warm-800">{property.furnishing}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-warm-200">
                <span className="text-warm-500">Condition</span>
                <span className="font-medium text-warm-800">{property.condition}</span>
              </div>
              {property.yearBuilt && (
                <div className="flex justify-between py-2 border-b border-warm-200">
                  <span className="text-warm-500">Year Built</span>
                  <span className="font-medium text-warm-800">{property.yearBuilt}</span>
                </div>
              )}
              {property.floorNumber != null && (
                <div className="flex justify-between py-2 border-b border-warm-200">
                  <span className="text-warm-500">Floor</span>
                  <span className="font-medium text-warm-800">{property.floorNumber}</span>
                </div>
              )}
            </div>
          </div>

          {/* Amenities */}
          {property.amenities?.length > 0 && (
            <div>
              <h2 className="font-display text-lg font-semibold text-primary-700 mb-3">Features &amp; Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {property.amenities.map((amenity) => (
                  <div key={amenity.id} className="flex items-center gap-2 text-sm text-warm-600 py-1.5">
                    <div className="w-5 h-5 bg-secondary-100 text-secondary-600 rounded-full flex items-center justify-center shrink-0">
                      <FiCheck size={12} />
                    </div>
                    {amenity.name}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Map placeholder */}
          {property.latitude && property.longitude && (
            <div>
              <h2 className="font-display text-lg font-semibold text-primary-700 mb-3">Location</h2>
              <div className="aspect-[16/9] bg-warm-100 rounded-2xl flex items-center justify-center text-warm-400">
                <p>Map will load here (Leaflet)</p>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Price card */}
          <div className="card p-5 border-t-4 border-t-secondary-500">
            <p className="text-2xl font-bold text-primary-700 font-display">
              {formatPrice(property.price)}
            </p>
            {property.listingType === 'Rent' && <p className="text-sm text-warm-500">per month</p>}
            {property.listingType === 'Airbnb' && <p className="text-sm text-warm-500">per night</p>}
          </div>

          {/* Agent */}
          {property.agent && (
            <div className="card p-5">
              <h3 className="font-semibold text-primary-700 mb-3">Listed By</h3>
              <AgentCard agent={property.agent} compact />
            </div>
          )}

          {/* Enquiry form */}
          <div className="card p-5 border-t-4 border-t-secondary-400">
            <EnquiryForm propertyId={property.id} propertyTitle={property.title} />
          </div>

          {/* Viewing request */}
          <div className="card p-5 border-t-4 border-t-primary-600">
            <ViewingRequestForm propertyId={property.id} propertyTitle={property.title} />
          </div>

          {/* Share */}
          <div className="card p-5">
            <h3 className="font-semibold text-primary-700 mb-3 flex items-center gap-2">
              <FiShare2 size={16} /> Share This Property
            </h3>
            <div className="flex items-center gap-2">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(buildPropertyWhatsAppMessage(property.title, propertyUrl))}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-green-500 hover:bg-green-600 text-white text-sm rounded-lg transition-colors"
              >
                <FaWhatsapp size={16} /> WhatsApp
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(propertyUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition-colors"
              >
                <FaFacebook size={16} /> Facebook
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(propertyUrl)}&text=${encodeURIComponent(property.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-sky-500 hover:bg-sky-600 text-white text-sm rounded-lg transition-colors"
              >
                <FaTwitter size={16} /> Twitter
              </a>
            </div>
            <button
              onClick={handleCopyLink}
              className="w-full mt-2 flex items-center justify-center gap-1.5 py-2 border border-warm-300 hover:bg-warm-50 text-warm-700 text-sm rounded-lg transition-colors"
            >
              {copied ? <FiCheck size={14} /> : <FiCopy size={14} />}
              {copied ? 'Copied!' : 'Copy Link'}
            </button>
          </div>
        </div>
      </div>

      {/* Related properties */}
      {related && related.length > 0 && (
        <div className="mt-16">
          <h2 className="font-display text-2xl font-bold text-primary-800 mb-6">Similar Properties</h2>
          <div className="divider-gold mb-6" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
