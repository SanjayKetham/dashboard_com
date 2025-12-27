import { Star, Clock, ListChecks, Target, LayoutDashboard, FileText, ChevronDown, ChevronRight, Plus, Search, Settings } from 'lucide-react';
import { useState } from 'react';

export default function Sidebar() {
  const [sharedOpen, setSharedOpen] = useState(true);
  const [reportsOpen, setReportsOpen] = useState(true);

  return (
    <div className="w-64 bg-white h-screen flex flex-col border-r border-gray-200">
      <div className="p-4 flex items-center gap-3 border-b border-gray-200">
        <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
          <span className="text-white font-bold text-lg">C</span>
        </div>
        <span className="font-medium text-sm">Codename.com</span>
        <ChevronDown className="w-4 h-4 ml-auto text-gray-400" />
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        <div className="space-y-1 mb-4">
          <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
            <Star className="w-4 h-4" />
            <span>Starred</span>
          </button>
          <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
            <Clock className="w-4 h-4" />
            <span>Recent</span>
          </button>
          <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
            <ListChecks className="w-4 h-4" />
            <span>Sales list</span>
          </button>
          <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
            <Target className="w-4 h-4" />
            <span>Goals</span>
          </button>
          <button className="w-full flex items-center gap-2 px-3 py-2 text-sm bg-pink-50 text-gray-900 rounded-lg">
            <div className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center -ml-1">
              <LayoutDashboard className="w-4 h-4 text-white" />
            </div>
            <span className="font-medium">Dashboard</span>
            <Plus className="w-4 h-4 ml-auto text-gray-400" />
          </button>
        </div>

        <div className="mb-4">
          <div className="px-3 py-2 flex items-center justify-between">
            <span className="text-xs font-medium text-gray-500">Codename</span>
          </div>

          <div className="space-y-1">
            <button
              onClick={() => setSharedOpen(!sharedOpen)}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg"
            >
              {sharedOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              <span>Shared with me</span>
            </button>

            {sharedOpen && (
              <div className="ml-6 space-y-1">
                <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                  <span>Cargo2go</span>
                </button>
                <button className="w-full flex items-center justify-between gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                  <span>Cloudzr</span>
                  <span className="bg-pink-500 text-white text-xs w-5 h-5 rounded flex items-center justify-center">2</span>
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                  <span>Idioma</span>
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                  <span>Syllables</span>
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                  <span>x-Qb</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="px-3 py-2 flex items-center justify-between">
            <span className="text-xs font-medium text-gray-500">Reports</span>
            <Plus className="w-4 h-4 text-gray-400" />
          </div>

          <div className="space-y-1">
            <button
              onClick={() => setReportsOpen(!reportsOpen)}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg"
            >
              {reportsOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              <span>Share with me</span>
            </button>

            {reportsOpen && (
              <div className="ml-6 space-y-1">
                <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                  <span>Deals by user</span>
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                  <span>Deal duration</span>
                </button>
              </div>
            )}

            <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
              {reportsOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              <span>My reports</span>
            </button>

            {reportsOpen && (
              <div className="ml-6 space-y-1">
                <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                  <span>Emails received</span>
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                  <span>Deal duration</span>
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-pink-600 hover:bg-gray-50 rounded-lg">
                  <span>New report</span>
                </button>
                <button className="w-full flex items-center justify-between gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                  <span>Analytics</span>
                  <span className="bg-pink-500 text-white text-xs w-5 h-5 rounded flex items-center justify-center">7</span>
                </button>
              </div>
            )}

            <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-500 hover:bg-gray-50 rounded-lg">
              <FileText className="w-4 h-4" />
              <span>Manage folders</span>
            </button>
          </div>
        </div>
      </div>

      <div className="p-3 border-t border-gray-200 space-y-2">
        <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
          <Search className="w-4 h-4" />
        </button>
        <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}