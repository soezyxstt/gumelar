"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY < 50) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setIsVisible(false); // scroll down
      } else {
        setIsVisible(true); // scroll up
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

  return (
    <div 
      className={`fixed left-1/2 z-50 w-full max-w-7xl -translate-x-1/2 px-4 transition-all duration-300 ease-in-out ${
        isVisible ? "top-6 translate-y-0 opacity-100" : "top-6 -translate-y-[120%] opacity-0 pointer-events-none"
      }`}
    >
      <nav className="relative flex h-[64px] items-center justify-between rounded-full border border-[#c6a87cad]/30 bg-gradient-to-r from-[#0F402A]/30 to-[#D6B26E]/30 px-4 backdrop-blur-md sm:px-6">
        
        {/* Logo Section */}
        <div className="flex w-1/3 items-center justify-start gap-3">
          <div className="flex h-10 w-10 overflow-hidden items-center justify-center relative">
            <Image 
              src="/logo.svg" 
              alt="Logo" 
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden w-1/3 items-center justify-center gap-8 md:flex">
          <Link 
            href="/" 
            className="border-b border-[#c6a87c] text-[#c6a87c] font-medium transition-colors hover:text-[#e2c18f]"
          >
            Beranda
          </Link>
          <Link 
            href="/ormada" 
            className="text-gray-200 transition-colors hover:text-[#c6a87c]"
          >
            Ormada
          </Link>
          <Link 
            href="/merchandise" 
            className="text-gray-200 transition-colors hover:text-[#c6a87c]"
          >
            Merchandise
          </Link>
          <Link 
            href="/tentang-kami" 
            className="text-gray-200 transition-colors hover:text-[#c6a87c]"
          >
            Tentang Kami
          </Link>
        </div>

        {/* Search Bar */}
        <div className="flex w-1/3 items-center justify-end">
          <div className="relative flex items-center">
            <svg
              className="absolute left-2.5 z-10 h-3.5 w-3.5 text-gray-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search"
              className="relative h-8 w-24 rounded-full border border-gray-200 bg-white pl-8 pr-3 text-sm text-black shadow-sm transition-all focus:w-32 focus:md:w-40 focus:border-[#c6a87c] focus:outline-none focus:ring-1 focus:ring-[#c6a87c] sm:w-28 md:w-36"
            />
          </div>
        </div>
      </nav>
    </div>
  );
}
