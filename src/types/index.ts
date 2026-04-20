export interface FlightListing {
  id: string;
  name: string;
  airline: string;
  airlineIcon?: string;
  from: string;
  to: string;
  stops: string;
  price: number;
  rating: number;
  reviewCount: number;
  seatsLeft: number;
  image: string;
}

export interface HotelListing {
  id: string;
  name: string;
  location: string;
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  image: string;
  hostAvatar?: string;
  trending?: boolean;
}

export interface CarListing {
  id: string;
  name: string;
  pricePerDay: number;
  rating: number;
  reviewCount: number;
  fuelType: string;
  transmission: string;
  mileage: string;
  image: string;
}

export interface CruiseListing {
  id: string;
  name: string;
  location: string;
  pricePerDay: number;
  rating: number;
  reviewCount: number;
  year: number;
  guests: number;
  width: string;
  speed: string;
  image: string;
}

export interface TourListing {
  id: string;
  name: string;
  location: string;
  duration: string;
  guests: number;
  priceFrom: number;
  priceTo: number;
  rating: number;
  reviewCount: number;
  image: string;
}

export interface ActivityListing {
  id: string;
  name: string;
  location: string;
  duration: string;
  priceFrom: number;
  priceTo: number;
  rating: number;
  reviewCount: number;
  image: string;
}

export interface VisaListing {
  id: string;
  name: string;
  country: string;
  processingTime: string;
  pricePerPerson: number;
  image: string;
}

export interface Guide {
  id: string;
  name: string;
  location: string;
  avatar: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  review: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  image: string;
  excerpt?: string;
}

export interface Destination {
  id: string;
  name: string;
  image: string;
  href?: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}
