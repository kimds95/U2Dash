import {
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts'
import { weatherSalesData } from '../data/mockData'

const fmtSales = (v: number) => `₩${(v / 1_000_000).toFixed(0)}M`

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
      <p className="text-gray-400 font-semibold mb-2">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }} className="mb-1">
          {p.name === 'Mask Sales'
            ? fmtSales(p.value)
            : p.name === 'PM2.5 (µg/m³)'
            ? `PM2.5: ${p.value} µg/m³`
            : `Temp: ${p.value}°C`}
        </p>
      ))}
    </div>
  )
}

export default function WeatherSalesChart() {
  return (
    <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-500">
            Weather vs Mask Sales Correlation
          </h2>
          <p className="text-2xl font-bold text-white mt-1">
            Seoul PM2.5 & Temperature — May 2024 to Apr 2025
          </p>
        </div>
        <div className="flex gap-2 text-xs">
          <span className="bg-amber-900/40 text-amber-400 px-2 py-1 rounded-md font-semibold">
            Yellow Dust Season
          </span>
          <span className="bg-sky-900/40 text-sky-400 px-2 py-1 rounded-md font-semibold">
            Winter Smog
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <ComposedChart data={weatherSalesData} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#21262d" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fill: '#6b7280', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          {/* Sales axis (left) */}
          <YAxis
            yAxisId="sales"
            tickFormatter={fmtSales}
            tick={{ fill: '#6b7280', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            width={60}
          />
          {/* PM2.5 axis (right) */}
          <YAxis
            yAxisId="pm25"
            orientation="right"
            domain={[0, 80]}
            tickFormatter={(v) => `${v}`}
            tick={{ fill: '#6b7280', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            width={32}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: 11, color: '#9ca3af', paddingTop: 8 }}
          />

          {/* WHO guideline for PM2.5 */}
          <ReferenceLine
            yAxisId="pm25"
            y={35}
            stroke="#ef4444"
            strokeDasharray="6 3"
            strokeOpacity={0.5}
            label={{ value: 'Unhealthy', fill: '#ef4444', fontSize: 10, position: 'insideTopRight' }}
          />

          {/* PM2.5 area */}
          <Area
            yAxisId="pm25"
            type="monotone"
            dataKey="pm25"
            name="PM2.5 (µg/m³)"
            fill="#fb923c"
            stroke="#fb923c"
            fillOpacity={0.15}
            strokeWidth={2}
          />

          {/* Temperature line */}
          <Line
            yAxisId="pm25"
            type="monotone"
            dataKey="temp"
            name="Temp (°C)"
            stroke="#818cf8"
            strokeWidth={1.5}
            strokeDasharray="4 3"
            dot={false}
          />

          {/* Sales line */}
          <Line
            yAxisId="sales"
            type="monotone"
            dataKey="sales"
            name="Mask Sales"
            stroke="#22d3ee"
            strokeWidth={2.5}
            dot={{ r: 4, fill: '#22d3ee', strokeWidth: 0 }}
          />
        </ComposedChart>
      </ResponsiveContainer>

      <p className="text-xs text-gray-600 italic">
        Strong positive correlation between PM2.5 levels and mask sales (r ≈ 0.91). Peak demand
        driven by spring yellow dust (Mar–Apr) and winter smog (Nov–Jan).
      </p>
    </div>
  )
}
