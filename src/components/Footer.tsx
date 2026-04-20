"use client";

import Image from "next/image";
import { Phone, Mail } from "lucide-react";

const quickLinks = ["Home", "Hotels", "Tours", "Car Rentals", "Cruise", "Activities"];
const supportLinks = ["Help Center", "FAQ", "Contact Us", "Terms & Conditions", "Privacy Policy"];

export function Footer() {
  return (
    <footer
      className="bg-[#212E47] text-white pt-16 pb-8 relative overflow-hidden"
      style={{
        backgroundImage: "url('/images/img/bg/footer-bg-03.png')",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right center",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        {/* Col 1: Company */}
        <div>
          <Image
            src="/images/img/logo.svg"
            alt="DreamsTour"
            width={140}
            height={36}
            className="mb-4"
            style={{ width: 140, height: 36 }}
          />
          <p className="text-sm text-white/70 leading-relaxed mb-4">
            Your trusted travel partner for unforgettable journeys across the globe.
          </p>

          <div className="flex items-center gap-2 text-sm text-white/70 mb-2">
            <Phone className="w-4 h-4 flex-shrink-0" />
            <span>+1 56589 54598</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-white/70 mb-2">
            <Phone className="w-4 h-4 flex-shrink-0" />
            <span>+1 56569 54698</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-white/70 mb-2">
            <Mail className="w-4 h-4 flex-shrink-0" />
            <span>info@example.com</span>
          </div>

          <div className="flex gap-3 mt-4">
            <Image
              src="/images/img/icons/googleplay-white.svg"
              alt="Google Play"
              width={100}
              height={30}
              style={{ width: 100, height: 30 }}
            />
            <Image
              src="/images/img/icons/appstore-white.svg"
              alt="App Store"
              width={100}
              height={30}
              style={{ width: 100, height: 30 }}
            />
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
            Quick Links
          </h3>
          <nav>
            {quickLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="block text-sm text-white/70 hover:text-[#CF3425] mb-2.5 transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>
        </div>

        {/* Col 3: Customer Support */}
        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
            Customer Support
          </h3>
          <nav>
            {supportLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="block text-sm text-white/70 hover:text-[#CF3425] mb-2.5 transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>
        </div>

        {/* Col 4: Newsletter */}
        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
            Newsletter
          </h3>
          <p className="text-sm text-white/70 mb-4">
            Subscribe to get travel deals and latest updates.
          </p>
          <form onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2.5 text-sm text-white placeholder-white/50 focus:outline-none focus:border-[#CF3425] mb-3"
            />
            <button
              type="submit"
              className="w-full bg-[#CF3425] hover:bg-[#b82e1f] text-white rounded-[40px] py-2.5 text-sm font-medium transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-4 border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
        <p className="text-sm text-white/50">
          Copyright &copy; 2026 DreamsTour. All Rights Reserved.
        </p>
        <div className="flex gap-4">
          <a
            href="#"
            className="text-sm text-white/50 hover:text-[#CF3425] transition-colors"
          >
            Legal Notice
          </a>
          <a
            href="#"
            className="text-sm text-white/50 hover:text-[#CF3425] transition-colors"
          >
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
