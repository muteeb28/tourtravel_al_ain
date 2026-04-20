"use client";

import { useState } from "react";
import Image from "next/image";

// ─── Data ────────────────────────────────────────────────────────────────────

interface Flight {
  id: string;
  name: string;
  airline: string;
  stops: string;
  from: string;
  to: string;
  price: number;
  rating: number;
  reviews: number;
  seats: number;
  image: string;
}

interface Hotel {
  id: string;
  name: string;
  location: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  trending: boolean;
}

interface Car {
  id: string;
  name: string;
  price: number;
  rating: number;
  reviews: number;
  fuel: string;
  transmission: string;
  mileage: string;
  image: string;
}

interface Cruise {
  id: string;
  name: string;
  location: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
}

interface Tour {
  id: string;
  name: string;
  location: string;
  priceFrom: number;
  priceTo: number;
  duration: string;
  rating: number;
  reviews: number;
  image: string;
}

interface Activity {
  id: string;
  name: string;
  location: string;
  priceFrom: number;
  priceTo: number;
  duration: string;
  rating: number;
  reviews: number;
  image: string;
}

interface Visa {
  id: string;
  name: string;
  country: string;
  processing: string;
  price: number;
  image: string;
}

const flights: Flight[] = [
  { id: "f1", name: "AstraFlight 215", airline: "Air Asia", stops: "1-stop at Frankfurt", from: "Toronto", to: "Bangkok", price: 300, rating: 5.0, reviews: 21, seats: 214, image: "/images/img/flight/flight-01.jpg" },
  { id: "f2", name: "Cloudrider 789", airline: "Indigo", stops: "Non-stop", from: "Chicago", to: "Melbourne", price: 300, rating: 4.9, reviews: 18, seats: 180, image: "/images/img/flight/flight-02.jpg" },
  { id: "f3", name: "Aether Express 901", airline: "Air India", stops: "1-stop", from: "Miami", to: "Tokyo", price: 450, rating: 4.9, reviews: 24, seats: 195, image: "/images/img/flight/flight-03.jpg" },
  { id: "f4", name: "Silverwing 505", airline: "Emirates", stops: "Non-stop", from: "Boston", to: "Singapore", price: 700, rating: 5.0, reviews: 32, seats: 210, image: "/images/img/flight/flight-04.jpg" },
];

const hotels: Hotel[] = [
  { id: "h1", name: "Hotel Plaza Athenee", location: "Barcelona", price: 500, rating: 5.0, reviews: 62, image: "/images/img/hotels/hotel-01.jpg", trending: true },
  { id: "h2", name: "The Luxe Haven", location: "London", price: 600, rating: 4.7, reviews: 40, image: "/images/img/hotels/hotel-05.jpg", trending: false },
  { id: "h3", name: "The Urban Retreat", location: "Edinburgh", price: 500, rating: 4.5, reviews: 28, image: "/images/img/hotels/hotel-06.jpg", trending: false },
  { id: "h4", name: "Hotel Evergreen", location: "Chelsea", price: 550, rating: 4.3, reviews: 35, image: "/images/img/hotels/hotel-08.jpg", trending: false },
];

const cars: Car[] = [
  { id: "c1", name: "Toyota Camry SE 400", price: 500, rating: 5.0, reviews: 20, fuel: "Petrol", transmission: "Automatic", mileage: "14 Miles", image: "/images/img/cars/car-06.jpg" },
  { id: "c2", name: "Ford Mustang 4.0 AT", price: 600, rating: 4.7, reviews: 18, fuel: "Diesel", transmission: "Automatic", mileage: "12 Miles", image: "/images/img/cars/car-07.jpg" },
  { id: "c3", name: "Ferrari 458 MM Special", price: 300, rating: 4.0, reviews: 15, fuel: "Petrol", transmission: "Automatic", mileage: "10 Miles", image: "/images/img/cars/car-08.jpg" },
  { id: "c4", name: "Mercedes-Benz Convertible", price: 400, rating: 4.0, reviews: 22, fuel: "Petrol", transmission: "Automatic", mileage: "16 Miles", image: "/images/img/cars/car-09.jpg" },
];

const cruises: Cruise[] = [
  { id: "cr1", name: "Super Aquamarine", location: "Barcelona", price: 500, rating: 4.9, reviews: 45, image: "/images/img/cruise/cruise-05.jpg" },
  { id: "cr2", name: "Bonnie Yacht", location: "London", price: 600, rating: 4.7, reviews: 38, image: "/images/img/cruise/cruise-12.jpg" },
  { id: "cr3", name: "Coral Cruiser", location: "Edinburgh", price: 500, rating: 4.5, reviews: 29, image: "/images/img/cruise/cruise-09.jpg" },
];

const tours: Tour[] = [
  { id: "t1", name: "Rainbow Mountain Valley", location: "Barcelona", priceFrom: 500, priceTo: 789, duration: "4 Days / 3 Nights", rating: 4.9, reviews: 52, image: "/images/img/tours/tours-07.jpg" },
  { id: "t2", name: "Mystic Falls", location: "London", priceFrom: 600, priceTo: 700, duration: "3 Days / 2 Nights", rating: 4.8, reviews: 41, image: "/images/img/tours/tours-08.jpg" },
  { id: "t3", name: "Crystal Lake", location: "Edinburgh", priceFrom: 300, priceTo: 500, duration: "5 Days / 4 Nights", rating: 4.7, reviews: 33, image: "/images/img/tours/tours-09.jpg" },
  { id: "t4", name: "Majestic Peaks", location: "Manchester", priceFrom: 400, priceTo: 480, duration: "3 Days / 2 Nights", rating: 4.6, reviews: 28, image: "/images/img/tours/tours-10.jpg" },
];

const activities: Activity[] = [
  { id: "a1", name: "Snorkeling Tour", location: "Phuket", priceFrom: 400, priceTo: 480, duration: "4 hrs", rating: 4.9, reviews: 60, image: "/images/img/activities/activity-01.jpg" },
  { id: "a2", name: "Alpine Snowboarding", location: "Zermatt", priceFrom: 150, priceTo: 200, duration: "3 hrs", rating: 4.6, reviews: 42, image: "/images/img/activities/activity-02.jpg" },
  { id: "a3", name: "White Water Rafting", location: "New Zealand", priceFrom: 350, priceTo: 400, duration: "5 hrs", rating: 4.5, reviews: 38, image: "/images/img/activities/activity-03.jpg" },
  { id: "a4", name: "Cliffside Paragliding", location: "France", priceFrom: 300, priceTo: 350, duration: "2 hrs", rating: 4.2, reviews: 31, image: "/images/img/activities/activity-04.jpg" },
];

const visas: Visa[] = [
  { id: "v1", name: "Electronic Tourism Visa", country: "USA", processing: "5-7 days", price: 500, image: "/images/img/visa/visa-01.jpg" },
  { id: "v2", name: "Long-term Academic Visa", country: "Egypt", processing: "2-4 weeks", price: 300, image: "/images/img/visa/visa-02.jpg" },
  { id: "v3", name: "Work Visa", country: "Spain", processing: "15-20 days", price: 800, image: "/images/img/visa/visa-03.jpg" },
  { id: "v4", name: "Transit Visa", country: "Qatar", processing: "3-5 days", price: 100, image: "/images/img/visa/visa-04.jpg" },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

function StarRating({ rating, reviews }: { rating: number; reviews: number }) {
  return (
    <div className="flex items-center gap-1">
      <span className="text-[#FFCA18] text-sm">★</span>
      <span className="font-semibold text-sm text-[#111827]">{rating.toFixed(1)}</span>
      <span className="text-[#677788] text-xs">({reviews} Reviews)</span>
    </div>
  );
}

function CardWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="rounded-[10px] overflow-hidden bg-white transition-shadow duration-200 cursor-pointer"
      style={{
        boxShadow: "0px 4px 24px 0px rgba(194,194,194,0.25)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0px 8px 40px 0px rgba(194,194,194,0.5)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0px 4px 24px 0px rgba(194,194,194,0.25)";
      }}
    >
      {children}
    </div>
  );
}

// ─── Flight Card ─────────────────────────────────────────────────────────────

function FlightCard({ item }: { item: Flight }) {
  return (
    <CardWrapper>
      <div className="relative h-48 w-full">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
          className="object-cover"
        />
        <span className="absolute top-2 right-2 bg-[#212E47] text-white text-xs px-2 py-1 rounded">
          {item.seats} Seats Left
        </span>
      </div>
      <div className="p-4">
        <p className="text-xs text-[#677788] mb-1">{item.airline}</p>
        <p className="font-medium text-[#111827] text-sm mb-1">
          {item.from} → {item.to}
        </p>
        <p className="text-xs text-[#677788] mb-2">{item.stops}</p>
        <div className="flex items-center justify-between">
          <StarRating rating={item.rating} reviews={item.reviews} />
          <p className="text-sm font-bold text-[#CF3425]">From ${item.price}</p>
        </div>
      </div>
    </CardWrapper>
  );
}

// ─── Hotel Card ──────────────────────────────────────────────────────────────

function HotelCard({ item }: { item: Hotel }) {
  return (
    <CardWrapper>
      <div className="relative h-48 w-full">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
          className="object-cover"
        />
        {item.trending && (
          <span className="absolute top-2 left-2 bg-[#CF3425] text-white text-xs px-2 py-1 rounded">
            Trending
          </span>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-[#111827] text-sm mb-1">{item.name}</h3>
        <p className="text-xs text-[#677788] mb-2">{item.location}</p>
        <div className="flex items-center justify-between">
          <StarRating rating={item.rating} reviews={item.reviews} />
          <p className="text-sm font-bold text-[#CF3425]">${item.price}<span className="font-normal text-[#677788] text-xs">/night</span></p>
        </div>
      </div>
    </CardWrapper>
  );
}

// ─── Car Card ────────────────────────────────────────────────────────────────

function CarCard({ item }: { item: Car }) {
  return (
    <CardWrapper>
      <div className="relative h-48 w-full">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
          className="object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-[#111827] text-sm mb-2">{item.name}</h3>
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs text-[#677788]">{item.fuel}</span>
          <span className="text-xs text-[#677788]">·</span>
          <span className="text-xs text-[#677788]">{item.transmission}</span>
          <span className="text-xs text-[#677788]">·</span>
          <span className="text-xs text-[#677788]">{item.mileage}</span>
        </div>
        <div className="flex items-center justify-between">
          <StarRating rating={item.rating} reviews={item.reviews} />
          <p className="text-sm font-bold text-[#CF3425]">${item.price}<span className="font-normal text-[#677788] text-xs">/day</span></p>
        </div>
      </div>
    </CardWrapper>
  );
}

// ─── Cruise Card ─────────────────────────────────────────────────────────────

function CruiseCard({ item }: { item: Cruise }) {
  return (
    <CardWrapper>
      <div className="relative h-48 w-full">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
          className="object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-[#111827] text-sm mb-1">{item.name}</h3>
        <p className="text-xs text-[#677788] mb-2">{item.location}</p>
        <div className="flex items-center justify-between">
          <StarRating rating={item.rating} reviews={item.reviews} />
          <p className="text-sm font-bold text-[#CF3425]">From ${item.price}</p>
        </div>
      </div>
    </CardWrapper>
  );
}

// ─── Tour Card ───────────────────────────────────────────────────────────────

function TourCard({ item }: { item: Tour }) {
  return (
    <CardWrapper>
      <div className="relative h-48 w-full">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
          className="object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-[#111827] text-sm mb-1">{item.name}</h3>
        <p className="text-xs text-[#677788] mb-1">{item.location}</p>
        <p className="text-xs text-[#677788] mb-2">{item.duration}</p>
        <div className="flex items-center justify-between">
          <StarRating rating={item.rating} reviews={item.reviews} />
          <p className="text-sm font-bold text-[#CF3425]">${item.priceFrom}–${item.priceTo}</p>
        </div>
      </div>
    </CardWrapper>
  );
}

// ─── Activity Card ───────────────────────────────────────────────────────────

function ActivityCard({ item }: { item: Activity }) {
  return (
    <CardWrapper>
      <div className="relative h-48 w-full">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
          className="object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-[#111827] text-sm mb-1">{item.name}</h3>
        <p className="text-xs text-[#677788] mb-1">{item.location}</p>
        <p className="text-xs text-[#677788] mb-2">{item.duration}</p>
        <div className="flex items-center justify-between">
          <StarRating rating={item.rating} reviews={item.reviews} />
          <p className="text-sm font-bold text-[#CF3425]">${item.priceFrom}–${item.priceTo}</p>
        </div>
      </div>
    </CardWrapper>
  );
}

// ─── Visa Card ───────────────────────────────────────────────────────────────

function VisaCard({ item }: { item: Visa }) {
  return (
    <CardWrapper>
      <div className="relative h-48 w-full">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
          className="object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-[#111827] text-sm mb-1">{item.name}</h3>
        <p className="text-xs text-[#677788] mb-1">{item.country}</p>
        <p className="text-xs text-[#677788] mb-2">Processing: {item.processing}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-[#677788]">Government Fee</span>
          <p className="text-sm font-bold text-[#CF3425]">${item.price}</p>
        </div>
      </div>
    </CardWrapper>
  );
}

// ─── Tab types ───────────────────────────────────────────────────────────────

type TabKey = "Flights" | "Hotels" | "Cars" | "Cruise" | "Tours" | "Activities" | "Visa";

const TABS: TabKey[] = ["Flights", "Hotels", "Cars", "Cruise", "Tours", "Activities", "Visa"];

// ─── Main Component ──────────────────────────────────────────────────────────

export function TrendingListings() {
  const [activeTab, setActiveTab] = useState<TabKey>("Flights");

  function renderCards() {
    switch (activeTab) {
      case "Flights":
        return flights.map((item) => <FlightCard key={item.id} item={item} />);
      case "Hotels":
        return hotels.map((item) => <HotelCard key={item.id} item={item} />);
      case "Cars":
        return cars.map((item) => <CarCard key={item.id} item={item} />);
      case "Cruise":
        return cruises.map((item) => <CruiseCard key={item.id} item={item} />);
      case "Tours":
        return tours.map((item) => <TourCard key={item.id} item={item} />);
      case "Activities":
        return activities.map((item) => <ActivityCard key={item.id} item={item} />);
      case "Visa":
        return visas.map((item) => <VisaCard key={item.id} item={item} />);
      default:
        return null;
    }
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <h2 className="text-4xl font-bold text-[#111827] text-center mb-2">
          Trending Listings &amp; Best Sellers
        </h2>
        <p className="text-[#677788] text-center mb-8">
          Explore our top-rated listings across all travel categories
        </p>

        {/* Tab Navigation */}
        <div className="flex justify-center gap-2 flex-wrap mb-8">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={
                activeTab === tab
                  ? "bg-[#CF3425] text-white rounded-[40px] px-5 py-2 text-sm font-medium border-none cursor-pointer"
                  : "bg-[#F3F4F6] text-[#4E5561] rounded-[40px] px-5 py-2 text-sm font-medium border-none cursor-pointer hover:bg-[#CF3425] hover:text-white transition-colors"
              }
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {renderCards()}
        </div>
      </div>
    </section>
  );
}
