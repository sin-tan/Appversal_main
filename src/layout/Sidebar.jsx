import React, { useState } from 'react';

function Sidebar() {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <aside className="w-16 md:w-20 bg-white border-r py-6 flex flex-col items-center gap-4">
      {[0, 1, 2].map((index) => (
        <div
          key={index}
          className={`w-10 h-10 rounded-lg cursor-pointer transition-all ${
            activeIndex === index 
              ? 'bg-orange-500 shadow-lg' 
              : 'bg-gray-200 hover:bg-gray-300'
          }`}
          onClick={() => setActiveIndex(index)}
        />
      ))}
      <div className="w-10 h-10 rounded-lg bg-gray-200 hover:bg-gray-300 cursor-pointer mt-auto transition-all" />
    </aside>
  );
}

export default Sidebar;
