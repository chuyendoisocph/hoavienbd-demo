import Link from "next/link";
import { getCeremonyCalendar, type CeremonyItem } from "@/lib/ceremony-calendar";
import { cn } from "@/lib/utils";

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slogan-light";

type Status = "current" | "next" | "other";

const NOTE: Record<Status, string | null> = { current: "Trong tháng này", next: "Sắp tới", other: null };

/** Một lễ: chấm tròn, dòng nhỏ "Tháng N" (kèm trạng thái) phía trên tên lễ. Lễ tháng này tô vàng, lễ sắp tới sáng hơn các lễ khác. */
function CeremonyLink({ item, status }: { item: CeremonyItem; status: Status }) {
  const note = NOTE[status];
  return (
    <Link
      href={item.href}
      aria-current={status === "current" ? "true" : undefined}
      className={cn(
        "flex min-w-0 items-center gap-2 whitespace-nowrap rounded-sm transition-colors hover:text-slogan-light",
        status === "current" ? "text-slogan-light" : status === "next" ? "text-white" : "text-white/90",
        focusRing,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-2 shrink-0 rounded-full",
          status === "current" && "bg-slogan-light",
          status === "next" && "border-2 border-slogan-light",
          status === "other" && "border border-white/60",
        )}
      />
      <span className="flex min-w-0 flex-col leading-tight">
        <span className={cn("text-[11px]", status === "other" ? "text-white/70" : "text-slogan-light/85")}>
          Tháng {item.month}
          {note && ` · ${note}`}
        </span>
        <span className={cn("truncate", status !== "other" && "font-semibold")}>{item.name}</span>
      </span>
    </Link>
  );
}

/**
 * Dải các lễ trong năm (không có tiêu đề), nằm dưới thanh menu ở trang chủ.
 * Chỉ ghi tháng vì ngày tổ chức do lãnh đạo quyết định.
 * Từ 1280px: cả năm trên một dòng. Nhỏ hơn: lễ tháng này (nếu có) và lễ sắp tới.
 */
export function CeremonyTimeline() {
  const { year, items, currentIndex, nextIndex } = getCeremonyCalendar();
  const statusOf = (index: number): Status =>
    index === currentIndex ? "current" : index === nextIndex ? "next" : "other";

  return (
    <div className="h-10 bg-brand text-white">
      <div className="mx-auto flex h-full max-w-[1400px] items-center px-[15px] text-[13px]">
        {/* Dưới 1280px: lễ tháng này và lễ sắp tới. */}
        <div className="flex min-w-0 flex-1 items-center max-[389px]:text-[12px] xl:hidden">
          {currentIndex !== -1 && (
            <>
              <CeremonyLink item={items[currentIndex]} status="current" />
              <span aria-hidden="true" className="mx-3 h-px min-w-3 flex-1 bg-white/25 max-[389px]:mx-2 sm:max-w-24" />
            </>
          )}
          <CeremonyLink item={items[nextIndex]} status="next" />
        </div>

        {/* Từ 1280px: cả năm. Vạch nối là phần tử riêng để mọi vạch dài bằng nhau. */}
        <ol aria-label={`Các lễ trong năm ${year}`} className="hidden min-w-0 flex-1 items-center xl:flex">
          {items.flatMap((item, index) => [
            index > 0 && (
              <li key={`line-${item.month}`} aria-hidden="true" className="mx-2.5 h-px min-w-3 flex-1 bg-white/25" />
            ),
            <li key={item.month} className="shrink-0">
              <CeremonyLink item={item} status={statusOf(index)} />
            </li>,
          ])}
        </ol>
      </div>
    </div>
  );
}
