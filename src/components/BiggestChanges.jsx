import React from 'react';

function BiggestChanges({ rows }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      <div className="text-sm font-medium mb-3">Biggest Changes</div>
      <div className="space-y-3">
        {rows.map((r, i) => (
          <div key={i} className="flex items-center gap-4">
            <div className={`w-2 h-2 rounded-full ${i % 2 === 0 ? 'bg-green-500' : 'bg-orange-500'}`} />
            <div className="flex-1">
              <div className="text-sm">{r.campaign}</div>
              <div className="w-full bg-gray-100 rounded h-2 mt-2">
                <div 
                  className="h-2 rounded bg-orange-500 transition-all duration-1000" 
                  style={{ width: `${40 + i * 10}%` }} 
                />
              </div>
            </div>
            <div className="text-sm font-semibold">{r.spend}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BiggestChanges;
