import type { Product } from "./product";

/** 주문 상태 */
export type OrderStatus =
  | "pending" // 결제 대기
  | "paid" // 결제 완료
  | "preparing" // 준비 중
  | "shipping" // 배송 중
  | "delivered" // 배송 완료
  | "cancelled"; // 취소

/** 배송 정보 */
export interface ShippingAddress {
  name: string;
  phone: string;
  zipCode: string;
  address: string;
  addressDetail: string;
  memo?: string;
}

/** 주문 상품 */
export interface OrderItem {
  productId: string;
  product: Product;
  quantity: number;
  price: number; // 주문 당시 가격
}

/** 주문 */
export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  shippingFee: number;
  status: OrderStatus;
  shippingAddress: ShippingAddress;
  trackingNumber?: string;
  createdAt: Date;
  updatedAt: Date;
}

/** 주문 생성 요청 */
export interface CreateOrderRequest {
  items: {
    productId: string;
    quantity: number;
  }[];
  shippingAddress: ShippingAddress;
}
