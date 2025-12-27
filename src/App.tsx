import Sidebar from './components/Sidebar';
import Header from './components/Header';
import { RevenueCard } from './components/MetricsCard';
import DataTable from './components/DataTable';
import { PlatformList, PlatformMetrics, SalesDynamic } from './components/PlatformCards';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />

      <div className="flex-1 overflow-auto">
        <Header title="New report" />

        <div className="p-6">
          <div className="mb-6">
            <RevenueCard />
          </div>

          <div className="mb-6">
            <DataTable />
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-1">
              <PlatformList />
              <div className="mt-6">
                <PlatformMetrics />
              </div>
            </div>

            <div className="col-span-2">
              <SalesDynamic />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
