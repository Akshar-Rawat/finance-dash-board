import React from 'react';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { useSelector } from 'react-redux';

export const SummaryCards = () => {
  const transactions = useSelector(state => state.transactions);

  // Calculate totals
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalBalance = totalIncome - totalExpenses;

  const cards = [
    {
      title: 'Total Balance',
      value: `$${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: DollarSign,
      trend: totalBalance >= 0 ? 'positive' : 'negative',
      trendValue: '+12.5%',
      subtitle: 'monthly growth'
    },
    {
      title: 'Total Income',
      value: `$${totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: TrendingUp,
      trend: 'positive',
      trendValue: '+8.2%',
      subtitle: 'this month'
    },
    {
      title: 'Total Expenses',
      value: `$${totalExpenses.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: TrendingDown,
      trend: 'negative',
      trendValue: '+3.1%',
      subtitle: 'this month'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-gray-surface p-6 rounded-xl shadow-card dark:bg-gray-800 hover:shadow-lg transition-shadow"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-primary-50 rounded-lg dark:bg-primary-900/20">
              <card.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            </div>
            <div className={`flex items-center gap-1 text-sm ${
              card.trend === 'positive' ? 'text-success' : 'text-danger'
            }`}>
              {card.trend === 'positive' ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              <span>{card.trendValue}</span>
            </div>
          </div>
          
          <h3 className="text-card-title text-gray-600 dark:text-gray-400 mb-2">
            {card.title}
          </h3>
          
          <p className="text-metric-large text-gray-900 dark:text-gray-100 mb-1">
            {card.value}
          </p>
          
          <p className="text-caption text-gray-500 dark:text-gray-500">
            {card.subtitle}
          </p>
        </div>
      ))}
    </div>
  );
};
