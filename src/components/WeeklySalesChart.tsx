import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { weeklySalesData } from '../data/mockData'

const fmt = (v: number) =>
  v >= 1_000_000
    ? `₩${(v / 1_000_000).toFixed(1)}M`
    : `₩${(v / 1_000).toFixed(0)}K`

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: { name: string; value: number; color: string }[]
  label?: string
}) => {
  if (!active || !payload) return null
  return (
    <div className="bg-[#1c2230] border border-[#30363d] rounded-lg p-3 text-xs shadow-xl">
      <p className="text-gray-400 mb-2 font-semibold">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }} className="mb-1">
          {p.name === 'sales' ? fmt(p.value) : `${p.value.toLocaleString()} units`}
        </p>
      ))}
    </div>
  )
}

export default function WeeklySalesChart() {
  return (
    <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 flex flex-col gap-4">
      <div>
        <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-500">
          Total Sales by Week
        </h2>
        <p className="text-2xl font-bold text-white mt-1">Last 16 Weeks</p>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <ComposedChart data={weeklySalesData} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#21262d" vertical={false} />
          <XAxis
            dataKey="week"
            tick={{ fill: '#6b7280', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            yAxisId="sales"
            tickFormatter={(v) => fmt(v)}
            tick={{ fill: '#6b7280', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            width={60}
          />
          <YAxis
            yAxisId="units"
            orientation="right"
            tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`}
            tick={{ fill: '#6b7280', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            width={40}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: 11, color: '#9ca3af', paddingTop: 8 }}
          />
          <Bar
            yAxisId="sales"
            dataKey="sales"
            name="sales"
            fill="#22d3ee"
            opacity={0.85}
            radius={[3, 3, 0, 0]}
            maxBarSize={32}
          />
          <Line
            yAxisId="units"
            type="monotone"
            dataKey="units"
            name="units"
            stroke="#f472b6"
            strokeWidth={2}
            dot={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}
