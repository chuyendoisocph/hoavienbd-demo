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
  { month: 7, name: "Nhịp Cầu Tri Ân", href: "/su-kien" },
  { month: 8, name: "Đại Lễ Vu Lan", href: "/su-kien/dai-le-vu-lan-bao-hieu" },
  // Lễ Công giáo cầu cho các tín hữu đã qua đời (2/11, cả tháng 11 là tháng cầu hồn).
  { month: 11, name: "Lễ Các Đẳng Linh Hồn", href: "/su-kien" },
  { month: 12, name: "Tảo Mộ Cuối Năm", href: "/su-kien/tao-mo-cuoi-nam" },
];

/**
 * Lịch lễ năm hiện tại (giờ Việt Nam).
 * `currentIndex`: lễ của tháng này (-1 nếu tháng này không có lễ).
 * `nextIndex`: lễ sắp tới, tức lễ đầu tiên sau tháng này; tháng 12 thì vòng về lễ đầu năm sau.
 */
export function getCeremonyCalendar(now = new Date()) {
  const vn = new Date(now.getTime() + 7 * 60 * 60 * 1000);
  const year = vn.getUTCFullYear();
  const month = vn.getUTCMonth() + 1;
  const currentIndex = CEREMONIES.findIndex((item) => item.month === month);
  const after = CEREMONIES.findIndex((item) => item.month > month);
  const nextIndex = after === -1 ? 0 : after;
  return { year, items: CEREMONIES, currentIndex, nextIndex };
}
