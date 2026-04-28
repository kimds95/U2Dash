import { ShoppingBag, Package, Store, BarChart3 } from 'lucide-react'
import MetricCard from './MetricCard'
import WeeklySalesChart from './WeeklySalesChart'
import SalesByProductChart from './SalesByProductChart'
import SalesByPlatformChart from './SalesByPlatformChart'
import WeatherSalesChart from './WeatherSalesChart'
import RecentOrdersTable from './RecentOrdersTable'
import { kpiData } from '../data/mockData'

const fmtKRW = (v: number) => {
  if (v >= 1_000_000_000) return `₩${(v / 1_000_000_000).toFixed(2)}B`
  if (v >= 1_000_000)     return `₩${(v / 1_000_000).toFixed(0)}M`
  return `₩${v.toLocaleString()}`
}

export default function Dashboard() {
  const now = new Date()
  const dateStr = now.toLocaleDateString('en-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
  const timeStr = now.toLocaleTimeString('en-KR', {
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <div className="min-h-screen bg-[#0d1117] text-white p-6">
      {/* ── Header ───────────────────────────────────────────────── */}
      <header className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            U2 <span className="text-cyan-400">Mask Co.</span> Dashboard
          </h1>
          <p className="text-gray-500 text-sm mt-0.5">Sales & Market Intelligence</p>
        </div>
        <div className="text-right">
          <p className="text-gray-300 text-sm font-semibold">{dateStr}</p>
          <p className="text-gray-600 text-xs">{timeStr} KST</p>
        </div>
      </header>

      {/* ── KPI Row ──────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <MetricCard
          title="Total Revenue (YTD)"
          value={fmtKRW(kpiData.totalRevenue)}
          subValue="Jan – Apr 2025"
          growth={kpiData.revenueGrowth}
          icon={<BarChart3 size={18} />}
          accentColor="#22d3ee"
        />
        <MetricCard
          title="Units Sold (YTD)"
          value={kpiData.totalUnits.toLocaleString()}
          subValue="masks shipped"
          growth={kpiData.unitsGrowth}
          icon={<Package size={18} />}
          accentColor="#818cf8"
        />
        <MetricCard
          title="Avg. Order Value"
          value={fmtKRW(kpiData.avgOrderValue)}
          subValue="per transaction"
          growth={kpiData.aovGrowth}
          icon={<ShoppingBag size={18} />}
          accentColor="#34d399"
        />
        <MetricCard
          title="Top Platform"
          value={kpiData.topPlatform}
          subValue={`${kpiData.topPlatformShare}% revenue share`}
          icon={<Store size={18} />}
          accentColor="#fb923c"
        />
      </div>

      {/* ── Weekly Sales + Recent Orders ─────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        <div className="lg:col-span-2">
          <WeeklySalesChart />
        </div>
        <div>
          <RecentOrdersTable />
        </div>
      </div>

      {/* ── Product + Platform ───────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <SalesByProductChart />
        <SalesByPlatformChart />
      </div>

      {/* ── Weather Correlation ───────────────────────────────────── */}
      <WeatherSalesChart />

      {/* ── Footer ───────────────────────────────────────────────── */}
      <footer className="mt-6 text-center text-xs text-gray-700">
        U2Dash &mdash; Mask Company CRM &bull; Data is mock / illustrative only
      </footer>
    </div>
  )
}
