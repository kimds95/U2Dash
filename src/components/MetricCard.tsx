import { ReactNode } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface MetricCardProps {
  title: string
  value: string
  subValue?: string
  growth?: number
  icon?: ReactNode
  accentColor?: string
}

export default function MetricCard({
  title,
  value,
  subValue,
  growth,
  icon,
  accentColor = '#22d3ee',
}: MetricCardProps) {
  const positive = growth !== undefined && growth >= 0

  return (
    <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-widest text-gray-500">
          {title}
        </span>
        {icon && (
          <span style={{ color: accentColor }} className="opacity-80">
            {icon}
          </span>
        )}
      </div>

      <div className="flex items-end justify-between">
        <div>
          <p className="text-3xl font-bold text-white leading-none">{value}</p>
          {subValue && (
            <p className="text-sm text-gray-500 mt-1">{subValue}</p>
          )}
        </div>

        {growth !== undefined && (
          <div
            className={`flex items-center gap-1 text-sm font-semibold px-2 py-1 rounded-lg ${
              positive
                ? 'bg-emerald-900/40 text-emerald-400'
                : 'bg-red-900/40 text-red-400'
            }`}
          >
            {positive ? (
              <TrendingUp size={14} />
            ) : (
              <TrendingDown size={14} />
            )}
            {positive ? '+' : ''}
            {growth}%
          </div>
        )}
      </div>

      {/* accent line */}
      <div
        className="h-0.5 w-12 rounded-full mt-1"
        style={{ backgroundColor: accentColor }}
      />
    </div>
  )
}
