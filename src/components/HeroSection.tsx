"use client";
import { useState } from "react";
import {
  Plane, Building2, Car, Ship, MapPin, Bus, Activity, FileText, Users,
  Search, ChevronDown,
} from "lucide-react";

type Tab = {
  id: string;
  label: string;
  icon: React.ReactNode;
};

const TABS: Tab[] = [
  { id: "flights", label: "Flights", icon: <Plane size={16} /> },
  { id: "hotels", label: "Hotels", icon: <Building2 size={16} /> },
  { id: "cars", label: "Cars", icon: <Car size={16} /> },
  { id: "cruise", label: "Cruise", icon: <Ship size={16} /> },
  { id: "tour", label: "Tour", icon: <MapPin size={16} /> },
  { id: "bus", label: "Bus", icon: <Bus size={16} /> },
  { id: "activity", label: "Activity", icon: <Activity size={16} /> },
  { id: "visa", label: "Visa", icon: <FileText size={16} /> },
  { id: "guide", label: "Guide", icon: <Users size={16} /> },
];

function SearchButton() {
  return (
    <button
      className="flex items-center gap-2 px-8 py-3 text-sm font-semibold text-white rounded-[40px] transition-colors"
      style={{ backgroundColor: "#CF3425" }}
      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#b82e1f")}
      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#CF3425")}
    >
      <Search size={16} />
      Search
    </button>
  );
}

function InputField({ label, type = "text", placeholder }: { label: string; type?: string; placeholder?: string }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-[#677788]">{label}</label>
      <input
        type={type}
        placeholder={placeholder ?? label}
        className="border border-[#E5E7EB] rounded-lg px-3 py-2.5 text-sm text-[#111827] w-full focus:outline-none focus:border-[#CF3425] bg-white"
      />
    </div>
  );
}

function SelectField({ label, options }: { label: string; options: string[] }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-[#677788]">{label}</label>
      <div className="relative">
        <select className="w-full appearance-none border border-[#E5E7EB] rounded-lg px-3 py-2.5 text-sm text-[#111827] focus:outline-none focus:border-[#CF3425] bg-white pr-8">
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
        <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#677788] pointer-events-none" />
      </div>
    </div>
  );
}

function FlightsForm() {
  const [tripType, setTripType] = useState<"oneway" | "roundtrip">("roundtrip");
  return (
    <div className="space-y-4">
      <div className="flex gap-4 text-sm">
        {(["oneway", "roundtrip"] as const).map((t) => (
          <label key={t} className="flex items-center gap-1.5 cursor-pointer">
            <input type="radio" checked={tripType === t} onChange={() => setTripType(t)} className="accent-[#CF3425]" />
            <span className="text-[#111827] font-medium capitalize">{t === "oneway" ? "One Way" : "Round Trip"}</span>
          </label>
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <InputField label="From" placeholder="Departure city" />
        <InputField label="To" placeholder="Destination city" />
        <InputField label="Departure" type="date" />
        {tripType === "roundtrip" && <InputField label="Return" type="date" />}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <InputField label="Travelers" placeholder="1 Adult" />
        <SelectField label="Cabin Class" options={["Economy", "Premium Economy", "Business", "First Class"]} />
        <div className="flex items-end"><SearchButton /></div>
      </div>
    </div>
  );
}

function HotelsForm() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      <InputField label="Location" placeholder="City or property" />
      <InputField label="Check-in" type="date" />
      <InputField label="Check-out" type="date" />
      <SelectField label="Room Type" options={["Single", "Double", "Deluxe", "Suite"]} />
      <InputField label="Guests" placeholder="2 Guests, 1 Room" />
      <SelectField label="Property Type" options={["Villa", "Condo", "Cabin", "Apartment"]} />
      <div className="col-span-2 flex items-end"><SearchButton /></div>
    </div>
  );
}

function CarsForm() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      <InputField label="Pickup Location" placeholder="City or airport" />
      <InputField label="Drop-off Location" placeholder="City or airport" />
      <InputField label="Pickup Date" type="date" />
      <InputField label="Return Date" type="date" />
      <div className="flex items-end"><SearchButton /></div>
    </div>
  );
}

function SimpleForm({ fields }: { fields: Array<{ label: string; type?: string; placeholder?: string }> }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {fields.map((f) => <InputField key={f.label} {...f} />)}
      <div className="flex items-end"><SearchButton /></div>
    </div>
  );
}

const FORMS: Record<string, React.ReactNode> = {
  flights: <FlightsForm />,
  hotels: <HotelsForm />,
  cars: <CarsForm />,
  cruise: <SimpleForm fields={[{ label: "Destination", placeholder: "Select destination" }, { label: "Start Date", type: "date" }, { label: "End Date", type: "date" }, { label: "Travelers", placeholder: "2 Guests" }]} />,
  tour: <SimpleForm fields={[{ label: "Destination", placeholder: "Select destination" }, { label: "Date", type: "date" }, { label: "Travelers", placeholder: "2 Guests" }]} />,
  bus: <SimpleForm fields={[{ label: "From", placeholder: "Departure city" }, { label: "To", placeholder: "Destination city" }, { label: "Date", type: "date" }, { label: "Passengers", placeholder: "1 Passenger" }]} />,
  activity: <SimpleForm fields={[{ label: "Location", placeholder: "Select location" }, { label: "Activity Type", placeholder: "Scuba Diving..." }, { label: "Date", type: "date" }, { label: "Guests", placeholder: "2 Guests" }]} />,
  visa: <SimpleForm fields={[{ label: "Destination Country", placeholder: "Select country" }, { label: "Visa Type", placeholder: "Tourist" }, { label: "Citizenship", placeholder: "Select country" }, { label: "Travelers", placeholder: "1 Person" }]} />,
  guide: <SimpleForm fields={[{ label: "Destination", placeholder: "Select destination" }, { label: "Start Date", type: "date" }, { label: "End Date", type: "date" }, { label: "Guests", placeholder: "2 Guests" }]} />,
};

export function HeroSection() {
  const [activeTab, setActiveTab] = useState("flights");

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* YouTube video background */}
      <div className="absolute inset-0 w-full h-full">
        <iframe
          src="https://www.youtube-nocookie.com/embed/Mf_nGEPIsQ8?autoplay=1&mute=1&loop=1&controls=0&playlist=Mf_nGEPIsQ8&playsinline=1&rel=0&showinfo=0"
          className="absolute inset-0 w-full h-full scale-[1.3] pointer-events-none"
          allow="autoplay; encrypted-media"
          allowFullScreen
          style={{ border: "none" }}
          title="Hero background video"
        />
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 pt-32 pb-16">
        <div className="text-center mb-10">
          <h1
            className="text-white font-bold mb-4"
            style={{ fontSize: "clamp(36px, 6vw, 64px)", letterSpacing: "6px", textTransform: "uppercase" }}
          >
            Adventure
          </h1>
          <p className="text-white/90 text-lg md:text-xl font-medium">
            Find Your Perfect Trip — Book Flights, Hotels, Tours &amp; More
          </p>
        </div>

        {/* Tab navigation */}
        <div
          className="flex flex-nowrap overflow-x-auto gap-1 rounded-lg p-1.5 mb-4 scrollbar-hide"
          style={{ backdropFilter: "blur(10px)", backgroundColor: "rgba(255,255,255,0.15)" }}
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex-shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-md text-sm font-medium transition-all whitespace-nowrap"
              style={{
                backgroundColor: activeTab === tab.id ? "#CF3425" : "transparent",
                color: "#ffffff",
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search form */}
        <div className="bg-white/95 rounded-xl p-6 backdrop-blur">
          {FORMS[activeTab]}
        </div>
      </div>
    </section>
  );
}
