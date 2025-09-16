import React from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

function AppLayout({ children }) {
  return (
    <div className="min-h-screen flex bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}

export default AppLayout;
