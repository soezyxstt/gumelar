export default function MapSection() {
  return (
    <div className="flex w-full flex-col items-center px-4 pb-24 sm:px-6 md:px-8">
      {/* Separator / Title gap */}
      <h2 className="mb-12 text-center text-4xl font-semibold text-[#5c3c27] md:text-[44px]">
        Katakan Peta!
      </h2>
      
      {/* Card Section */}
      <div className="relative flex w-full max-w-6xl flex-col items-center justify-between gap-8 overflow-hidden rounded-3xl bg-gradient-to-r from-[#173e26] to-[#4b6b45] p-6 shadow-2xl md:flex-row md:p-10 lg:gap-14 lg:p-12">
        
        {/* Background Pattern */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center opacity-30 mix-blend-overlay"
          style={{ backgroundImage: "url('/HeroBG.svg')" }}
        ></div>

        {/* Left Side: Map Iframe Container */}
        <div className="relative z-10 w-full overflow-hidden rounded-2xl md:w-1/2 lg:w-[55%]">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white/20 shadow-inner md:aspect-[16/10]">
            {/* Tempat Masukkan iFrame Anda di sini */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1032.5110967918947!2d107.9017594127718!3d-7.207291739533436!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68b1000f22a315%3A0x67af0d824280af24!2sGedung%20Pemuda!5e1!3m2!1sen!2sid!4v1773559638588!5m2!1sen!2sid" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full"
            ></iframe>
          </div>
        </div>
        
        {/* Right Side: Text Content */}
        <div className="relative z-10 flex w-full flex-col justify-center text-center md:w-1/2 md:text-left lg:w-[45%]">
          <h3 className="mb-4 text-3xl font-medium text-[#fcf5e0] sm:text-4xl lg:text-[44px]">
            Gedung Pemuda
          </h3>
          
          <p className="text-base font-light leading-relaxed text-[#d6c7b3] sm:text-lg lg:text-[20px]">
            QWV3+74X, Jl. Merdeka,<br />
            Haurpanggung, Kec. Tarogong<br />
            Kidul, Kabupaten Garut, Jawa Barat<br />
            44151
          </p>
        </div>

      </div>
    </div>
  );
}
