import { PropertyType, ListingType, Furnishing, PropertyCondition } from './types';

export const PROPERTY_TYPES: { value: PropertyType; label: string }[] = [
  { value: 'Apartment', label: 'Apartment' },
  { value: 'House', label: 'House' },
  { value: 'Villa', label: 'Villa' },
  { value: 'Townhouse', label: 'Townhouse' },
  { value: 'Bungalow', label: 'Bungalow' },
  { value: 'Mansion', label: 'Mansion' },
  { value: 'Studio', label: 'Studio' },
  { value: 'Bedsitter', label: 'Bedsitter' },
  { value: 'Land', label: 'Land' },
  { value: 'Commercial', label: 'Commercial' },
  { value: 'Hotel', label: 'Hotel' },
  { value: 'Farm', label: 'Farm / Agricultural' },
  { value: 'Penthouse', label: 'Penthouse' },
  { value: 'Duplex', label: 'Duplex' },
];

export const LISTING_TYPES: { value: ListingType; label: string; color: string }[] = [
  { value: 'Sale', label: 'For Sale', color: 'bg-primary-600 text-white' },
  { value: 'Rent', label: 'For Rent', color: 'bg-accent-500 text-white' },
  { value: 'Airbnb', label: 'Airbnb', color: 'bg-secondary-500 text-white' },
  { value: 'ShortStay', label: 'Short Stay', color: 'bg-purple-600 text-white' },
];

export const FURNISHING_OPTIONS: { value: Furnishing; label: string }[] = [
  { value: 'Furnished', label: 'Furnished' },
  { value: 'SemiFurnished', label: 'Semi-Furnished' },
  { value: 'Unfurnished', label: 'Unfurnished' },
  { value: 'NotApplicable', label: 'N/A' },
];

export const CONDITION_OPTIONS: { value: PropertyCondition; label: string }[] = [
  { value: 'New', label: 'New' },
  { value: 'Resale', label: 'Resale' },
  { value: 'OffPlan', label: 'Off-Plan' },
];

export const PRICE_RANGES = [
  { label: 'Below KSh 5M', min: 0, max: 5000000 },
  { label: 'KSh 5M - 10M', min: 5000000, max: 10000000 },
  { label: 'KSh 10M - 20M', min: 10000000, max: 20000000 },
  { label: 'KSh 20M - 30M', min: 20000000, max: 30000000 },
  { label: 'KSh 30M - 50M', min: 30000000, max: 50000000 },
  { label: 'KSh 50M - 100M', min: 50000000, max: 100000000 },
  { label: 'KSh 100M - 200M', min: 100000000, max: 200000000 },
  { label: 'Above KSh 200M', min: 200000000, max: undefined },
];

export const RENT_PRICE_RANGES = [
  { label: 'Below KSh 20K', min: 0, max: 20000 },
  { label: 'KSh 20K - 50K', min: 20000, max: 50000 },
  { label: 'KSh 50K - 100K', min: 50000, max: 100000 },
  { label: 'KSh 100K - 200K', min: 100000, max: 200000 },
  { label: 'KSh 200K - 500K', min: 200000, max: 500000 },
  { label: 'Above KSh 500K', min: 500000, max: undefined },
];

export const BEDROOM_OPTIONS = [
  { value: undefined, label: 'Any' },
  { value: 1, label: '1' },
  { value: 2, label: '2' },
  { value: 3, label: '3' },
  { value: 4, label: '4' },
  { value: 5, label: '5+' },
];

export const BATHROOM_OPTIONS = [
  { value: undefined, label: 'Any' },
  { value: 1, label: '1' },
  { value: 2, label: '2' },
  { value: 3, label: '3' },
  { value: 4, label: '4+' },
];

export const TIME_SLOTS = [
  '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM',
];

export const BLOG_CATEGORIES = [
  'Market Updates',
  'Buying Guide',
  'Investment Tips',
  'Area Guides',
  'Rental Advice',
  'Property News',
  'Developer Updates',
];

export const DEFAULT_PAGE_SIZE = 12;

export const WHATSAPP_BASE_URL = 'https://wa.me';

export const COMPANY_WHATSAPP = '254700000000'; // Placeholder

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  {
    href: '/properties',
    label: 'Properties',
    children: [
      { href: '/properties?listingType=Sale', label: 'For Sale' },
      { href: '/properties?listingType=Rent', label: 'For Rent' },
      { href: '/properties/category/airbnb', label: 'Airbnb & Short Stay' },
      { href: '/properties/category/land', label: 'Land & Plots' },
      { href: '/properties/category/commercial', label: 'Commercial' },
      { href: '/properties/category/hotel', label: 'Hotels' },
      { href: '/properties/category/farm', label: 'Agricultural Land' },
    ],
  },
  { href: '/locations', label: 'Locations' },
  { href: '/agents', label: 'Agents' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const SERVICES = [
  {
    slug: 'property-sales',
    title: 'Property Sales',
    icon: 'FiHome',
    description: 'Whether you are buying or selling, our agents guide you through every step of the process to ensure the best deal.',
  },
  {
    slug: 'property-rentals',
    title: 'Property Rentals',
    icon: 'FiKey',
    description: 'Find the perfect rental property or let us manage your rental portfolio for maximum returns.',
  },
  {
    slug: 'airbnb-management',
    title: 'Airbnb & Short Stay Management',
    icon: 'FiCalendar',
    description: 'Turn your property into a profitable short-stay accommodation with our full management service.',
  },
  {
    slug: 'property-management',
    title: 'Property Management',
    icon: 'FiSettings',
    description: 'Professional property management services including tenant screening, maintenance, and rent collection.',
  },
  {
    slug: 'property-valuation',
    title: 'Property Valuation',
    icon: 'FiDollarSign',
    description: 'Get an accurate market valuation of your property from our experienced team.',
  },
  {
    slug: 'diaspora-services',
    title: 'Diaspora Property Services',
    icon: 'FiGlobe',
    description: 'Helping Kenyans abroad invest in property back home with virtual viewings and trusted representation.',
    comingSoon: true,
  },
];

export const PROPERTY_CATEGORIES = [
  { slug: 'sale', label: 'Properties for Sale', icon: 'FiHome', type: 'Sale' as ListingType },
  { slug: 'rent', label: 'Properties for Rent', icon: 'FiKey', type: 'Rent' as ListingType },
  { slug: 'airbnb', label: 'Airbnb & Short Stay', icon: 'FiCalendar', type: 'Airbnb' as ListingType },
  { slug: 'land', label: 'Land & Plots', icon: 'FiMap', propertyType: 'Land' as PropertyType },
  { slug: 'commercial', label: 'Commercial Properties', icon: 'FiBriefcase', propertyType: 'Commercial' as PropertyType },
  { slug: 'farm', label: 'Agricultural Land', icon: 'FiSun', propertyType: 'Farm' as PropertyType },
  { slug: 'hotel', label: 'Hotels & Hospitality', icon: 'FiCoffee', propertyType: 'Hotel' as PropertyType },
  { slug: 'new-developments', label: 'New Developments', icon: 'FiLayers', condition: 'OffPlan' as PropertyCondition },
];
