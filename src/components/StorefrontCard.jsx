import React from 'react';

function StorefrontCard() {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm h-full flex flex-col">
      <div className="text-sm font-medium mb-3">Storefronts</div>
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center mb-4">
            <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
          </div>
          <div className="text-gray-400 text-sm">Interactive map</div>
          <div className="text-gray-400 text-sm">coming soon</div>
        </div>
      </div>
    </div>
  );
}

export default StorefrontCard;
