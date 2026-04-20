import Image from "next/image";
import { Calendar } from "lucide-react";

const posts = [
  {
    id: "b1",
    title: "Essential Travel Tips to Plan Stress Free Trips",
    category: "Travel Tips",
    date: "15 Apr 2026",
    image: "/images/img/tours/tour-thumb-06.jpg",
  },
  {
    id: "b2",
    title: "Best Hotels and Unique Stays for Comfortable, Luxurious Journeys",
    category: "Hotels & Stays",
    date: "21 Mar 2026",
    image: "/images/img/tours/tour-thumb-07.jpg",
  },
  {
    id: "b3",
    title: "Top Adventure Travel Experiences for Thrill Seekers Across the Globe",
    category: "Adventure Travel",
    date: "22 Feb 2026",
    image: "/images/img/tours/tour-thumb-08.jpg",
  },
];

export function Blog() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-[#111827] text-center mb-2">
          Latest Travel Insights
        </h2>
        <p className="text-[#677788] text-center mb-10">
          Tips, guides, and inspiration for your next adventure
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <article
              key={post.id}
              className="rounded-[10px] overflow-hidden bg-white shadow-[0px_4px_24px_0px_rgba(194,194,194,0.25)] hover:shadow-[0px_8px_40px_0px_rgba(194,194,194,0.5)] transition-shadow group"
            >
              {/* Image area */}
              <div className="relative h-[220px] overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Category badge */}
                <span className="absolute top-3 left-3 bg-[#CF3425] text-white text-xs font-medium px-2.5 py-1 rounded z-10">
                  {post.category}
                </span>
              </div>

              {/* Card body */}
              <div className="p-5">
                <div className="text-xs text-[#677788] mb-2 flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  <span>{post.date}</span>
                </div>
                <h3 className="text-base font-semibold text-[#111827] leading-snug mb-3 hover:text-[#CF3425] cursor-pointer transition-colors">
                  {post.title}
                </h3>
                <a
                  href="#"
                  className="text-[#CF3425] text-sm font-medium hover:underline"
                  aria-label={`Read more about ${post.title}`}
                >
                  Read More →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
