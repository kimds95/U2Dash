import { recentOrders } from '../data/mockData'

const platformColor: Record<string, string> = {
  Coupang:    '#22d3ee',
  'Naver Shop': '#818cf8',
  Direct:     '#34d399',
  'G-Market': '#fb923c',
  Kakao:      '#f472b6',
}

const fmt = (v: number) => `₩${(v / 1_000_000).toFixed(2)}M`

export default function RecentOrdersTable() {
  return (
    <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 flex flex-col gap-4">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-500">
        Recent Orders
      </h2>

      <div className="overflow-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-gray-600 border-b border-[#21262d]">
              <th className="text-left pb-2 font-medium">Order</th>
              <th className="text-left pb-2 font-medium">Platform</th>
              <th className="text-left pb-2 font-medium">Product</th>
              <th className="text-right pb-2 font-medium">Qty</th>
              <th className="text-right pb-2 font-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((o) => (
              <tr
                key={o.id}
                className="border-b border-[#21262d] last:border-0 hover:bg-white/[0.02] transition-colors"
              >
                <td className="py-2.5 text-gray-400">{o.id}</td>
                <td className="py-2.5">
                  <span
                    className="px-2 py-0.5 rounded-full text-[10px] font-semibold"
                    style={{
                      backgroundColor: `${platformColor[o.platform]}20`,
                      color: platformColor[o.platform] ?? '#9ca3af',
                    }}
                  >
                    {o.platform}
                  </span>
                </td>
                <td className="py-2.5 text-gray-300">{o.product}</td>
                <td className="py-2.5 text-right text-gray-400">{o.qty.toLocaleString()}</td>
                <td className="py-2.5 text-right text-white font-semibold">
                  {fmt(o.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
