import Image from "next/image";
import { MapPin, Clock, Users } from "lucide-react";

interface Tour {
  name: string;
  location: string;
  duration: string;
  guests: number;
  priceFrom: number;
  priceTo: number;
  rating: number;
  reviews: number;
  image: string;
}

const tours: Tour[] = [
  { name: "Serene Bay", location: "Bold Street, Liverpool", duration: "3 Days, 2 Nights", guests: 8, priceFrom: 450, priceTo: 520, rating: 4.9, reviews: 67, image: "/images/img/tours/tours-36.jpg" },
  { name: "Coastal Retreat", location: "Highway 1, Malibu", duration: "5 Days, 4 Nights", guests: 10, priceFrom: 850, priceTo: 950, rating: 4.8, reviews: 42, image: "/images/img/tours/tours-37.jpg" },
  { name: "Mountain Escape", location: "Ridge Road, Denver", duration: "2 Days, 1 Night", guests: 6, priceFrom: 300, priceTo: 350, rating: 4.6, reviews: 30, image: "/images/img/tours/tours-38.jpg" },
  { name: "Urban Oasis", location: "City Center, New York", duration: "4 Days, 3 Nights", guests: 8, priceFrom: 700, priceTo: 800, rating: 4.7, reviews: 55, image: "/images/img/tours/tour-thumb-06.jpg" },
];

export function RecommendedTours() {
  return (
    <section className="py-16 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-[#111827] text-center mb-2">
          Recommended Tours &amp; Highlights
        </h2>
        <p className="text-[#677788] text-center mb-12">
          Handpicked tours crafted for unforgettable experiences
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tours.map((tour) => (
            <div
              key={tour.name}
              className="rounded-[10px] overflow-hidden bg-white shadow-[0px_4px_24px_0px_rgba(194,194,194,0.25)] hover:shadow-[0px_8px_40px_0px_rgba(194,194,194,0.5)] transition-shadow"
            >
              {/* Image area */}
              <div className="relative h-[220px]">
                <Image
                  src={tour.image}
                  alt={tour.name}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                  className="object-cover"
                />
                <span className="absolute top-3 right-3 bg-[#CF3425] text-white text-xs font-semibold px-2.5 py-1 rounded">
                  ${tour.priceFrom} - ${tour.priceTo}
                </span>
              </div>
              {/* Card body */}
              <div className="p-4">
                <h3 className="font-semibold text-[#111827] text-base mb-1">{tour.name}</h3>
                <p className="text-xs text-[#677788] flex items-center gap-1 mb-3">
                  <MapPin size={12} />
                  {tour.location}
                </p>
                <div className="flex gap-4 text-xs text-[#4E5561] mb-3">
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {tour.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users size={12} />
                    {tour.guests} guests
                  </span>
                </div>
                <div className="flex items-center gap-1 text-xs text-[#4E5561]">
                  <span className="text-[#FFCA18]">★</span>
                  <span className="font-medium">{tour.rating}</span>
                  <span className="text-[#677788]">({tour.reviews} reviews)</span>
                </div>
                <p className="text-[#CF3425] font-semibold text-base mt-2">
                  From ${tour.priceFrom}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
