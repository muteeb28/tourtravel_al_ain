import Image from "next/image";

interface Destination {
  name: string;
  image: string;
}

const destinations: Destination[] = [
  { name: "Denmark", image: "/images/img/destination/destination-48.jpg" },
  { name: "Indonesia", image: "/images/img/destination/destination-49.jpg" },
  { name: "Romania", image: "/images/img/destination/destination-50.jpg" },
  { name: "Mexico", image: "/images/img/destination/destination-51.jpg" },
  { name: "Germany", image: "/images/img/destination/destination-52.jpg" },
  { name: "Belgium", image: "/images/img/destination/destination-53.jpg" },
];

export function Destinations() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-[#111827] text-center mb-2">
          Experience Iconic Destinations
        </h2>
        <p className="text-[#677788] text-center mb-12">
          Explore the world&apos;s most breathtaking places
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {destinations.map((dest) => (
            <div
              key={dest.name}
              className="relative overflow-hidden rounded-[10px] cursor-pointer group h-[220px]"
            >
              <Image
                src={dest.image}
                alt={dest.name}
                fill
                sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 17vw"
                className="object-cover group-hover:scale-105 transition-transform duration-[400ms]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <span className="absolute bottom-3 left-3 text-white font-semibold text-base">
                {dest.name}
              </span>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-8">
          <button className="border-2 border-[#CF3425] text-[#CF3425] hover:bg-[#CF3425] hover:text-white rounded-[40px] px-8 py-2.5 font-semibold text-sm transition-colors">
            View All
          </button>
        </div>
      </div>
    </section>
  );
}
