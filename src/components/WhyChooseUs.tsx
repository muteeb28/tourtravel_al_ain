import { Map, ClipboardList, Star, Globe, Headphones, Leaf, Compass } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Feature {
  icon: LucideIcon;
  title: string;
  desc: string;
}

const features: Feature[] = [
  { icon: Map, title: "Personalized Itineraries", desc: "We craft custom travel plans tailored to your preferences and budget." },
  { icon: ClipboardList, title: "Comprehensive Planning", desc: "From flights to accommodations, we handle every detail of your journey." },
  { icon: Star, title: "Expert Guidance", desc: "Our experienced travel experts provide insider knowledge and tips." },
  { icon: Globe, title: "Local Experience", desc: "Connect with authentic local cultures and hidden gems worldwide." },
  { icon: Headphones, title: "Customer Support", desc: "24/7 dedicated support to assist you at every step of your trip." },
  { icon: Leaf, title: "Sustainability Efforts", desc: "We promote eco-friendly travel options to protect our planet." },
  { icon: Compass, title: "Multiple Regions", desc: "Explore destinations across all continents with our extensive network." },
];

export function WhyChooseUs() {
  return (
    <section className="py-16 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-[#111827] text-center mb-2">Why Choose Us</h2>
        <p className="text-[#677788] text-center mb-12">
          Discover why thousands of travelers choose DreamsTour for their journeys
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="flex flex-col items-center text-center p-8 bg-white rounded-[10px] transition-all duration-300 hover:-translate-y-1 shadow-[0px_4px_24px_0px_rgba(194,194,194,0.25)]"
              >
                <div className="w-16 h-16 rounded-full bg-[rgba(207,52,37,0.1)] flex items-center justify-center mb-4">
                  <Icon size={28} color="#CF3425" />
                </div>
                <h3 className="text-lg font-semibold text-[#111827] mb-2">{feature.title}</h3>
                <p className="text-sm text-[#677788] leading-relaxed">{feature.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
