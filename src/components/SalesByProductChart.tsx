import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  ResponsiveContainer,
} from 'recharts'
import { salesByProduct } from '../data/mockData'

const fmt = (v: number) => `₩${(v / 1_000_000).toFixed(0)}M`

const CustomTooltip = ({
  active,
  payload,
}: {
  active?: boolean
  payload?: { payload: { product: string; sales: number; units: number; color: string } }[]
}) => {
  if (!active || !payload?.[0]) return null
  const d = payload[0].payload
  return (
    <div className="bg-[#1c2230] border border-[#30363d] rounded-lg p-3 text-xs shadow-xl">
      <p className="font-semibold mb-2" style={{ color: d.color }}>{d.product}</p>
      <p className="text-gray-300">Revenue: {fmt(d.sales)}</p>
      <p className="text-gray-400">Units: {d.units.toLocaleString()}</p>
    </div>
  )
}

export default function SalesByProductChart() {
  const total = salesByProduct.reduce((s, p) => s + p.sales, 0)

  return (
    <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 flex flex-col gap-4">
      <div>
        <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-500">
          Sales by Product
        </h2>
        <p className="text-2xl font-bold text-white mt-1">
          {fmt(total)} <span className="text-sm text-gray-500 font-normal">total</span>
        </p>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <BarChart
          data={salesByProduct}
          layout="vertical"
          margin={{ top: 0, right: 16, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#21262d" horizontal={false} />
          <XAxis
            type="number"
            tickFormatter={fmt}
            tick={{ fill: '#6b7280', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="product"
            tick={{ fill: '#d1d5db', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            width={64}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="sales" radius={[0, 4, 4, 0]} maxBarSize={20}>
            {salesByProduct.map((entry) => (
              <Cell key={entry.product} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* legend */}
      <div className="grid grid-cols-2 gap-1.5 mt-1">
        {salesByProduct.map((p) => (
          <div key={p.product} className="flex items-center gap-2 text-xs text-gray-400">
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: p.color }}
            />
            <span>{p.product}</span>
            <span className="ml-auto text-gray-300 font-medium">
              {((p.sales / total) * 100).toFixed(0)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
