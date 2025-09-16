import React from 'react';

function Topbar() {
  return (
    <header className="h-16 flex items-center justify-between px-6 bg-white border-b">
      <div>
        <h1 className="text-lg font-semibold">Overview dashboard</h1>
        <div className="text-xs text-gray-500">A consolidated view of your app efficiency by storefronts and key metrics.</div>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-sm text-gray-600">Last 7 Days</div>
        <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 cursor-pointer transition-colors">
          <span className="text-sm">⚙️</span>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
