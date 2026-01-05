// Types
export * from "./types";

// Constants
export const BRAND_NAME = "Farmer";

export const COLORS = {
  primary: "#4A7C59",
  primaryLight: "#5A9C6A",
  primaryDark: "#3A6C49",
  secondary: "#F4D35E",
  secondaryLight: "#F7E08E",
  secondaryDark: "#E4C34E",
  accent: "#C1292E",
  accentLight: "#D1494E",
  accentDark: "#A1191E",
  background: "#FAF8F5",
  surface: "#FFFFFF",
  text: "#3D3229",
  textLight: "#6B5E52",
  border: "#E8DFD0",
} as const;

export const CATEGORY_LABELS: Record<string, string> = {
  fruit: "과일",
  vegetable: "채소",
  gift: "선물세트",
  seasonal: "제철상품",
};

export const ORDER_STATUS_LABELS: Record<string, string> = {
  pending: "결제 대기",
  paid: "결제 완료",
  preparing: "준비 중",
  shipping: "배송 중",
  delivered: "배송 완료",
  cancelled: "취소",
};

export const BADGE_LABELS: Record<string, string> = {
  best: "베스트",
  fresh: "오늘 수확",
  sale: "특가",
  direct: "산지직송",
};

// Utils
export function formatPrice(price: number): string {
  return `₩${price.toLocaleString("ko-KR")}`;
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}
