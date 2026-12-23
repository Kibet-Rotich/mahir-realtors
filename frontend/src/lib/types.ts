// ===== Enums =====
export type PropertyType =
  | 'Apartment' | 'House' | 'Villa' | 'Townhouse' | 'Bungalow'
  | 'Mansion' | 'Studio' | 'Bedsitter' | 'Land' | 'Commercial'
  | 'Hotel' | 'Farm' | 'Penthouse' | 'Duplex';

export type ListingType = 'Sale' | 'Rent' | 'Airbnb' | 'ShortStay';

export type Furnishing = 'Furnished' | 'SemiFurnished' | 'Unfurnished' | 'NotApplicable';

export type PropertyStatus = 'Active' | 'Pending' | 'Sold' | 'Rented' | 'UnderOffer' | 'Draft';

export type PropertyCondition = 'New' | 'Resale' | 'OffPlan';

export type LocationType = 'Region' | 'County' | 'Town' | 'Neighbourhood';

export type EnquiryType = 'General' | 'PropertyEnquiry' | 'ViewingRequest' | 'CallbackRequest' | 'PropertySubmission';

export type EnquiryStatus = 'New' | 'Read' | 'Responded' | 'Closed';

export type SubmissionStatus = 'Submitted' | 'UnderReview' | 'Approved' | 'Rejected';

// ===== Models =====
export interface Property {
  id: number;
  title: string;
  slug: string;
  description: string;
  price: number;
  currency: string;
  propertyType: PropertyType;
  listingType: ListingType;
  bedrooms: number | null;
  bathrooms: number | null;
  sizeInSqm: number | null;
  sizeInAcres: number | null;
  yearBuilt: number | null;
  parking: number | null;
  floorNumber: number | null;
  furnishing: Furnishing;
  status: PropertyStatus;
  propertyCondition: PropertyCondition;
  isFeatured: boolean;
  isVerified: boolean;
  address: string;
  latitude: number | null;
  longitude: number | null;
  locationId: number;
  location: Location;
  agentId: number;
  agent: Agent;
  images: PropertyImage[];
  amenities: Amenity[];
  createdAt: string;
  updatedAt: string;
}

export interface PropertyListItem {
  id: number;
  title: string;
  slug: string;
  price: number;
  currency: string;
  propertyType: PropertyType;
  listingType: ListingType;
  bedrooms: number | null;
  bathrooms: number | null;
  sizeInSqm: number | null;
  isFeatured: boolean;
  isVerified: boolean;
  locationName: string;
  countyName: string;
  primaryImageUrl: string;
  agentName: string;
  agentPhotoUrl: string;
  createdAt: string;
}

export interface PropertyFilters {
  keyword?: string;
  regionId?: number;
  countyId?: number;
  townId?: number;
  neighbourhoodId?: number;
  propertyType?: PropertyType;
  listingType?: ListingType;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
  minSize?: number;
  maxSize?: number;
  furnishing?: Furnishing;
  propertyCondition?: PropertyCondition;
  amenities?: number[];
  isFeatured?: boolean;
  status?: PropertyStatus;
  sortBy?: 'newest' | 'priceAsc' | 'priceDesc' | 'popular';
  page?: number;
  pageSize?: number;
}

export interface PropertyCreateInput {
  title: string;
  description: string;
  price: number;
  currency?: string;
  propertyType: PropertyType;
  listingType: ListingType;
  bedrooms?: number;
  bathrooms?: number;
  sizeInSqm?: number;
  sizeInAcres?: number;
  yearBuilt?: number;
  parking?: number;
  floorNumber?: number;
  furnishing: Furnishing;
  propertyCondition: PropertyCondition;
  isFeatured?: boolean;
  address: string;
  latitude?: number;
  longitude?: number;
  locationId: number;
  agentId: number;
  amenityIds?: number[];
  status?: PropertyStatus;
}

export interface PropertyImage {
  id: number;
  propertyId: number;
  url: string;
  thumbnailUrl: string;
  altText: string;
  displayOrder: number;
  isPrimary: boolean;
}

export interface Amenity {
  id: number;
  name: string;
  icon: string;
  category: string;
}

export interface Location {
  id: number;
  name: string;
  slug: string;
  description: string;
  locationType: LocationType;
  parentId: number | null;
  isActive: boolean;
  propertyCount?: number;
}

export interface LocationTree extends Location {
  children: LocationTree[];
}

export interface Agent {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  whatsAppNumber: string;
  bio: string;
  photoUrl: string;
  title: string;
  areasServed: string;
  specialities: string;
  isActive: boolean;
  listingsCount?: number;
}

export interface AgentCreateInput {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  whatsAppNumber: string;
  bio?: string;
  title?: string;
  areasServed?: string;
  specialities?: string;
}

export interface Enquiry {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  message: string;
  enquiryType: EnquiryType;
  propertyId: number | null;
  propertyTitle?: string;
  preferredDate: string | null;
  preferredTime: string | null;
  status: EnquiryStatus;
  agentId: number | null;
  agentName?: string;
  createdAt: string;
}

export interface EnquiryInput {
  fullName: string;
  email: string;
  phone: string;
  message: string;
  enquiryType: EnquiryType;
  propertyId?: number;
  preferredDate?: string;
  preferredTime?: string;
}

export interface PropertySubmission {
  id: number;
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string;
  propertyTitle: string;
  propertyDescription: string;
  propertyType: PropertyType;
  listingType: ListingType;
  price: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  sizeInSqm: number | null;
  locationDescription: string;
  status: SubmissionStatus;
  adminNotes: string | null;
  createdAt: string;
  reviewedAt: string | null;
}

export interface PropertySubmissionInput {
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string;
  propertyTitle: string;
  propertyDescription: string;
  propertyType: PropertyType;
  listingType: ListingType;
  price?: number;
  bedrooms?: number;
  bathrooms?: number;
  sizeInSqm?: number;
  locationDescription: string;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  coverImageUrl: string;
  authorName: string;
  category: string;
  tags: string;
  isPublished: boolean;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface BlogPostCreateInput {
  title: string;
  content: string;
  excerpt?: string;
  category: string;
  tags?: string;
  isPublished?: boolean;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'Admin' | 'Agent' | 'User';
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  expiry: string;
  user: User;
}

export interface SiteSettings {
  id: number;
  companyName: string;
  companyPhone: string;
  companyEmail: string;
  companyAddress: string;
  whatsAppNumber: string;
  facebookUrl: string;
  instagramUrl: string;
  twitterUrl: string;
  tikTokUrl: string;
  aboutText: string;
  missionStatement: string;
  logoUrl: string;
  faviconUrl: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface DashboardStats {
  totalProperties: number;
  activeListings: number;
  totalEnquiries: number;
  newEnquiries: number;
  pendingSubmissions: number;
  totalAgents: number;
  propertiesByType: Record<string, number>;
  propertiesByStatus: Record<string, number>;
}

export interface CategoryCount {
  type: string;
  label: string;
  count: number;
}

export interface LocationCount {
  locationId: number;
  locationName: string;
  count: number;
}
