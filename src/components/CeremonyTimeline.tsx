import Link from "next/link";
import { getCeremonyCalendar } from "@/lib/ceremony-calendar";
import { TANG_TRE } from "@/lib/content";
import { cn } from "@/lib/utils";

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slogan-light";

/**
 * Dải lịch lễ trong năm, nằm dưới thanh menu ở trang chủ: các lễ theo tháng, lễ đang tới tô vàng.
 * Chỉ ghi tháng vì ngày tổ chức do lãnh đạo quyết định. Điện thoại chỉ hiện lễ đang tới.
 */
export function CeremonyTimeline() {
  const { year, items, activeIndex, inMonth } = getCeremonyCalendar();
  const active = items[activeIndex];
  const note = inMonth ? "Trong tháng này" : "Sắp tới";

  return (
    <div className="h-10 bg-brand text-white">
      <div className="mx-auto flex h-full max-w-[1400px] items-center gap-4 px-[15px] text-[13px]">
        <Link
          href="/su-kien"
          className={cn("hidden shrink-0 rounded-sm text-[11px] font-semibold uppercase sm:block tracking-[0.16em] text-slogan-light", focusRing)}
        >
          Lịch lễ {year}
        </Link>

        {/* Dưới 1360px: chỉ lễ đang tới. Dưới 640px bỏ chữ "Lịch lễ" để tên lễ không bị cắt. */}
        <Link href={active.href} className={cn("flex min-w-0 items-center gap-2 rounded-sm min-[1360px]:hidden", focusRing)}>
          <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-slogan-light" />
          <span className="shrink-0 text-white/80">Tháng {active.month}</span>
          <span className="truncate font-medium">{active.name}</span>
          <span className="hidden shrink-0 text-slogan-light/85 min-[460px]:inline">· {note}</span>
        </Link>

        {/* Máy tính: cả năm. Vạch nối là phần tử riêng để mọi vạch dài bằng nhau. */}
        <ol aria-label={`Lịch lễ năm ${year}`} className="hidden min-w-0 flex-1 items-center min-[1360px]:flex">
          {items.flatMap((item, index) => {
            const isActive = index === activeIndex;
            return [
              index > 0 && (
                <li key={`line-${item.month}`} aria-hidden="true" className="mx-3 h-px min-w-3 flex-1 bg-white/25" />
              ),
              <li key={item.month} className="shrink-0">
                <Link
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "flex items-center gap-2 whitespace-nowrap rounded-sm transition-colors hover:text-slogan-light",
                    isActive ? "text-slogan-light" : "text-white/90",
                    focusRing,
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn("size-2 shrink-0 rounded-full", isActive ? "bg-slogan-light" : "border border-white/60")}
                  />
                  <span className={cn(isActive ? "text-slogan-light/85" : "text-white/70")}>Tháng {item.month}</span>
                  <span className={cn(isActive && "font-semibold")}>{item.name}</span>
                  {isActive && <span className="text-slogan-light/80">· {note}</span>}
                </Link>
              </li>,
            ];
          })}
        </ol>

        {/* Chương trình Tặng Tre Giữ Nghề (trang trên cphaco.vn). Điện thoại ghi gọn "Tặng Tre". */}
        <a
          href={TANG_TRE.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${TANG_TRE.label} (mở trang mới)`}
          className={cn(
            "ml-auto flex h-7 shrink-0 items-center gap-1.5 rounded-full border border-slogan-light px-3 text-[12px] font-semibold text-slogan-light transition-colors hover:bg-slogan-light hover:text-brand min-[1360px]:ml-4",
            focusRing,
          )}
        >
          <span className="sm:hidden">Tặng Tre</span>
          <span className="hidden sm:inline">{TANG_TRE.label}</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}
