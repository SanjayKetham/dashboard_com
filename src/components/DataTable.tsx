import { Filter, List, X } from 'lucide-react';

interface TableRow {
  name: string;
  initial: string;
  color: string;
  revenue: number;
  leads: number;
  sales: number;
  kpi: number;
  winRate: number;
  winCount: number;
  lossCount: number;
  hasIssue?: boolean;
}

export default function DataTable() {
  const data: TableRow[] = [
    {
      name: 'Armin A.',
      initial: 'A',
      color: 'bg-gray-600',
      revenue: 209633,
      leads: 118,
      sales: 41,
      kpi: 0.84,
      winRate: 31,
      winCount: 12,
      lossCount: 29,
    },
    {
      name: 'Mikasa A.',
      initial: 'M',
      color: 'bg-blue-400',
      revenue: 156841,
      leads: 103,
      sales: 54,
      kpi: 0.89,
      winRate: 39,
      winCount: 21,
      lossCount: 33,
      hasIssue: true,
    },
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
        <button className="px-3 py-1.5 bg-gray-900 text-white text-sm rounded-lg hover:bg-gray-800">
          Details
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-600">Sales</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-600">Revenue</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-600">Leads</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-600">KPI</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-600">W/L</th>
              <th className="text-left py-3 px-4"></th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 ${row.color} rounded-full flex items-center justify-center text-white text-sm font-medium`}>
                      {row.initial}
                    </div>
                    <span className="text-sm font-medium text-gray-900">{row.name}</span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className="text-sm font-semibold text-gray-900">
                    ${row.revenue.toLocaleString()}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 bg-gray-900 text-white text-xs font-medium rounded-full">
                      {row.sales}
                    </span>
                    <span className="text-sm text-gray-600">{row.leads}</span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className="text-sm text-gray-900">{row.kpi.toFixed(2)}</span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-900">{row.winRate}%</span>
                    <span className="px-2 py-1 bg-gray-900 text-white text-xs font-medium rounded-full">
                      {row.winCount}
                    </span>
                    <span className="text-sm text-gray-600">{row.lossCount}</span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  {row.hasIssue && (
                    <button className="w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center text-white hover:bg-pink-600">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}