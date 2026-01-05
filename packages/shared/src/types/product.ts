/** 상품 카테고리 */
export type ProductCategory = "fruit" | "vegetable" | "gift" | "seasonal";

/** 상품 배지 타입 */
export type ProductBadge = "best" | "fresh" | "sale" | "direct";

/** 상품 상태 */
export type ProductStatus = "active" | "inactive" | "soldout";

/** 상품 */
export interface Product {
  id: string;
  name: string;
  description: string;
  category: ProductCategory;
  origin: string; // 산지
  price: number;
  originalPrice?: number; // 할인 전 가격
  stock: number;
  badge?: ProductBadge;
  status: ProductStatus;
  images: string[];
  createdAt: Date;
  updatedAt: Date;
}

/** 상품 생성 요청 */
export interface CreateProductRequest {
  name: string;
  description: string;
  category: ProductCategory;
  origin: string;
  price: number;
  originalPrice?: number;
  stock: number;
  badge?: ProductBadge;
  images: string[];
}

/** 상품 수정 요청 */
export interface UpdateProductRequest extends Partial<CreateProductRequest> {
  status?: ProductStatus;
}
