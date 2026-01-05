import Link from "next/link";

const PRODUCTS = [
  {
    id: "1",
    name: "4색 떡국떡 2kg",
    origin: "국내산",
    price: 9900,
    originalPrice: 18900,
    badge: "특가",
    image: "https://aka-dolfood.moall.shop/data/goods/sm7396/small/thum2/4색떡국떡썸네일_보정.jpg",
  },
  {
    id: "2",
    name: "프리미엄 성주 꿀참외",
    origin: "경북 성주",
    price: 9900,
    originalPrice: 15900,
    badge: "베스트",
    image: "https://aka-dolfood.moall.shop/data/goods/sm7396/small/thum2/참외썸네일컷(81)_20250602010025024오후_1.jpg",
  },
  {
    id: "3",
    name: "햇 대봉감 5kg",
    origin: "국내산",
    price: 19900,
    badge: "산지직송",
    image: "https://aka-dolfood.moall.shop/data/goods/sm7396/small/thum2/대봉감_첫화면_20251215093804241오전_1.jpg",
  },
  {
    id: "4",
    name: "알배기 겉절이 2kg",
    origin: "국내산",
    price: 15900,
    badge: "오늘수확",
    image: "https://aka-dolfood.moall.shop/userfiles/sm7396/thumbpc/2024102501572613772678dc00f0-424c-4248-baea-07bb7f816757.jpg",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-2xl font-bold text-primary">Farmer</h1>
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

      {/* Hero */}
      <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-text mb-4">
            신선한 과일, 농장에서 식탁까지
          </h2>
          <p className="text-lg text-text-light mb-8">
            산지에서 직접 수확한 프리미엄 농산물을 만나보세요
          </p>
          <button className="btn-primary text-lg">
            지금 쇼핑하기
          </button>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-text mb-8 text-center">카테고리</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {["과일", "채소", "선물세트", "제철상품"].map((category) => (
              <div
                key={category}
                className="card p-8 text-center cursor-pointer"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">🍎</span>
                </div>
                <span className="font-semibold text-text">{category}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-text mb-8">인기 상품</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {PRODUCTS.map((product) => (
              <Link href={`/products/${product.id}`} key={product.id} className="card">
                <div className="aspect-square bg-gray-100 relative overflow-hidden">
                  <span
                    className={`badge absolute top-2 left-2 z-10 ${
                      product.badge === "베스트"
                        ? "badge-best"
                        : product.badge === "오늘수확"
                        ? "badge-fresh"
                        : product.badge === "특가"
                        ? "badge-sale"
                        : "badge-direct"
                    }`}
                  >
                    {product.badge}
                  </span>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <p className="text-sm text-text-light mb-1">{product.origin}</p>
                  <h4 className="font-semibold text-text mb-2">{product.name}</h4>
                  <div className="flex items-baseline gap-2">
                    <p className="text-lg font-bold text-primary">
                      ₩{product.price.toLocaleString()}
                    </p>
                    {product.originalPrice && (
                      <p className="text-sm text-text-light line-through">
                        ₩{product.originalPrice.toLocaleString()}
                      </p>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl mb-2">🚚</div>
              <p className="font-semibold text-text">당일 발송</p>
              <p className="text-sm text-text-light">오후 2시 이전 주문</p>
            </div>
            <div>
              <div className="text-3xl mb-2">✅</div>
              <p className="font-semibold text-text">100% 환불 보장</p>
              <p className="text-sm text-text-light">신선도 불만족 시</p>
            </div>
            <div>
              <div className="text-3xl mb-2">🌿</div>
              <p className="font-semibold text-text">산지 직송</p>
              <p className="text-sm text-text-light">농장에서 바로 배송</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-text text-white py-12">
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
