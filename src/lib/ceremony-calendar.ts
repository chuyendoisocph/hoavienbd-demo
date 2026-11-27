/**
 * Lịch lễ trong năm tại Hoa Viên, theo tháng dương lịch.
 * Ngày cụ thể do lãnh đạo quyết định nên chỉ ghi tháng. Đổi lịch năm sau: sửa mảng dưới đây.
 */

export interface CeremonyItem {
  /** Tháng dương lịch (1–12). */
  month: number;
  name: string;
  href: string;
}

const CEREMONIES: CeremonyItem[] = [
  { month: 2, name: "Tảo Mộ Mùa Xuân", href: "/su-kien" },
  { month: 4, name: "Đại Lễ Cầu Siêu; Giỗ Tổ Hùng Vương", href: "/su-kien/le-cau-sieu-cau-an-tiet-thanh-minh" },
  { month: 8, name: "Đại Lễ Vu Lan", href: "/su-kien/dai-le-vu-lan-bao-hieu" },
  { month: 12, name: "Tảo Mộ Cuối Năm", href: "/su-kien/tao-mo-cuoi-nam" },
];

/** Lịch lễ năm hiện tại (giờ Việt Nam) và vị trí lễ đang tới: lễ đầu tiên có tháng ≥ tháng hiện tại. */
export function getCeremonyCalendar(now = new Date()) {
  const vn = new Date(now.getTime() + 7 * 60 * 60 * 1000);
  const year = vn.getUTCFullYear();
  const month = vn.getUTCMonth() + 1;
  const found = CEREMONIES.findIndex((item) => item.month >= month);
  const activeIndex = found === -1 ? CEREMONIES.length - 1 : found;
  return { year, items: CEREMONIES, activeIndex, inMonth: CEREMONIES[activeIndex].month === month };
}
