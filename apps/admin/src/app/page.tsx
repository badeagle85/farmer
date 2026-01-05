export default function AdminDashboard() {
  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-surface border-r border-border">
        <div className="p-6">
          <h1 className="text-xl font-bold text-primary">Farmer Admin</h1>
        </div>
        <nav className="px-4">
          <ul className="space-y-1">
            {[
              { name: "대시보드", icon: "📊", active: true },
              { name: "상품 관리", icon: "📦", active: false },
              { name: "주문 관리", icon: "🛒", active: false },
              { name: "회원 관리", icon: "👥", active: false },
              { name: "설정", icon: "⚙️", active: false },
            ].map((item) => (
              <li key={item.name}>
                <a
                  href="#"
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    item.active
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-text-light hover:bg-gray-100"
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        {/* Header */}
        <header className="bg-surface border-b border-border px-8 py-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">대시보드</h2>
            <div className="flex items-center gap-4">
              <span className="text-sm text-text-light">관리자님</span>
              <button className="btn-secondary text-sm">로그아웃</button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-8">
          {/* Stats */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            {[
              { label: "오늘 주문", value: "12", change: "+3" },
              { label: "이번 달 매출", value: "₩2,450,000", change: "+12%" },
              { label: "총 상품", value: "48", change: "+5" },
              { label: "총 회원", value: "156", change: "+8" },
            ].map((stat) => (
              <div key={stat.label} className="card">
                <p className="text-sm text-text-light mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-text">{stat.value}</p>
                <p className="text-sm text-primary mt-1">{stat.change}</p>
              </div>
            ))}
          </div>

          {/* Recent Orders */}
          <div className="table-container">
            <div className="px-6 py-4 border-b border-border flex items-center justify-between">
              <h3 className="font-semibold">최근 주문</h3>
              <button className="text-sm text-primary hover:underline">
                전체보기
              </button>
            </div>
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-light uppercase">
                    주문번호
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-light uppercase">
                    고객명
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-light uppercase">
                    상품
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-light uppercase">
                    금액
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-light uppercase">
                    상태
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  { id: "ORD-001", customer: "김철수", product: "경북 사과 5kg", amount: "₩25,000", status: "배송중" },
                  { id: "ORD-002", customer: "이영희", product: "제주 감귤 3kg", amount: "₩18,000", status: "결제완료" },
                  { id: "ORD-003", customer: "박민수", product: "나주 배 선물세트", amount: "₩55,000", status: "배송완료" },
                  { id: "ORD-004", customer: "최지영", product: "성주 참외 2kg", amount: "₩22,000", status: "준비중" },
                ].map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-primary">
                      {order.id}
                    </td>
                    <td className="px-6 py-4 text-sm text-text">{order.customer}</td>
                    <td className="px-6 py-4 text-sm text-text">{order.product}</td>
                    <td className="px-6 py-4 text-sm text-text">{order.amount}</td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                          order.status === "배송완료"
                            ? "bg-green-100 text-green-800"
                            : order.status === "배송중"
                            ? "bg-blue-100 text-blue-800"
                            : order.status === "결제완료"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
