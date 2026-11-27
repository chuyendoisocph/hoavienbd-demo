import Image from "next/image";
import { HeroVideo } from "@/components/HeroVideo";
import { PhoneIcon } from "@/components/icons";
import { CARELINE, HERO } from "@/lib/content";

export function HeroSection() {
  return (
    <section className="print-home-hero">
      <div className="print-home-visual relative h-[414px] overflow-hidden bg-black md:h-[558px]">
        {/* The still image remains visible when reduced motion disables the video. */}
        <Image
          src={HERO.image}
          alt=""
          fill
          sizes="100vw"
          fetchPriority="high"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <HeroVideo
          mobileSrc={HERO.videoMobile}
          desktopSrc={HERO.video}
          className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
        />

        <div className="print-home-overlay absolute inset-0 bg-black/25" />

        {/* pt-10: chừa chỗ dải lịch lễ (40px) nằm dưới thanh menu, để chữ cân giữa phần video nhìn thấy. */}
        <div className="relative flex h-full flex-col items-center justify-center px-6 pt-10 text-center text-white">
          <h1 data-hero-item className="font-heading text-[7.6vw] leading-[1.15] font-bold text-[#fffaf0] [text-shadow:0_1px_3px_rgba(0,0,0,0.55),0_4px_22px_rgba(0,0,0,0.45)] md:text-[clamp(40px,4.2vw,68px)] md:leading-[1.2] md:font-medium">
            {HERO.title.map((line, index) => (
              <span key={line} className="block whitespace-nowrap md:inline">
                {index > 0 && <span className="hidden md:inline"> </span>}
                {line}
              </span>
            ))}
          </h1>
          {/* Khẩu hiệu theo bộ nhận diện: chữ có chân, vàng sáng vì nằm trên video. */}
          <p data-hero-item className="mt-1 font-serif text-[20px] leading-[1.4] font-medium text-slogan-light [text-shadow:0_1px_3px_rgba(0,0,0,0.6),0_2px_14px_rgba(0,0,0,0.45)] md:mt-3 md:text-[clamp(24px,2.2vw,34px)] md:leading-[1.3]">
            {HERO.subtitle}
          </p>
        </div>
      </div>

      <div className="print-home-callout relative z-10 -mt-9 h-[60px] md:h-[78px]">
        <a
          href={`tel:${CARELINE.replace(/[^0-9]/g, "")}`}
          className="flex h-full w-[92%] items-center justify-center gap-2 rounded-r-[70px] bg-[linear-gradient(90deg,rgb(124,180,223)_0%,rgb(67,142,201)_48%,rgb(28,111,179)_100%)] px-4 text-white shadow-[0_18px_40px_-18px_rgba(0,0,0,0.55)] transition-[filter] hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c6fb3] md:w-[48%] md:justify-end md:gap-3 md:pr-[6%] md:pl-6"
        >
          <PhoneIcon className="shrink-0 text-[15px] md:text-[18px]" aria-hidden="true" />
          <span className="whitespace-nowrap text-[14px] leading-none font-bold tracking-[0.12em] uppercase sm:text-[14px] md:text-[18px] md:tracking-[0.12em]">
            TỔNG ĐÀI: {CARELINE}
          </span>
        </a>
      </div>
    </section>
  );
}
