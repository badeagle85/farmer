"use client";

import Link from "next/link";
import { useState } from "react";

// 상품 옵션 타입
interface ProductOption {
  id: string;
  name: string;
  price: number;
  stock: number;
}

// 선택된 옵션 타입
interface SelectedOption {
  option: ProductOption;
  quantity: number;
}

// 임시 상품 데이터
const MOCK_PRODUCT = {
  id: "1",
  name: "우리 쌀로 만든 쫄깃쫄깃 4색 떡국떡",
  description:
    "국내산 쌀로 만든 쫄깃쫄깃한 4색 떡국떡입니다. 백년초, 단호박, 흑미, 쑥 4가지 색상의 떡국떡으로 맛과 영양을 동시에 챙기세요. 명절에도, 평소에도 간편하게 즐길 수 있는 건강한 떡국떡입니다.",
  origin: "국내산",
  farmer: "돌쇠네농산물",
  basePrice: 9900,
  originalPrice: 18900,
  badge: "특가",
  rating: 4.9,
  reviewCount: 8301,
  images: [
    "https://aka-dolfood.moall.shop/data/goods/sm7396/small/thum2/4색떡국떡썸네일_보정.jpg",
    "https://aka-dolfood.moall.shop/data/events/sm7396/eventmainbanner/KakaoTalk_20251229_110335640.jpg",
    "https://aka-dolfood.moall.shop/data/events/sm7396/eventmainbanner/KakaoTalk_20251208_144733139.jpg",
    "https://aka-dolfood.moall.shop/data/events/sm7396/eventmainbanner/KakaoTalk_20251126_164527828.jpg",
  ],
  details: [
    { label: "상품구성", value: "4색 떡국떡 (백년초, 단호박, 흑미, 쑥)" },
    { label: "원산지", value: "국내산 쌀 100%" },
    { label: "배송비", value: "3,000원 (제주/도서산간 불가)" },
  ],
  options: [
    { id: "opt1", name: "1kg (약 4인분)", price: 9900, stock: 999 },
    { id: "opt2", name: "2kg (약 8인분)", price: 17900, stock: 500 },
    { id: "opt3", name: "3kg (약 12인분)", price: 24900, stock: 300 },
    { id: "opt4", name: "5kg (약 20인분) - 대용량 할인", price: 39900, stock: 100 },
  ] as ProductOption[],
};

export default function ProductDetailPage() {
  const product = MOCK_PRODUCT;
  const [selectedOptions, setSelectedOptions] = useState<SelectedOption[]>([]);
  const [isOptionOpen, setIsOptionOpen] = useState(false);

  // 옵션 선택
  const handleSelectOption = (option: ProductOption) => {
    const existing = selectedOptions.find((so) => so.option.id === option.id);
    if (existing) {
      // 이미 선택된 옵션이면 수량 증가
      setSelectedOptions(
        selectedOptions.map((so) =>
          so.option.id === option.id
            ? { ...so, quantity: so.quantity + 1 }
            : so
        )
      );
    } else {
      // 새 옵션 추가
      setSelectedOptions([...selectedOptions, { option, quantity: 1 }]);
    }
    setIsOptionOpen(false);
  };

  // 옵션 수량 변경
  const handleQuantityChange = (optionId: string, delta: number) => {
    setSelectedOptions(
      selectedOptions
        .map((so) =>
          so.option.id === optionId
            ? { ...so, quantity: Math.max(0, so.quantity + delta) }
            : so
        )
        .filter((so) => so.quantity > 0)
    );
  };

  // 옵션 삭제
  const handleRemoveOption = (optionId: string) => {
    setSelectedOptions(selectedOptions.filter((so) => so.option.id !== optionId));
  };

  // 총 금액 계산
  const totalPrice = selectedOptions.reduce(
    (sum, so) => sum + so.option.price * so.quantity,
    0
  );

  // 총 수량 계산
  const totalQuantity = selectedOptions.reduce(
    (sum, so) => sum + so.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-surface border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="text-2xl font-bold text-primary">
              Farmer
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#" className="text-text hover:text-primary transition-colors">과일</a>
              <a href="#" className="text-text hover:text-primary transition-colors">채소</a>
              <a href="#" className="text-text hover:text-primary transition-colors">선물세트</a>
              <a href="#" className="text-text hover:text-primary transition-colors">제철상품</a>
            </nav>
            <div className="flex items-center gap-4">
              <button className="text-text hover:text-primary">검색</button>
              <button className="text-text hover:text-primary">장바구니</button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="text-sm mb-6">
          <ol className="flex items-center gap-2 text-text-light">
            <li><Link href="/" className="hover:text-primary">홈</Link></li>
            <li>/</li>
            <li><a href="#" className="hover:text-primary">식품</a></li>
            <li>/</li>
            <li className="text-text">{product.name}</li>
          </ol>
        </nav>

        {/* Product Info */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Images */}
          <div>
            <div className="aspect-square bg-gray-100 rounded-2xl mb-4 relative overflow-hidden">
              <span className="badge badge-sale absolute top-4 left-4 z-10">
                {product.badge}
              </span>
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((image, i) => (
                <div
                  key={i}
                  className="aspect-square bg-gray-100 rounded-lg cursor-pointer hover:ring-2 hover:ring-primary transition-all overflow-hidden"
                >
                  <img
                    src={image}
                    alt={`${product.name} ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <div className="mb-6">
              <p className="text-sm text-text-light mb-2">
                {product.origin} · {product.farmer} 농장
              </p>
              <h1 className="text-3xl font-bold text-text mb-4">
                {product.name}
              </h1>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-yellow-500">★</span>
                <span className="font-medium">{product.rating}</span>
                <span className="text-text-light">({product.reviewCount.toLocaleString()}개 리뷰)</span>
              </div>
            </div>

            {/* Price */}
            <div className="mb-8 pb-8 border-b border-border">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-primary">
                  ₩{product.basePrice.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-lg text-text-light line-through">
                      ₩{product.originalPrice.toLocaleString()}
                    </span>
                    <span className="badge badge-sale">
                      {Math.round((1 - product.basePrice / product.originalPrice) * 100)}% 할인
                    </span>
                  </>
                )}
              </div>
              <p className="text-sm text-text-light mt-2">옵션에 따라 가격이 달라질 수 있습니다</p>
            </div>

            {/* Details */}
            <div className="mb-8 pb-8 border-b border-border">
              <h3 className="font-semibold mb-4">상품 정보</h3>
              <dl className="grid grid-cols-2 gap-4">
                {product.details.map((detail) => (
                  <div key={detail.label}>
                    <dt className="text-sm text-text-light">{detail.label}</dt>
                    <dd className="font-medium">{detail.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Option Selection */}
            <div className="mb-6">
              <h3 className="font-semibold mb-3">옵션 선택</h3>
              <div className="relative">
                <button
                  onClick={() => setIsOptionOpen(!isOptionOpen)}
                  className="w-full p-4 border border-border rounded-xl text-left flex items-center justify-between hover:border-primary transition-colors"
                >
                  <span className="text-text-light">
                    {selectedOptions.length > 0
                      ? `${selectedOptions.length}개 옵션 선택됨`
                      : "옵션을 선택해주세요"}
                  </span>
                  <span className={`transition-transform ${isOptionOpen ? "rotate-180" : ""}`}>
                    ▼
                  </span>
                </button>

                {/* Option Dropdown */}
                {isOptionOpen && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-surface border border-border rounded-xl shadow-lg z-20 overflow-hidden">
                    {product.options.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => handleSelectOption(option)}
                        className="w-full p-4 text-left hover:bg-gray-50 transition-colors border-b border-border last:border-b-0 flex items-center justify-between"
                      >
                        <div>
                          <p className="font-medium">{option.name}</p>
                          <p className="text-sm text-text-light">재고: {option.stock}개</p>
                        </div>
                        <p className="font-bold text-primary">
                          ₩{option.price.toLocaleString()}
                        </p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Selected Options */}
            {selectedOptions.length > 0 && (
              <div className="mb-6 space-y-3">
                {selectedOptions.map((so) => (
                  <div
                    key={so.option.id}
                    className="p-4 bg-gray-50 rounded-xl flex items-center justify-between"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-sm">{so.option.name}</p>
                      <p className="text-primary font-bold">
                        ₩{(so.option.price * so.quantity).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center border border-border rounded-lg bg-white">
                        <button
                          onClick={() => handleQuantityChange(so.option.id, -1)}
                          className="px-3 py-1 hover:bg-gray-100 transition-colors"
                        >
                          -
                        </button>
                        <span className="px-3 py-1 border-x border-border min-w-[40px] text-center">
                          {so.quantity}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(so.option.id, 1)}
                          className="px-3 py-1 hover:bg-gray-100 transition-colors"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => handleRemoveOption(so.option.id)}
                        className="text-text-light hover:text-accent transition-colors"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Total & Buttons */}
            <div className="space-y-4">
              {selectedOptions.length > 0 && (
                <div className="flex items-center justify-between p-4 bg-primary/5 rounded-xl">
                  <div>
                    <p className="text-sm text-text-light">총 수량 {totalQuantity}개</p>
                    <p className="text-sm font-medium">총 상품 금액</p>
                  </div>
                  <p className="text-2xl font-bold text-primary">
                    ₩{totalPrice.toLocaleString()}
                  </p>
                </div>
              )}

              <div className="flex gap-4">
                <button
                  className="flex-1 btn-secondary"
                  disabled={selectedOptions.length === 0}
                >
                  장바구니 담기
                </button>
                <button
                  className="flex-1 btn-primary"
                  disabled={selectedOptions.length === 0}
                >
                  바로 구매하기
                </button>
              </div>

              {selectedOptions.length === 0 && (
                <p className="text-center text-sm text-text-light">
                  옵션을 선택해주세요
                </p>
              )}
            </div>

            {/* Delivery Info */}
            <div className="mt-8 p-4 bg-primary/5 rounded-xl">
              <h4 className="font-semibold text-primary mb-3">배송 안내</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span>🚚</span>
                  <span>오후 2시 이전 주문 시 당일 발송</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>📦</span>
                  <span>산지 직송 (수확 후 24시간 이내 배송)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>💰</span>
                  <span>50,000원 이상 무료배송</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-border mb-8">
          <nav className="flex gap-8">
            {["상품설명", `리뷰 (${product.reviewCount.toLocaleString()})`, "문의 (12)"].map((tab, i) => (
              <button
                key={tab}
                className={`py-4 border-b-2 transition-colors ${
                  i === 0
                    ? "border-primary text-primary font-semibold"
                    : "border-transparent text-text-light hover:text-text"
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>

        {/* Description */}
        <div className="prose max-w-none mb-16">
          <h2 className="text-xl font-bold mb-4">상품 설명</h2>
          <p className="text-text-light leading-relaxed mb-6">
            {product.description}
          </p>
          <div className="bg-gray-100 rounded-2xl p-8 text-center text-text-light">
            [상품 상세 이미지 영역]
          </div>
        </div>

        {/* Related Products */}
        <section>
          <h2 className="text-xl font-bold mb-6">함께 많이 구매한 상품</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { id: "2", name: "제주 감귤 3kg", origin: "제주 서귀포", price: 18000, emoji: "🍊" },
              { id: "3", name: "나주 배 선물세트", origin: "전남 나주", price: 32000, emoji: "🍐" },
              { id: "4", name: "국내산 찹쌀 2kg", origin: "국내산", price: 15000, emoji: "🌾" },
              { id: "5", name: "전통 고추장 500g", origin: "순창", price: 12000, emoji: "🫙" },
            ].map((item) => (
              <Link href={`/products/${item.id}`} key={item.id} className="card">
                <div className="aspect-square bg-gray-100 flex items-center justify-center text-5xl">
                  {item.emoji}
                </div>
                <div className="p-4">
                  <p className="text-sm text-text-light mb-1">{item.origin}</p>
                  <h4 className="font-semibold text-text mb-2">{item.name}</h4>
                  <p className="text-lg font-bold text-primary">
                    ₩{item.price.toLocaleString()}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-text text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h4 className="text-xl font-bold mb-4">Farmer</h4>
              <p className="text-gray-400">신선한 농산물을 전하는 프리미엄 쇼핑몰</p>
            </div>
            <div>
              <h5 className="font-semibold mb-4">고객센터</h5>
              <p className="text-gray-400">1234-5678</p>
              <p className="text-gray-400">평일 09:00 - 18:00</p>
            </div>
            <div>
              <h5 className="font-semibold mb-4">회사정보</h5>
              <p className="text-gray-400">이용약관</p>
              <p className="text-gray-400">개인정보처리방침</p>
            </div>
            <div>
              <h5 className="font-semibold mb-4">SNS</h5>
              <p className="text-gray-400">Instagram</p>
              <p className="text-gray-400">KakaoTalk</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
