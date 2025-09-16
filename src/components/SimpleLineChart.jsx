import React from 'react';

function SimpleLineChart({ data, labels }) {
  const maxValue = Math.max(...data);
  const minValue = Math.min(...data);
  const range = maxValue - minValue;
  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * 100;
    const y = 100 - ((value - minValue) / range) * 80;
    return `${x},${y}`;
  }).join(' ');
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      <div className="text-sm font-medium mb-4">Trends</div>
      <div className="h-48 relative">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#f3f4f6" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          <path d={`M 0,100 L ${points} L 100,100 Z`} fill="rgb(249 115 22)" fillOpacity="0.1" />
          <polyline fill="none" stroke="rgb(249 115 22)" strokeWidth="2" points={points} />
          {data.map((value, index) => {
            const x = (index / (data.length - 1)) * 100;
            const y = 100 - ((value - minValue) / range) * 80;
            return (
              <circle key={index} cx={x} cy={y} r="3" fill="rgb(249 115 22)" className="hover:r-4 transition-all cursor-pointer" />
            );
          })}
        </svg>
        <div className="flex justify-between mt-2 text-xs text-gray-500">
          {labels.map((label, index) => (
            <span key={index}>{label}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SimpleLineChart;
