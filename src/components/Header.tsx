"use client";

import React, { useState, useEffect } from "react";
import { LogoIcon, MenuIcon, CloseIcon } from "./Icons";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Integrations", href: "#integrations" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <LogoIcon className="w-8 h-8 text-whatsapp" />
            <span
              className={`text-xl font-bold transition-colors duration-300 ${
                scrolled ? "text-navy-500" : "text-white"
              }`}
            >
              WhatsConnect
            </span>
          </a>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 hover:text-whatsapp ${
                  scrolled ? "text-navy-300" : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#login"
              className={`text-sm font-medium transition-colors duration-200 ${
                scrolled ? "text-navy-400 hover:text-navy-500" : "text-white/80 hover:text-white"
              }`}
            >
              Log In
            </a>
            <a href="#get-started" className="btn-gradient text-sm px-5 py-2.5">
              Get Started
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <CloseIcon
                className={`w-6 h-6 ${scrolled ? "text-navy-500" : "text-white"}`}
              />
            ) : (
              <MenuIcon
                className={`w-6 h-6 ${scrolled ? "text-navy-500" : "text-white"}`}
              />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white shadow-lg border-t border-gray-100 px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block px-4 py-3 text-sm font-medium text-navy-400 hover:text-whatsapp hover:bg-gray-50 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-gray-100 space-y-2">
            <a
              href="#login"
              className="block px-4 py-3 text-sm font-medium text-navy-400 hover:text-navy-500 rounded-lg transition-colors text-center"
            >
              Log In
            </a>
            <a
              href="#get-started"
              className="btn-gradient w-full text-sm py-2.5"
            >
              Get Started
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
