import Image from "next/image";
import { MapPin } from "lucide-react";

interface Guide {
  name: string;
  location: string;
  avatar: string;
}

const guides: Guide[] = [
  { name: "Anthony Perez", location: "Chicago", avatar: "/images/img/users/user-lg-35.jpg" },
  { name: "Olivia Martinez", location: "Tokyo", avatar: "/images/img/users/user-lg-36.jpg" },
  { name: "Tyler Morgan", location: "Bangkok", avatar: "/images/img/users/user-lg-37.jpg" },
  { name: "Karen Perez", location: "Singapore", avatar: "/images/img/users/user-lg-38.jpg" },
];

export function FeaturedGuides() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-[#111827] text-center mb-2">Featured Guides</h2>
        <p className="text-[#677788] text-center mb-12">
          Meet our expert guides ready to make your journey extraordinary
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {guides.map((guide) => (
            <div
              key={guide.name}
              className="flex flex-col items-center text-center p-8 bg-white rounded-[10px] shadow-[0px_4px_24px_0px_rgba(194,194,194,0.25)] hover:shadow-[0px_8px_40px_0px_rgba(194,194,194,0.5)] transition-shadow"
            >
              <Image
                src={guide.avatar}
                alt={guide.name}
                width={100}
                height={100}
                className="rounded-full object-cover border-4 border-[#E5E7EB] mb-4"
                style={{ width: 100, height: 100 }}
              />
              <h3 className="font-semibold text-[#111827] text-lg">{guide.name}</h3>
              <p className="text-sm text-[#677788] flex items-center justify-center gap-1 mt-1">
                <MapPin size={14} />
                {guide.location}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
