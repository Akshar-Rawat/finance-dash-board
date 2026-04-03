import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-bg dark:bg-gray-900">
      <Sidebar />
      <div className="ml-60">
        <Header />
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
};
