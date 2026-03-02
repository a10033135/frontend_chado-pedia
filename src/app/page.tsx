import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col pt-8 lg:pt-16 max-w-5xl">
      <h1 className="text-[2.5rem] lg:text-[3rem] font-bold leading-tight mb-6">
        日本茶道學習第一站。
      </h1>

      <p className="text-lg lg:text-xl text-[#100F0F]/80 mb-12 max-w-4xl leading-relaxed">
        茶杓銘、季語、家元等必備術語日文念法通通有，分門別類簡單好查詢，圖文介紹好理解。
        <br className="hidden md:block" />
        茶道事典百科－Chadopedia分享給您最正確的日式茶道知識與風雅趣聞。
      </p>

      {/* Hero Image Block */}
      <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-sm overflow-hidden mb-12 shadow-lg">
        {/* We use an external image similar to the original site. Normally we'd use Next.js Image component but since we don't have the asset locally, we'll use a realistic placeholder or the actual cloudinary URL if we know it. */}
        <img
          src="https://res.cloudinary.com/di0d7y9qa/image/upload/v1676620371/home_background_mty1uz.jpg"
          alt="Japanese Tea Ceremony Matcha"
          className="object-cover w-full h-full object-center"
        />
      </div>

      <div className="flex justify-center md:justify-start">
        <button className="bg-[#5C7F67] hover:bg-[#4A6854] text-white font-medium text-lg px-8 py-4 rounded shadow-md transition-colors duration-200">
          GET STARTED
        </button>
      </div>
    </div>
  );
}
