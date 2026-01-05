# Farmer

농산물/과일 프리미엄 커머스 플랫폼

## 프로젝트 구조

```
farmer/
├── apps/
│   ├── shop/                    # 고객용 쇼핑몰 (port: 3000)
│   │   └── src/app/
│   └── admin/                   # 관리자 페이지 (port: 3001)
│       └── src/app/
├── packages/
│   └── shared/                  # 공용 타입, 유틸리티
│       └── src/
│           ├── types/           # Product, Order, User 타입
│           └── index.ts         # 상수, 유틸 함수
├── docs/
│   └── DESIGN_CONCEPT.md        # 디자인 컨셉 문서
├── turbo.json
├── pnpm-workspace.yaml
└── package.json
```

## 기술 스택 (예정)

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State**: Zustand
- **API**: React Query (TanStack Query)
- **Package Manager**: pnpm
- **Monorepo**: Turborepo

## 앱 설명

### Shop (고객용)

- 상품 목록 및 상세
- 장바구니
- 주문/결제
- 마이페이지

### Admin (관리자용)

- 상품 관리 (CRUD)
- 주문 관리
- 회원 관리
- 대시보드

## 디자인

디자인 컨셉 및 컬러 팔레트는 [docs/DESIGN_CONCEPT.md](./docs/DESIGN_CONCEPT.md) 참고

### 메인 컬러

| 용도 | HEX |
|------|-----|
| Primary (그린) | `#4A7C59` |
| Secondary (옐로우) | `#F4D35E` |
| Accent (레드) | `#C1292E` |
| Background | `#FAF8F5` |
| Text | `#3D3229` |

## 시작하기

```bash
# 의존성 설치
pnpm install

# 개발 서버 실행
pnpm dev

# 빌드
pnpm build
```

## 참고 사이트

- [돌쇠네농산물](https://www.dolfarmer.com/)
- [루카스과일](https://lucasfruit.com/)
- [총각네](https://chonggakne.com/)
