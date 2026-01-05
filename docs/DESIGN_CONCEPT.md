# Farmer 디자인 컨셉

농산물/과일 프리미엄 커머스 플랫폼

---

## 브랜드 키워드

```
신선한 / 자연친화적 / 믿을 수 있는 / 따뜻한 / 프리미엄
```

---

## 컬러 팔레트

### 메인 컬러

| 용도 | 이름 | HEX | RGB | 설명 |
|------|------|-----|-----|------|
| Primary | 딜 그린 | `#4A7C59` | 74, 124, 89 | 신선함, 자연, 메인 버튼 |
| Secondary | 버터 옐로우 | `#F4D35E` | 244, 211, 94 | 따뜻함, 과일, 포인트 |
| Accent | 체리 레드 | `#C1292E` | 193, 41, 46 | CTA, 할인, 강조 |
| Background | 크림 화이트 | `#FAF8F5` | 250, 248, 245 | 깔끔한 배경 |
| Text | 다크 브라운 | `#3D3229` | 61, 50, 41 | 본문 텍스트 |

### 서브 컬러

| 용도 | HEX | 설명 |
|------|-----|------|
| Light Green | `#C5D8A4` | 카드 배경, 태그, 배지 |
| Warm Beige | `#E8DFD0` | 섹션 구분, 서브 배경 |
| Moss Green | `#8CC43C` | 신선도 배지, 성공 상태 |
| Light Gray | `#F5F5F5` | 비활성 상태, 구분선 |

### CSS 변수

```css
:root {
  /* Primary */
  --color-primary: #4A7C59;
  --color-primary-light: #5A9C6A;
  --color-primary-dark: #3A6C49;

  /* Secondary */
  --color-secondary: #F4D35E;
  --color-secondary-light: #F7E08E;
  --color-secondary-dark: #E4C34E;

  /* Accent */
  --color-accent: #C1292E;
  --color-accent-light: #D1494E;
  --color-accent-dark: #A1191E;

  /* Neutral */
  --color-background: #FAF8F5;
  --color-surface: #FFFFFF;
  --color-text: #3D3229;
  --color-text-light: #6B5E52;
  --color-border: #E8DFD0;

  /* Semantic */
  --color-success: #8CC43C;
  --color-warning: #F4D35E;
  --color-error: #C1292E;
  --color-info: #4A7C59;
}
```

---

## 타이포그래피

### 폰트 패밀리

```css
/* 한글 */
font-family: 'Pretendard', 'Noto Sans KR', sans-serif;

/* 숫자/가격 */
font-family: 'Pretendard', 'Inter', sans-serif;
```

### 폰트 사이즈

| 용도 | Size | Weight | Line Height |
|------|------|--------|-------------|
| H1 (히어로) | 48px | 700 | 1.2 |
| H2 (섹션 제목) | 32px | 700 | 1.3 |
| H3 (카드 제목) | 24px | 600 | 1.4 |
| H4 (서브 제목) | 20px | 600 | 1.4 |
| Body Large | 18px | 400 | 1.6 |
| Body | 16px | 400 | 1.6 |
| Body Small | 14px | 400 | 1.5 |
| Caption | 12px | 400 | 1.4 |

---

## 컴포넌트 스타일

### 버튼

```css
/* Primary Button */
.btn-primary {
  background: #4A7C59;
  color: white;
  border-radius: 12px;
  padding: 12px 24px;
  font-weight: 600;
  transition: all 0.2s ease;
}

.btn-primary:hover {
  background: #3A6C49;
  transform: translateY(-1px);
}

/* Secondary Button */
.btn-secondary {
  background: transparent;
  color: #4A7C59;
  border: 2px solid #4A7C59;
  border-radius: 12px;
}

/* Accent Button (할인, CTA) */
.btn-accent {
  background: #C1292E;
  color: white;
  border-radius: 12px;
}
```

### 카드

```css
.product-card {
  background: white;
  border-radius: 16px;
  border: 1px solid #E8DFD0;
  overflow: hidden;
  transition: all 0.2s ease;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(61, 50, 41, 0.08);
}
```

### 배지

| 타입 | 배경색 | 텍스트 | 용도 |
|------|--------|--------|------|
| 오늘 수확 | `#8CC43C` | White | 신선도 강조 |
| 베스트 | `#F4D35E` | `#3D3229` | 인기 상품 |
| 특가 | `#C1292E` | White | 할인 상품 |
| 산지직송 | `#4A7C59` | White | 배송 특징 |
| 품절 | `#9CA3AF` | White | 재고 없음 |

---

## 레이아웃

### 그리드 시스템

- Container: 최대 1280px
- Column: 12 columns
- Gutter: 24px
- Margin: 16px (mobile), 32px (tablet), 64px (desktop)

### 상품 그리드

| Breakpoint | Columns | Gap |
|------------|---------|-----|
| Mobile (< 640px) | 2 | 12px |
| Tablet (640-1024px) | 3 | 16px |
| Desktop (> 1024px) | 4 | 24px |

### 여백 (Spacing)

```css
--spacing-xs: 4px;
--spacing-sm: 8px;
--spacing-md: 16px;
--spacing-lg: 24px;
--spacing-xl: 32px;
--spacing-2xl: 48px;
--spacing-3xl: 64px;
```

---

## 이미지 가이드

### 상품 이미지

- 비율: 1:1 (정사각형)
- 최소 해상도: 800x800px
- 배경: 밝은 자연광, 심플한 배경
- 스타일: 신선함 강조, 물방울/이슬 효과

### 배너 이미지

- 비율: 16:9 또는 21:9
- 스타일: 농장 풍경, 과일 클로즈업
- 오버레이: 그라데이션으로 텍스트 가독성 확보

---

## 아이콘 스타일

- 스타일: Line icons (선 두께 1.5-2px)
- 모서리: Rounded
- 크기: 24px (기본), 20px (작은), 32px (큰)
- 추천 라이브러리: Lucide Icons, Phosphor Icons

---

## 인터랙션

### 호버 효과

```css
/* 카드 호버 */
transform: translateY(-4px);
box-shadow: 0 12px 24px rgba(61, 50, 41, 0.08);

/* 버튼 호버 */
transform: translateY(-1px);
filter: brightness(0.95);

/* 링크 호버 */
color: #4A7C59;
text-decoration: underline;
```

### 트랜지션

```css
transition: all 0.2s ease;
```

---

## 참고 사이트

- [돌쇠네농산물](https://www.dolfarmer.com/) - 타임세일, 모바일 중심
- [루카스과일](https://lucasfruit.com/) - 배송 시스템, VIP 구조
- [총각네](https://chonggakne.com/) - 깔끔한 그리드, 필터링

---

## v0.dev 프롬프트

### 홈페이지

```
Korean premium fruit ecommerce homepage.

Color palette:
- Primary: #4A7C59 (green)
- Accent: #F4D35E (yellow), #C1292E (red for sale)
- Background: #FAF8F5 (cream white)
- Text: #3D3229 (dark brown)

Sections:
1. Hero banner with fruit image, headline "신선한 과일, 농장에서 식탁까지", CTA button
2. Category icons (과일, 채소, 선물세트, 제철상품)
3. Product grid (4 columns): image, name, origin, price, cart button
4. "오늘의 특가" section with countdown timer
5. Trust badges: 당일발송, 100% 환불보장, 산지직송

Style: Clean, natural, premium Korean grocery store
Font: Rounded, friendly
```

### 상품 카드

```
Product card component for Korean fruit store.

Colors: #4A7C59 green, #FAF8F5 background, #3D3229 text

Card contains:
- Product image (rounded corners)
- Badge: "오늘 수확" or "베스트"
- Product name in Korean
- Origin text (예: 경북 영천)
- Price with won symbol (₩)
- Discount percentage if applicable
- Add to cart button (green, icon)

Hover: subtle lift shadow
Style: minimal, organic feel
```

### 상품 상세 페이지

```
Korean fruit product detail page.

Colors: #4A7C59, #F4D35E, #C1292E, #FAF8F5, #3D3229

Layout:
- Left: Large product image gallery with thumbnails
- Right: Product info
  - Category breadcrumb
  - Product name (large)
  - Origin and farmer info
  - Star rating and review count
  - Price (original crossed out if discounted)
  - Quantity selector
  - "장바구니 담기" and "바로 구매" buttons
  - Delivery info badges

Below:
- Tab navigation: 상품정보 | 리뷰 | 문의
- Related products section

Style: Clean, trustworthy, premium
```
