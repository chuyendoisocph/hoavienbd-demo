import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { headers } from "next/headers";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = pageMetadata("/tham-quan-360", {
  title: "Tham Quan Hoa Viên 360° | Hoa Viên Nghĩa Trang Bình Dương",
  description: "Khám phá Hoa Viên Nghĩa Trang Bình Dương qua ảnh toàn cảnh 360° thực tế: cổng hoa viên, Đại Lộ Vĩnh Hằng, Vĩnh Hằng Đài, Chùa Thiên Phước và các khu cảnh quan.",
});

const TOUR_URL = "https://hoavien360.pages.dev/";
/** Mã khu hợp lệ (vd. toan-canh-2): chỉ chữ thường, số và gạch nối. */
const KHU_PATTERN = /^[a-z0-9-]+$/;

/**
 * Tên miền của trang này mà tour chấp nhận làm link chia sẻ (tour cũng tự kiểm danh sách này).
 * Tên miền khác (vd. bản xem thử của Vercel) thì không gửi, tour giữ link hoavien360 như cũ.
 */
const SHARE_ORIGINS: Record<string, string> = {
  "www.cphaco.com": "https://www.cphaco.com",
  "cphaco.com": "https://cphaco.com",
  "demo-cphaco.vercel.app": "https://demo-cphaco.vercel.app",
  "localhost:3000": "http://localhost:3000",
};

/**
 * Địa chỉ tour:
 * - ?khu=<mã> khi mã hợp lệ để mở thẳng khu đó, ngược lại mở cổng chính;
 * - ?share=<trang này> để nút "Chia sẻ tour" trong tour cho link cphaco.com/tham-quan-360?khu=… thay vì link hoavien360.
 */
function tourSrc(khu: string | string[] | undefined, host: string | null) {
  const url = new URL(TOUR_URL);
  if (typeof khu === "string" && KHU_PATTERN.test(khu)) url.searchParams.set("khu", khu);
  const origin = host ? SHARE_ORIGINS[host.toLowerCase()] : undefined;
  if (origin) url.searchParams.set("share", `${origin}/tham-quan-360`);
  return url.toString();
}

/**
 * Tour 360° nhúng từ hoavien360.pages.dev, chiếm trọn chiều cao màn hình dưới thanh menu.
 * `/tham-quan-360?khu=<mã khu>` mở thẳng khu đó; canonical vẫn là /tham-quan-360.
 */
export default async function VirtualTourPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { khu } = await searchParams;
  const host = (await headers()).get("host");

  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-white pt-16 min-[980px]:pt-[75px]">
        {/* Nội dung tour nằm trong khung nhúng nên Google không đọc được: giữ tiêu đề trang ở đây. */}
        <h1 className="sr-only">Tham Quan Hoa Viên Nghĩa Trang Bình Dương 360°</h1>
        <div className="relative h-[calc(100svh-64px)] min-h-[480px] bg-[#152f34] min-[980px]:h-[calc(100svh-75px)]">
          <iframe
            src={tourSrc(khu, host)}
            title="Hoa Viên Nghĩa Trang Bình Dương – tham quan 360°"
            allow="fullscreen; gyroscope; accelerometer; autoplay"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
        <section className="border-t border-[#b9b9c9]/60 bg-[#f4f6fa] px-5 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-heading text-[26px] font-semibold text-heading sm:text-[32px]">Muốn tham quan trực tiếp?</h2>
              <p className="mt-2 max-w-[58ch] text-[16px] leading-relaxed text-[#5d6573]">Đội ngũ Hoa Viên có thể hướng dẫn quý khách tìm hiểu các khu vực và vị trí còn trống tại thực địa.</p>
            </div>
            <Link href="/lien-he" className="inline-flex min-h-12 shrink-0 items-center justify-center bg-brand px-6 py-3 text-center text-[14px] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#16305f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">Liên hệ tư vấn</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
