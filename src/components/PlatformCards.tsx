import { Filter, List, ArrowUpRight, TrendingUp, Flame, Star, Eye } from 'lucide-react';

interface Platform {
  name: string;
  icon: string;
  revenue: number;
  percentage: number;
  color: string;
}

export function PlatformList() {
  const platforms: Platform[] = [
    { name: 'Dribbble', icon: '🎨', revenue: 227459, percentage: 43, color: 'text-pink-500' },
    { name: 'Instagram', icon: '📷', revenue: 142823, percentage: 27, color: 'text-pink-500' },
    { name: 'Behance', icon: '🔷', revenue: 89935, percentage: 11, color: 'text-blue-500' },
    { name: 'Google', icon: 'G', revenue: 37028, percentage: 7, color: 'text-gray-900' },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900">
          <List className="w-4 h-4" />
        </button>
        <button className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 rounded-lg border border-gray-200">
          <span>Filters</span>
          <Filter className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-3">
        {platforms.map((platform, i) => (
          <div key={i} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-lg">
                {platform.icon}
              </div>
              <div>
                <div className="text-sm font-medium text-gray-900">{platform.name}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold text-gray-900">
                ${platform.revenue.toLocaleString()}
              </div>
              <div className="text-xs text-gray-500">{platform.percentage}%</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PlatformMetrics() {
  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm opacity-90">Platform value</div>
          <div className="w-8 h-8 bg-pink-400 rounded-lg flex items-center justify-center">
            🎨
          </div>
        </div>
        <div className="mb-1">
          <div className="text-xs opacity-75 mb-1">Revenue</div>
          <div className="text-3xl font-semibold mb-4">$18,552</div>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="opacity-75">Leads</span>
            <span className="font-medium">373 97/276</span>
          </div>
          <div className="flex justify-between">
            <span className="opacity-75">Win/Loss</span>
            <span className="font-medium">18% 51/318</span>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-pink-400">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="w-6 h-6 bg-pink-400 rounded-full border-2 border-pink-500"></div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm text-gray-600">Deals amount</div>
          <div className="text-sm text-gray-500">by referrer category</div>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="px-2 py-1 bg-pink-500 text-white text-xs font-medium rounded">
              $11,695
            </span>
            <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
              <div className="bg-pink-500 h-full w-3/4"></div>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-gray-50 rounded h-16"></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SalesDynamic() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-sm font-medium text-gray-900 mb-1">Sales dynamic</h3>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-semibold text-gray-900">45.3%</span>
            <span className="text-2xl text-gray-300">$71,048</span>
          </div>
        </div>
        <button className="p-2 hover:bg-gray-50 rounded-lg">
          <ArrowUpRight className="w-4 h-4 text-gray-600" />
        </button>
      </div>

      <div className="mb-6">
        <div className="flex items-center gap-4 text-xs text-gray-500 mb-2">
          <span>W 5</span>
          <span>W 6</span>
          <span>W 7</span>
          <span>W 8</span>
          <span>W 11</span>
        </div>
        <div className="h-32 bg-gradient-to-b from-pink-50 to-transparent rounded-lg relative">
          <svg className="w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
            <path
              d="M 0 50 L 80 45 L 160 55 L 240 40 L 320 48 L 400 42"
              fill="none"
              stroke="#ec4899"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx="160" cy="55" r="4" fill="#3b82f6" stroke="white" strokeWidth="2" />
            <circle cx="240" cy="40" r="4" fill="#f97316" stroke="white" strokeWidth="2" />
            <circle cx="320" cy="48" r="4" fill="#10b981" stroke="white" strokeWidth="2" />
          </svg>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 text-pink-500" />
          <div>
            <div className="text-xs text-gray-600">Top sales</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-orange-500" />
          <div>
            <div className="text-xs text-gray-600">Sales streak</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Star className="w-4 h-4 text-yellow-500" />
          <div>
            <div className="text-xs text-gray-600">Top review</div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Work with platforms</span>
          <span className="px-2 py-1 bg-pink-500 text-white text-xs font-medium rounded">
            $156,841
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2">
              <span className="text-lg">🎨</span>
              <span className="text-sm text-gray-900">Dribbble</span>
            </div>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2">
              <span className="text-lg">📷</span>
              <span className="text-sm text-gray-900">Instagram</span>
            </div>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2">
              <span className="text-lg">G</span>
              <span className="text-sm text-gray-900">Google</span>
            </div>
            <span className="text-xs text-gray-600">14.1%</span>
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">28.1% $44,072</span>
            <span className="text-gray-600">5.4% $8,459</span>
          </div>
          <div className="flex justify-between">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              <span className="text-gray-600">Other</span>
            </div>
            <span className="text-gray-600">7.1% $11,135</span>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center text-white text-sm">
              E
            </div>
            <span className="text-sm font-medium text-gray-900">Eren Y.</span>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span className="font-semibold text-gray-900">$117,115</span>
            <span className="px-2 py-1 bg-gray-900 text-white text-xs font-medium rounded-full">
              22
            </span>
            <span className="text-gray-600">84</span>
            <span className="text-gray-600">0.79</span>
            <span className="text-gray-600">32%</span>
            <span className="px-2 py-1 bg-gray-900 text-white text-xs font-medium rounded-full">
              6
            </span>
            <span className="text-gray-600">15</span>
          </div>
        </div>
      </div>
    </div>
  );
}