// ── Weekly sales (last 16 weeks) ─────────────────────────────────────────────
export const weeklySalesData = [
  { week: 'W1',  sales: 38_400_000, units: 76_800 },
  { week: 'W2',  sales: 42_100_000, units: 84_200 },
  { week: 'W3',  sales: 55_600_000, units: 111_200 },
  { week: 'W4',  sales: 61_200_000, units: 122_400 },
  { week: 'W5',  sales: 47_800_000, units: 95_600 },
  { week: 'W6',  sales: 44_300_000, units: 88_600 },
  { week: 'W7',  sales: 39_700_000, units: 79_400 },
  { week: 'W8',  sales: 36_200_000, units: 72_400 },
  { week: 'W9',  sales: 51_900_000, units: 103_800 },
  { week: 'W10', sales: 58_700_000, units: 117_400 },
  { week: 'W11', sales: 67_400_000, units: 134_800 },
  { week: 'W12', sales: 72_100_000, units: 144_200 },
  { week: 'W13', sales: 63_500_000, units: 127_000 },
  { week: 'W14', sales: 59_200_000, units: 118_400 },
  { week: 'W15', sales: 54_800_000, units: 109_600 },
  { week: 'W16', sales: 68_900_000, units: 137_800 },
]

// ── Sales by product ─────────────────────────────────────────────────────────
export const salesByProduct = [
  { product: 'KF94',     sales: 285_000_000, units: 570_000, color: '#22d3ee' },
  { product: 'KF80',     sales: 152_000_000, units: 380_000, color: '#818cf8' },
  { product: 'Surgical', sales: 128_000_000, units: 640_000, color: '#34d399' },
  { product: 'KF-AD',    sales:  74_000_000, units: 185_000, color: '#fb923c' },
  { product: 'Kids',     sales:  41_000_000, units:  82_000, color: '#f472b6' },
]

// ── Sales by platform ────────────────────────────────────────────────────────
export const salesByPlatform = [
  { platform: 'Coupang',      sales: 285_000_000, share: 42, color: '#22d3ee' },
  { platform: 'Naver Shop',   sales: 170_000_000, share: 25, color: '#818cf8' },
  { platform: 'Direct (자사몰)', sales: 102_000_000, share: 15, color: '#34d399' },
  { platform: 'G-Market',     sales:  68_000_000, share: 10, color: '#fb923c' },
  { platform: 'Kakao',        sales:  55_000_000, share:  8, color: '#f472b6' },
]

// ── Weather vs Mask Sales — monthly correlation (Seoul, May 2024–Apr 2025) ───
// pm25: µg/m³ (WHO guidelines: ≤15 good, 15-35 moderate, >35 unhealthy)
// temp: °C  |  sales: KRW
export const weatherSalesData = [
  { month: 'May 24',  sales: 32_000_000, pm25: 28, temp: 18 },
  { month: 'Jun 24',  sales: 21_500_000, pm25: 16, temp: 24 },
  { month: 'Jul 24',  sales: 18_200_000, pm25: 12, temp: 28 },
  { month: 'Aug 24',  sales: 17_800_000, pm25: 11, temp: 30 },
  { month: 'Sep 24',  sales: 25_400_000, pm25: 20, temp: 22 },
  { month: 'Oct 24',  sales: 38_700_000, pm25: 33, temp: 14 },
  { month: 'Nov 24',  sales: 52_100_000, pm25: 48, temp:  7 },
  { month: 'Dec 24',  sales: 61_500_000, pm25: 56, temp:  1 },
  { month: 'Jan 25',  sales: 58_800_000, pm25: 52, temp: -3 },
  { month: 'Feb 25',  sales: 55_300_000, pm25: 47, temp:  1 },
  { month: 'Mar 25',  sales: 64_200_000, pm25: 62, temp:  9 },
  { month: 'Apr 25',  sales: 71_400_000, pm25: 68, temp: 15 },
]

// ── KPI summary ───────────────────────────────────────────────────────────────
export const kpiData = {
  totalRevenue:     680_000_000,
  revenueGrowth:    12.4,
  totalUnits:       1_857_000,
  unitsGrowth:      8.7,
  avgOrderValue:    24_800,
  aovGrowth:        3.2,
  topProduct:       'KF94',
  topPlatform:      'Coupang',
  topPlatformShare: 42,
}

// ── Recent orders (latest 5) ──────────────────────────────────────────────────
export const recentOrders = [
  { id: 'ORD-9241', platform: 'Coupang',    product: 'KF94',     qty: 500, amount: 14_500_000 },
  { id: 'ORD-9240', platform: 'Naver Shop', product: 'KF80',     qty: 300, amount:  7_500_000 },
  { id: 'ORD-9239', platform: 'Direct',     product: 'Surgical', qty: 800, amount:  8_000_000 },
  { id: 'ORD-9238', platform: 'G-Market',   product: 'KF94',     qty: 200, amount:  5_800_000 },
  { id: 'ORD-9237', platform: 'Kakao',      product: 'Kids',     qty: 150, amount:  2_250_000 },
]
