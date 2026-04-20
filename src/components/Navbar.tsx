"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Heart, Menu, X, ChevronDown } from "lucide-react";

const NAV_LINKS = ["Home", "Flight", "Hotel", "Car", "Cruise", "Tour", "Bus", "Pages", "Contact"];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{ transition: "all 0.5s" }}
    >
      {/* Top bar */}
      <div className="bg-[#212E47] text-white text-xs py-2 hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 cursor-pointer hover:text-[#CF3425] transition-colors">
              <Image
                src="/images/img/flags/us-flag.svg"
                alt="ENG"
                width={16}
                height={12}
                style={{ width: 16, height: 12 }}
              />
              ENG
            </span>
            <span className="flex items-center gap-1.5 cursor-pointer hover:text-[#CF3425] transition-colors">
              <Image
                src="/images/img/flags/arab-flag.svg"
                alt="ARA"
                width={16}
                height={12}
                style={{ width: 16, height: 12 }}
              />
              ARA
            </span>
            <span className="flex items-center gap-1.5 cursor-pointer hover:text-[#CF3425] transition-colors">
              <Image
                src="/images/img/flags/france-flag.svg"
                alt="FRA"
                width={16}
                height={12}
                style={{ width: 16, height: 12 }}
              />
              FRA
            </span>
            <span className="mx-2 text-white/30">|</span>
            <span className="cursor-pointer hover:text-[#CF3425] transition-colors">USD</span>
            <span className="cursor-pointer hover:text-[#CF3425] transition-colors">YEN</span>
            <span className="cursor-pointer hover:text-[#CF3425] transition-colors">EURO</span>
          </div>
          <div className="flex items-center gap-4 text-white/70">
            <span className="hover:text-white cursor-pointer">Help Center</span>
            <span className="hover:text-white cursor-pointer">Support</span>
            <span className="hover:text-white cursor-pointer">Wishlist (0)</span>
            <span className="hover:text-white cursor-pointer">Download App</span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav
        className="w-full"
        style={{
          backgroundColor: scrolled ? "#ffffff" : "transparent",
          boxShadow: scrolled ? "0px 4.4px 20px -1px rgba(19,16,34,0.05)" : "none",
          transition: "all 0.5s",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex-shrink-0">
            <Image
              src={scrolled ? "/images/img/logo-dark.svg" : "/images/img/logo.svg"}
              alt="DreamsTour"
              width={140}
              height={36}
              style={{ width: 140, height: 36 }}
            />
          </a>

          {/* Desktop nav links */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="flex items-center gap-0.5 px-3 py-2 text-sm font-medium transition-colors"
                  style={{ color: scrolled ? "#111827" : "#ffffff" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#CF3425")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = scrolled ? "#111827" : "#ffffff")}
                >
                  {link}
                  {["Home", "Flight", "Hotel", "Car", "Cruise", "Tour", "Bus", "Pages"].includes(link) && (
                    <ChevronDown size={14} />
                  )}
                </a>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              className="flex items-center gap-1.5 px-2 py-2 transition-colors"
              style={{ color: scrolled ? "#111827" : "#ffffff" }}
            >
              <Heart size={18} />
              <span className="text-xs font-medium">0</span>
            </button>
            <a
              href="#"
              className="px-4 py-1.5 text-sm font-medium rounded-[40px] border transition-colors"
              style={{
                borderColor: "#CF3425",
                color: "#CF3425",
              }}
            >
              Sign In
            </a>
            <a
              href="#"
              className="px-4 py-1.5 text-sm font-medium rounded-[40px] transition-colors"
              style={{ backgroundColor: "#CF3425", color: "#ffffff" }}
            >
              Register
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2"
            style={{ color: scrolled ? "#111827" : "#ffffff" }}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-[#E5E7EB] py-4 px-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href="#"
                className="block py-2.5 text-sm font-medium text-[#111827] hover:text-[#CF3425] border-b border-[#F3F4F6] last:border-0"
              >
                {link}
              </a>
            ))}
            <div className="flex gap-3 mt-4">
              <a href="#" className="flex-1 text-center py-2 text-sm font-medium rounded-[40px] border border-[#CF3425] text-[#CF3425]">
                Sign In
              </a>
              <a href="#" className="flex-1 text-center py-2 text-sm font-medium rounded-[40px] bg-[#CF3425] text-white">
                Register
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
