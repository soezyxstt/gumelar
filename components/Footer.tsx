import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative flex w-full flex-col items-center bg-[#0b2112] overflow-hidden mt-8 py-8 md:py-12 shadow-2xl">
      {/* Background with HeroBG pattern */}
      <div 
        className="absolute top-0 bottom-0 z-0 bg-cover bg-top bg-no-repeat opacity-40 mix-blend-screen w-full"
        style={{ backgroundImage: "url('/HeroBG.svg')" }}
      ></div>

      <div className="relative z-10 w-full max-w-7xl px-4 sm:px-6 lg:px-12 mt-6">
        {/* Glass Card */}
        <div className="group relative flex w-full flex-col overflow-hidden rounded-[2.5rem] border border-[#d6c7b3]/30 bg-[#fcf5e0]/10 p-8 shadow-xl backdrop-blur-md md:flex-row md:items-center md:justify-between md:rounded-full md:px-16 md:py-10">
          
          {/* Vector shape behind the card (hero-vs.png) */}
          <div 
            className="absolute inset-0 z-0 bg-cover bg-center opacity-30 mix-blend-overlay"
            style={{ backgroundImage: "url('/hero-vs.png')" }}
          ></div>

          {/* Left Side: Logo & Title */}
          <div className="relative z-10 flex flex-col items-center gap-6 md:flex-row md:gap-10">
            <div className="relative h-24 w-24 shrink-0 transition-transform hover:scale-105 md:h-32 md:w-32">
              <Image 
                src="/logo.svg" 
                alt="Gumelar Logo" 
                fill
                className="object-contain" 
              />
            </div>
            <h2 className="text-center text-2xl font-medium tracking-wider text-[#e7d3aa] drop-shadow-sm md:text-left md:text-3xl lg:text-[34px] lg:leading-tight">
              Guyub Mahasiswa<br />
              Lembur Garut
            </h2>
          </div>

          {/* Right Side: Social Media & Copyright */}
          <div className="relative z-10 mt-12 flex flex-col items-center md:mt-0 md:items-end">
            <div className="mb-6 flex gap-6 md:gap-8">
              {/* Instagram */}
              <a href="#" className="flex h-12 w-12 items-center justify-center rounded-full border border-transparent text-[#e7d3aa] transition-all hover:scale-110 hover:border-[#e7d3aa]/30 hover:bg-[#e7d3aa]/10">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              {/* WhatsApp */}
              <a href="#" className="flex h-12 w-12 items-center justify-center rounded-full border border-transparent text-[#e7d3aa] transition-all hover:scale-110 hover:border-[#e7d3aa]/30 hover:bg-[#e7d3aa]/10">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
              </a>
              {/* Facebook */}
              <a href="#" className="flex h-12 w-12 items-center justify-center rounded-full border border-transparent text-[#e7d3aa] transition-all hover:scale-110 hover:border-[#e7d3aa]/30 hover:bg-[#e7d3aa]/10">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.2 2.238.2v2.461h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/></svg>
              </a>
            </div>
            
            {/* Separator Line */}
            <div className="mb-4 h-[1px] w-[90%] md:w-full max-w-[320px] bg-gradient-to-r from-transparent via-[#d6c7b3] to-transparent opacity-60"></div>
            
            {/* Copyright */}
            <p className="text-center text-[10px] sm:text-xs text-[#e7d3aa] opacity-70 mt-1 font-light tracking-wide">
              © 2026 Guyub Mahasiswa Lembur Garut. Hak Cipta Dilindungi.
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}
