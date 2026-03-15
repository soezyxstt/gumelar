"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Countdown() {
  const targetDate = new Date("2026-03-15T15:00:00+07:00").getTime();
  
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Jalankan satu kali segera untuk mencegah flash nilai di awal jika ada initial difference
    const computeDifference = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;
      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return false; // Time's up
      } else {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
        return true;
      }
    };
    
    // hitung langsung saat mount
    const shouldContinue = computeDifference();
    
    if (!shouldContinue) return;
    
    const interval = setInterval(() => {
      const continueCounting = computeDifference();
      if (!continueCounting) {
        clearInterval(interval);
      }
    }, 1000);
    
    return () => clearInterval(interval);
  }, [targetDate]);

  if (!isMounted) {
    // Placeholder untuk mengatasi error hydration (render SSR vs Client)
    return (
      <div className="flex w-full flex-col items-center">
        <h2 className="mb-10 text-center text-4xl font-semibold text-[#5c3c27] md:text-5xl">
          Hitung Mundur
        </h2>
        <div className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0b3020] to-[#2f533a] p-8 shadow-2xl md:p-12 lg:p-16 h-[500px]"></div>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col items-center">
      {/* Title */}
      <h2 className="mb-10 text-center text-4xl font-semibold text-[#5c3c27] md:text-[44px]">
        Hitung Mundur
      </h2>
      
      {/* Card */}
      <div className="relative flex w-full max-w-5xl flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-r from-[#173e26] to-[#4b6b45] p-10 pt-10 pb-16 shadow-2xl md:rounded-[2rem] lg:min-h-[440px]">
        
        {/* Background Pattern */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center opacity-40 mix-blend-overlay"
          style={{ backgroundImage: "url('/HeroBG.svg')" }}
        ></div>
        
        {/* Card Content */}
        <div className="relative z-10 flex w-full flex-col items-center text-center">
          
          {/* Logo */}
          <div className="mb-8 relative flex h-16 w-16 items-center justify-center md:h-20 md:w-20">
            <Image 
              src="/logo.svg" 
              alt="Logo Hitung Mundur" 
              fill
              className="object-contain brightness-0 invert" 
            />
          </div>
          
          {/* Countdown Container */}
          <div className="mb-10 w-full max-w-[800px] overflow-hidden rounded-xl border border-[#c6a87c]/50 bg-white/10 px-6 py-6 backdrop-blur-md sm:px-12 md:py-8">
            <div className="flex w-full items-center justify-between text-[#fcf5e0]">
              {/* Box HARI */}
              <div className="flex w-1/4 flex-col items-center">
                <span className="text-3xl font-medium sm:text-5xl md:text-6xl">{timeLeft.days.toString().padStart(2, '0')}</span>
                <span className="mt-2 text-[10px] font-semibold tracking-[0.2em] sm:text-xs md:mt-3 md:text-sm">HARI</span>
              </div>
              
              <span className="text-2xl font-light text-[#c6a87c]/80 sm:text-4xl md:text-5xl">:</span>
              
              {/* Box JAM */}
              <div className="flex w-1/4 flex-col items-center">
                <span className="text-3xl font-medium sm:text-5xl md:text-6xl">{timeLeft.hours.toString().padStart(2, '0')}</span>
                <span className="mt-2 text-[10px] font-semibold tracking-[0.2em] sm:text-xs md:mt-3 md:text-sm">JAM</span>
              </div>
              
              <span className="text-2xl font-light text-[#c6a87c]/80 sm:text-4xl md:text-5xl">:</span>
              
              {/* Box MENIT */}
              <div className="flex w-1/4 flex-col items-center">
                <span className="text-3xl font-medium sm:text-5xl md:text-6xl">{timeLeft.minutes.toString().padStart(2, '0')}</span>
                <span className="mt-2 text-[10px] font-semibold tracking-[0.2em] sm:text-xs md:mt-3 md:text-sm">MENIT</span>
              </div>
              
              <span className="text-2xl font-light text-[#c6a87c]/80 sm:text-4xl md:text-5xl">:</span>
              
              {/* Box DETIK */}
              <div className="flex w-1/4 flex-col items-center">
                <span className="text-3xl font-medium sm:text-5xl md:text-6xl">{timeLeft.seconds.toString().padStart(2, '0')}</span>
                <span className="mt-2 text-[10px] font-semibold tracking-[0.2em] sm:text-xs md:mt-3 md:text-sm">DETIK</span>
              </div>
            </div>
          </div>
          
          {/* Footer Texts */}
          <h3 className="mb-4 text-xl font-medium tracking-widest text-[#fcf5e0] sm:text-2xl md:text-[28px]">
            GUYUB MAHASISWA LEMBUR GARUT
          </h3>
          
          <div className="mt-2 flex flex-col items-center text-sm text-[#d6c7b3] sm:text-base md:text-lg">
            <p className="mb-1">15 Maret 2026</p>
            <p>@Gedung Pemuda Kabupaten Garut</p>
          </div>
          
        </div>
      </div>
      
      {/* Separator */}
      <div className="mt-16 h-[2px] w-[85%] max-w-6xl bg-[#0F402A] rounded-full"></div>
    </div>
  );
}
