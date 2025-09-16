import React from 'react';

function AdsTable({ rows }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm overflow-auto">
      <div className="text-sm font-medium mb-3">Top List</div>
      <table className="w-full text-sm table-auto">
        <thead>
          <tr className="text-left text-gray-500">
            <th className="pb-2">Campaigns</th>
            <th className="pb-2">Region</th>
            <th className="pb-2">Spend</th>
            <th className="pb-2">Installs</th>
            <th className="pb-2">Conversion</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t hover:bg-gray-50">
              <td className="py-2">{r.campaign}</td>
              <td className="py-2 text-gray-600">{r.region}</td>
              <td className="py-2 font-semibold">{r.spend}</td>
              <td className="py-2">{r.installs}</td>
              <td className="py-2 text-gray-600">{r.conv}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdsTable;
