import { Search, Menu, Plus, Download, Share2, Filter } from 'lucide-react';

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  const users = [
    { name: 'Armin A.', color: 'bg-gray-600' },
    { name: 'Eren Y.', color: 'bg-orange-400' },
    { name: 'Mikasa A.', color: 'bg-blue-400' },
  ];

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder='Try searching "insights"'
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Menu className="w-5 h-5 text-gray-600 cursor-pointer" />
          <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-pink-400 rounded-full cursor-pointer"></div>
          <button className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-white hover:bg-pink-600">
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="px-6 py-4 flex items-center justify-between border-t border-gray-100">
        <div className="flex items-center gap-3">
          <button className="px-3 py-1.5 bg-gray-100 rounded-lg flex items-center gap-2 text-sm hover:bg-gray-200">
            <Plus className="w-4 h-4" />
          </button>
          <div className="flex items-center -space-x-2">
            {users.map((user, i) => (
              <div
                key={i}
                className={`w-8 h-8 ${user.color} rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-medium`}
                title={user.name}
              >
                {user.name.split(' ').map(n => n[0]).join('')}
              </div>
            ))}
          </div>
          <button className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-xs font-bold">
            C
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <Filter className="w-4 h-4 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <Download className="w-4 h-4 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <Share2 className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="px-6 py-6">
        <h1 className="text-3xl font-light text-gray-300">{title}</h1>
      </div>
    </div>
  );
}