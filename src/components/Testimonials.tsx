"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    id: "t1",
    name: "Wayne Stafford",
    location: "Detroit, MI",
    rating: 5.0,
    review: "Incredible tours and a welcoming vibe.",
    avatar: "/images/img/users/user-01.jpg",
  },
  {
    id: "t2",
    name: "Michael Smith",
    location: "San Francisco, CA",
    rating: 4.9,
    review:
      "First-rate travel planning! When I needed help, their team replied quickly and gave clear advice. I highly recommend them.",
    avatar: "/images/img/users/user-04.jpg",
  },
  {
    id: "t3",
    name: "Denise Tobin",
    location: "San Antonio, TX",
    rating: 5.0,
    review: "Real experiences and clear prices, they tick all the right boxes.",
    avatar: "/images/img/users/user-06.jpg",
  },
  {
    id: "t4",
    name: "Rudy Novack",
    location: "Nashville, TN",
    rating: 4.9,
    review:
      "Great travel planning with the ease of booking from home. The online team is friendly and helpful. Truly dependable.",
    avatar: "/images/img/users/user-07.jpg",
  },
  {
    id: "t5",
    name: "Linda Oatman",
    location: "Minneapolis, MN",
    rating: 5.0,
    review: "Booking to arrival was smooth and easy.",
    avatar: "/images/img/users/user-08.jpg",
  },
  {
    id: "t6",
    name: "Walter Donner",
    location: "Minneapolis, MN",
    rating: 5.0,
    review: "A simple and easy experience. Fast booking, reliable experiences, and excellent support.",
    avatar: "/images/img/users/user-09.jpg",
  },
  {
    id: "t7",
    name: "Clarence Johnson",
    location: "Atlanta, GA",
    rating: 4.9,
    review: "Excellent service from start to finish. They really care.",
    avatar: "/images/img/users/user-10.jpg",
  },
  {
    id: "t8",
    name: "Melissa Walls",
    location: "Dallas, TX",
    rating: 5.0,
    review: "Fast booking, reliable experiences, and excellent support.",
    avatar: "/images/img/users/user-12.jpg",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const visibleCount = 3;
  const maxIndex = testimonials.length - visibleCount;

  function prev() {
    setIndex((i) => Math.max(0, i - 1));
  }

  function next() {
    setIndex((i) => Math.min(maxIndex, i + 1));
  }

  const visible = testimonials.slice(index, index + visibleCount);

  return (
    <section className="py-16 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-[#111827] text-center mb-2">
          What Our Customers Say
        </h2>
        <p className="text-[#677788] text-center mb-10">
          Real experiences from our happy travelers
        </p>

        <div className="flex items-center gap-4">
          {/* Prev button */}
          <button
            onClick={prev}
            disabled={index === 0}
            aria-label="Previous testimonials"
            className="w-10 h-10 rounded-full border-2 border-[#E5E7EB] bg-white flex items-center justify-center hover:bg-[#CF3425] hover:text-white hover:border-[#CF3425] transition-all flex-shrink-0 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-inherit disabled:hover:border-[#E5E7EB]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Cards */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-hidden">
            {visible.map((t) => (
              <div
                key={t.id}
                className="bg-white rounded-[10px] p-6 shadow-[0px_4px_24px_0px_rgba(194,194,194,0.25)] flex flex-col gap-3 flex-shrink-0"
              >
                {/* Avatar + name */}
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 flex-shrink-0">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      fill
                      className="rounded-full object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-[#111827] text-sm">{t.name}</p>
                    <p className="text-xs text-[#677788]">{t.location}</p>
                  </div>
                </div>

                {/* Stars */}
                <div className="text-[#FFCA18] text-sm" aria-label={`${t.rating} out of 5 stars`}>
                  ★★★★★
                </div>

                {/* Review */}
                <p className="text-sm text-[#4E5561] leading-relaxed italic">{t.review}</p>
              </div>
            ))}
          </div>

          {/* Next button */}
          <button
            onClick={next}
            disabled={index >= maxIndex}
            aria-label="Next testimonials"
            className="w-10 h-10 rounded-full border-2 border-[#E5E7EB] bg-white flex items-center justify-center hover:bg-[#CF3425] hover:text-white hover:border-[#CF3425] transition-all flex-shrink-0 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-inherit disabled:hover:border-[#E5E7EB]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
