import Image from "next/image";

export default function TentangGumelar() {
  return (
    <div className="flex w-full flex-col items-center pt-8 pb-24 px-4 sm:px-6 md:px-8">
      {/* Card Section */}
      <div className="flex w-full max-w-6xl flex-col items-center justify-between gap-12 overflow-hidden rounded-3xl bg-gradient-to-r from-[#bec6b3] to-[#e7d3aa] p-8 shadow-xl md:flex-row md:py-16 md:px-16 lg:gap-20">

        {/* Left Side: Logo */}
        <div className="relative flex w-full justify-center md:w-[40%]">
          <div className="relative h-48 w-48 shrink-0 sm:h-56 sm:w-56 md:h-72 md:w-72 lg:h-[340px] lg:w-[340px]">
            <Image
              src="/logo.svg"
              alt="Gumelar Logo Color"
              fill
              className="object-contain drop-shadow"
            />
          </div>
        </div>

        {/* Right Side: Text Content */}
        <div className="flex w-full flex-col justify-center text-center md:w-[60%] md:text-left">
          <h2 className="mb-6 text-3xl font-medium text-[#5c3c27] sm:text-4xl lg:text-[42px] leading-tight">
            Guyub Mahasiswa Lembur Garut
          </h2>

          <div className="space-y-4 text-sm font-medium leading-relaxed tracking-wide text-[#5c3c27] sm:text-base lg:text-lg">
            <p>
              GUMELAR 2026 merupakan wadah kolaborasi strategis yang mahasiswa asal Garut dari 11+ perguruan tinggi berbeda untuk bersinergi dan memberikan kontribusi nyata bagi tanah kelahiran. Sesuai namanya yang berarti &quot;lahir&quot; dalam bahasa Sunda, forum ini merepresentasikan lahirnya semangat baru dalam membangun komunikasi yang kuat antara generasi muda dengan para pemangku kepentingan di daerah. Melalui pendekatan dialog yang inklusif dan aksi pengabdian masyarakat, GUMELAR bukan hanya sekadar seremoni musiman, melainkan sebuah komitmen untuk menciptakan fondasi organisasi yang kokoh dan berkelanjutan agar api kontribusi pemuda Garut tetap menyala melintasi berbagai generasi
            </p>
          </div>
        </div>
      </div>
      <div className="mt-16 h-[2px] w-[85%] max-w-6xl bg-[#0F402A] rounded-full"></div>
    </div>
  );
}
