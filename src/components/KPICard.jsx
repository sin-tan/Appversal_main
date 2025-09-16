import React from 'react';

function KPICard({ title, value, change }) {
  const isPositive = change && (change.includes('▲') || change.includes('+'));
  const isNegative = change && change.includes('▼');
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm flex flex-col">
      <div className="text-xs text-gray-500">{title}</div>
      <div className="text-2xl font-semibold mt-2">{value}</div>
      {change && (
        <div className={`text-sm mt-1 ${isPositive ? 'text-green-600' : isNegative ? 'text-red-500' : 'text-gray-600'}`}>
          {change}
        </div>
      )}
    </div>
  );
}

export default KPICard;
