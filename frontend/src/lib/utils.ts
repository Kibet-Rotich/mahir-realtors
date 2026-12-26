import { ListingType } from './types';
import { LISTING_TYPES, PROPERTY_TYPES, WHATSAPP_BASE_URL } from './constants';

export function formatPrice(amount: number, currency = 'KES'): string {
  if (currency === 'KES') {
    return `KSh ${amount.toLocaleString('en-KE')}`;
  }
  return `${currency} ${amount.toLocaleString()}`;
}

export function formatPriceShort(amount: number): string {
  if (amount >= 1_000_000_000) {
    return `KSh ${(amount / 1_000_000_000).toFixed(1)}B`;
  }
  if (amount >= 1_000_000) {
    return `KSh ${(amount / 1_000_000).toFixed(1)}M`;
  }
  if (amount >= 1_000) {
    return `KSh ${(amount / 1_000).toFixed(0)}K`;
  }
  return `KSh ${amount}`;
}

export function formatArea(sqm: number | null | undefined): string {
  if (!sqm) return '';
  return `${sqm.toLocaleString()} SQM`;
}

export function formatAcres(acres: number | null | undefined): string {
  if (!acres) return '';
  return `${acres.toLocaleString()} Acres`;
}

export function generateWhatsAppLink(phone: string, message: string): string {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const encodedMessage = encodeURIComponent(message);
  return `${WHATSAPP_BASE_URL}/${cleanPhone}?text=${encodedMessage}`;
}

export function truncateText(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trim() + '...';
}

export function getPropertyTypeLabel(type: string): string {
  const found = PROPERTY_TYPES.find((t) => t.value === type);
  return found ? found.label : type;
}

export function getListingTypeBadge(type: ListingType): { label: string; color: string } {
  const found = LISTING_TYPES.find((t) => t.value === type);
  return found || { label: type, color: 'bg-warm-500 text-white' };
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function buildPropertyWhatsAppMessage(title: string, url: string): string {
  return `Hi, I'm interested in this property: ${title}\n${url}`;
}

export function getFullPropertyUrl(slug: string): string {
  if (typeof window !== 'undefined') {
    return `${window.location.origin}/properties/${slug}`;
  }
  return `/properties/${slug}`;
}

export function classNames(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function getInitials(firstName: string, lastName: string): string {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

export function timeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 2592000) return `${Math.floor(seconds / 86400)}d ago`;
  return date.toLocaleDateString('en-KE', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-KE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
