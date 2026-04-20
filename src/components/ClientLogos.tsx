import Image from "next/image";

const logos = [
  { src: "/images/img/clients/client-01.svg", alt: "Client logo 1" },
  { src: "/images/img/clients/client-02.svg", alt: "Client logo 2" },
  { src: "/images/img/clients/client-03.svg", alt: "Client logo 3" },
  { src: "/images/img/clients/client-05.svg", alt: "Client logo 5" },
  { src: "/images/img/clients/client-06.svg", alt: "Client logo 6" },
  { src: "/images/img/clients/client-07.svg", alt: "Client logo 7" },
];

export function ClientLogos() {
  return (
    <section className="py-12 border-t border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-sm text-[#677788] text-center mb-8">
          Trusted by leading travel brands worldwide
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16">
          {logos.map((logo) => (
            <Image
              key={logo.src}
              src={logo.src}
              alt={logo.alt}
              width={120}
              height={40}
              className="opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
              style={{ width: 120, height: 40 }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
