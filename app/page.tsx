import Image from "next/image";
import Countdown from "../components/Countdown";
import TentangGumelar from "../components/TentangGumelar";
import MapSection from "../components/MapSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-[#fcf5e0]">
      {/* Main Content Container */}
      <section className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pt-24 md:flex-row md:items-center md:justify-between lg:px-12 bg-[#0b3020] ">
        {/* Background with pattern */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-top bg-no-repeat opacity-60"
          style={{ backgroundImage: "url('/HeroBG.svg')" }}
        >
        </div>
        <div
          className="absolute inset-0 z-0 bg-top bg-repeat-x bg-size-[length:auto_100%] opacity-60"
          style={{ backgroundImage: "url('/hero-vs.png')" }}
        >
        </div>

        {/* Left Side: Text Content */}
        <div className="flex w-full flex-col gap-6 md:w-3/5 isolate">
          <div className="flex flex-col">
            <h1 className="text-4xl leading-tight text-[#E8DCC4] sm:text-5xl md:text-6xl lg:text-[72px]">
              <span className="block font-medium">Wilujeng Sumping!</span>
              <span className="block font-semibold">Gumelar 2026</span>
            </h1>
            <p className="mt-4 text-xl font-medium text-white sm:text-2xl md:text-[28px]">
              Guyub Mahasiswa Lembur Garut
            </p>
          </div>
{/* 
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-300 md:text-base">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
          </p> */}

          <div className="mt-6">
            <button className="rounded-md border border-[#c6a87c] px-6 py-2.5 text-sm font-medium text-[#c6a87c] transition-colors hover:bg-[#c6a87c]/10 cursor-pointer">
              Lihat Selengkapnya
            </button>
          </div>
        </div>

        {/* Right Side: Large Logo */}
        <div className="mt-16 flex w-full justify-center md:mt-0 md:w-2/5 md:justify-end">
          <div className="relative flex h-64 w-64 items-center justify-center rounded-full bg-[#E5C992]/10 backdrop-blur-sm sm:h-80 sm:w-80 md:h-96 md:w-96 lg:h-[450px] lg:w-[450px]">
            <div className="relative h-4/5 w-4/5">
              <Image 
                src="/logo.svg" 
                alt="Gumelar Logo" 
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto flex w-full flex-col justify-center px-6 py-8 lg:px-12 bg-[#fcf5e0]">
        <Countdown />
      </section>
      
      <section className="relative z-10 mx-auto flex w-full flex-col justify-center px-6 lg:px-12 bg-[#fcf5e0]">
        <TentangGumelar />
      </section>

      {/* Map Section */}
      <section className="relative z-10 mx-auto flex w-full flex-col justify-center lg:px-12 bg-[#fcf5e0]">
        <MapSection />
      </section>

      {/* Footer Section */}
      <Footer />
    </main>
  );
}
