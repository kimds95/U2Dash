import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { salesByPlatform } from '../data/mockData'

const fmt = (v: number) => `₩${(v / 1_000_000).toFixed(0)}M`

const CustomTooltip = ({
  active,
  payload,
}: {
  active?: boolean
  payload?: { payload: { platform: string; sales: number; share: number; color: string } }[]
}) => {
  if (!active || !payload?.[0]) return null
  const d = payload[0].payload
  return (
    <div className="bg-[#1c2230] border border-[#30363d] rounded-lg p-3 text-xs shadow-xl">
      <p className="font-semibold mb-1" style={{ color: d.color }}>{d.platform}</p>
      <p className="text-gray-300">{fmt(d.sales)}</p>
      <p className="text-gray-400">{d.share}% share</p>
    </div>
  )
}

const RADIAN = Math.PI / 180
const renderLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  share,
}: {
  cx: number
  cy: number
  midAngle: number
  innerRadius: number
  outerRadius: number
  share: number
}) => {
  if (share < 8) return null
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5
  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
      {share}%
    </text>
  )
}

export default function SalesByPlatformChart() {
  return (
    <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 flex flex-col gap-4">
      <div>
        <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-500">
          Sales by Platform
        </h2>
        <p className="text-2xl font-bold text-white mt-1">Current Distribution</p>
      </div>

      <div className="flex items-center gap-4">
        <ResponsiveContainer width="50%" height={180}>
          <PieChart>
            <Pie
              data={salesByPlatform}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={80}
              dataKey="sales"
              labelLine={false}
              label={renderLabel}
            >
              {salesByPlatform.map((entry) => (
                <Cell key={entry.platform} fill={entry.color} stroke="transparent" />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        {/* legend */}
        <div className="flex flex-col gap-2.5 flex-1">
          {salesByPlatform.map((p) => (
            <div key={p.platform} className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-sm flex-shrink-0"
                style={{ backgroundColor: p.color }}
              />
              <span className="text-xs text-gray-400 flex-1">{p.platform}</span>
              <span className="text-xs font-semibold text-gray-200">{fmt(p.sales)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
