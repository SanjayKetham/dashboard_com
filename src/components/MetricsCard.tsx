import { ArrowUp, ArrowDown, TrendingUp, Star } from 'lucide-react';

interface MetricsCardProps {
  title: string;
  value: string | number;
  change?: number;
  trend?: 'up' | 'down';
  subtitle?: string;
  variant?: 'default' | 'primary' | 'dark';
  icon?: React.ReactNode;
}

export default function MetricsCard({
  title,
  value,
  change,
  trend,
  subtitle,
  variant = 'default',
  icon
}: MetricsCardProps) {
  return (
    <div className={`
      rounded-xl p-4 border
      ${variant === 'dark' ? 'bg-gray-900 border-gray-800 text-white' : 'bg-white border-gray-200'}
      ${variant === 'primary' ? 'border-pink-200' : ''}
    `}>
      <div className="flex items-center justify-between mb-2">
        <span className={`text-sm ${variant === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
          {title}
        </span>
        {icon && icon}
      </div>
      <div className="flex items-baseline gap-2">
        <span className={`text-2xl font-semibold ${variant === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {value}
        </span>
        {change !== undefined && (
          <span className={`text-sm flex items-center gap-1 ${
            trend === 'up' ? 'text-green-600' : 'text-red-600'
          }`}>
            {trend === 'up' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
            {Math.abs(change)}%
          </span>
        )}
      </div>
      {subtitle && (
        <div className="mt-2 flex items-center gap-2">
          <div className="w-6 h-6 bg-blue-400 rounded-full flex items-center justify-center text-white text-xs">
            M
          </div>
          <span className="text-sm text-gray-600">{subtitle}</span>
        </div>
      )}
    </div>
  );
}

export function RevenueCard() {
  const users = [
    { name: 'Armin A.', revenue: 209633, percentage: 39.63, color: 'bg-gray-600', initial: 'A' },
    { name: 'Mikasa A.', revenue: 156841, percentage: 29.65, color: 'bg-blue-400', initial: 'M' },
    { name: 'Eren Y.', revenue: 117115, percentage: 22.14, color: 'bg-orange-400', initial: 'E' },
    { name: 'Other', revenue: 45386, percentage: 8.58, color: 'bg-gray-900', initial: 'O' },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-sm text-gray-600 mb-1">Revenue</h2>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-semibold text-gray-900">$528,976</span>
            <span className="text-2xl text-gray-300">.82</span>
            <span className="px-2 py-1 bg-red-100 text-red-600 text-xs rounded-full flex items-center gap-1">
              <ArrowDown className="w-3 h-3" />
              7.9%
            </span>
            <span className="px-2 py-1 bg-red-100 text-red-600 text-xs rounded-full">
              $27,335.04
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-2">
            vs prev. $601,641.73 Jun 1 - Aug 31, 2023
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" defaultChecked />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gray-900"></div>
          </label>
          <span className="text-sm text-gray-600">Timeframe</span>
          <span className="text-sm text-gray-900 font-medium">Sep 1 - Nov 30, 2023</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3 mb-6">
        {users.map((user, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className={`w-10 h-10 ${user.color} rounded-full flex items-center justify-center text-white font-medium`}>
              {user.initial}
            </div>
            <div>
              <div className="text-sm font-semibold text-gray-900">
                ${user.revenue.toLocaleString()}
              </div>
              <div className="text-xs text-gray-500">{user.percentage}%</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-4 gap-3">
        <div className="bg-gray-50 rounded-lg p-3">
          <div className="text-xs text-gray-600 mb-1">Top sales</div>
          <div className="text-2xl font-semibold text-gray-900 mb-2">72</div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-400 rounded-full flex items-center justify-center text-white text-xs">
              M
            </div>
            <span className="text-sm text-gray-600">Mikasa</span>
          </div>
        </div>

        <div className="bg-gray-900 text-white rounded-lg p-3">
          <div className="flex items-center justify-between mb-1">
            <div className="text-xs text-gray-400">Best deal</div>
            <Star className="w-4 h-4" />
          </div>
          <div className="text-sm font-medium mb-2">Rolf Inc.</div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-white text-gray-900 rounded-full flex items-center justify-center text-xs font-medium">
              R
            </div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-3 border-2 border-pink-300">
          <div className="text-xs text-gray-600 mb-1">Deals</div>
          <div className="text-2xl font-semibold text-gray-900 mb-1">62%</div>
          <div className="flex items-center gap-1 text-xs text-gray-600">
            <ArrowDown className="w-3 h-3" /> 5
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-3 border-2 border-pink-300">
          <div className="text-xs text-gray-600 mb-1">Value</div>
          <div className="px-2 py-1 bg-pink-500 text-white text-sm font-semibold rounded inline-block mb-1">
            +288%
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-600">
            <ArrowUp className="w-3 h-3" /> 7.9%
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-3">
          <div className="text-xs text-gray-600 mb-1">Win rate</div>
          <div className="flex items-center gap-1">
            <ArrowUp className="w-4 h-4 text-green-600" />
            <span className="text-2xl font-semibold text-gray-900">1.2%</span>
          </div>
        </div>
      </div>
    </div>
  );
}