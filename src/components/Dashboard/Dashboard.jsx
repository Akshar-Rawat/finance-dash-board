import React from 'react';
import { SummaryCards } from './SummaryCards';
import { BalanceTrendChart } from './BalanceTrendChart';
import { CategoryChart } from './CategoryChart';

export const Dashboard = () => {
  return (
    <div className="space-y-8">
      <SummaryCards />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <BalanceTrendChart />
        </div>
        <div>
          <CategoryChart />
        </div>
      </div>
    </div>
  );
};
