import React, { useEffect, useState } from 'react';
import KPICard from '../components/KPICard';
import SimpleLineChart from '../components/SimpleLineChart';
import AdsTable from '../components/AdsTable';
import StorefrontCard from '../components/StorefrontCard';
import BiggestChanges from '../components/BiggestChanges';
import { mockMetrics, mockTimeseries, mockTableRows } from '../mockData';

function DashboardPage() {
  const [metrics, setMetrics] = useState(mockMetrics);
  const [timeseries, setTimeseries] = useState(mockTimeseries);
  const [tableRows, setTableRows] = useState(mockTableRows);

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      // Data is already loaded from mockData
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-6">
      {/* KPI row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {metrics.map((m, i) => (
          <KPICard key={i} title={m.title} value={m.value} change={m.change} />
        ))}
      </div>
      {/* Middle row: Storefronts + Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <StorefrontCard />
        <SimpleLineChart data={timeseries.data} labels={timeseries.labels} />
      </div>
      {/* Bottom row: Top List + Biggest Changes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <AdsTable rows={tableRows} />
        <BiggestChanges rows={tableRows} />
      </div>
    </div>
  );
}

export default DashboardPage;
