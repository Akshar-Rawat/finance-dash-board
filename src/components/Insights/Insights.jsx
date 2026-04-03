import React from 'react';
import { useSelector } from 'react-redux';
import { TrendingUp, TrendingDown, DollarSign, AlertCircle } from 'lucide-react';

export const Insights = () => {
  const transactions = useSelector(state => state.transactions);

  // Calculate insights
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  const currentMonthTransactions = transactions.filter(t => {
    const date = new Date(t.date);
    return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
  });

  const previousMonthTransactions = transactions.filter(t => {
    const date = new Date(t.date);
    return date.getMonth() === currentMonth - 1 && date.getFullYear() === currentYear;
  });

  const currentMonthIncome = currentMonthTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const currentMonthExpenses = currentMonthTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const previousMonthExpenses = previousMonthTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  // Find highest spending category
  const categorySpending = {};
  currentMonthTransactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      categorySpending[t.category] = (categorySpending[t.category] || 0) + t.amount;
    });

  const highestCategory = Object.entries(categorySpending)
    .sort(([,a], [,b]) => b - a)[0];

  const monthlyChange = previousMonthExpenses > 0 
    ? ((currentMonthExpenses - previousMonthExpenses) / previousMonthExpenses * 100).toFixed(1)
    : 0;

  const insights = [
    {
      title: 'Monthly Spending Trend',
      value: `${monthlyChange > 0 ? '+' : ''}${monthlyChange}%`,
      icon: monthlyChange > 0 ? TrendingUp : TrendingDown,
      color: monthlyChange > 0 ? 'text-danger' : 'text-success',
      description: `Compared to last month`
    },
    {
      title: 'Highest Spending Category',
      value: highestCategory ? highestCategory[0] : 'N/A',
      icon: DollarSign,
      color: 'text-primary-600',
      description: highestCategory ? `$${highestCategory[1].toLocaleString('en-US', { minimumFractionDigits: 2 })}` : 'No data'
    },
    {
      title: 'Savings Rate',
      value: currentMonthIncome > 0 
        ? `${((currentMonthIncome - currentMonthExpenses) / currentMonthIncome * 100).toFixed(1)}%`
        : '0%',
      icon: TrendingUp,
      color: 'text-success',
      description: 'Of total income'
    }
  ];

  const recommendations = [
    {
      type: 'warning',
      title: 'High Food Spending',
      description: 'You spent 20% more on Food this month. Consider meal planning to reduce costs.',
      icon: AlertCircle
    },
    {
      type: 'success',
      title: 'Good Savings Progress',
      description: 'Your savings rate is above 20%. Keep up the great work!',
      icon: TrendingUp
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-page-title text-gray-900 dark:text-gray-100 mb-2">
          Financial Insights
        </h1>
        <p className="text-body text-gray-600 dark:text-gray-400">
          Understand your spending patterns and financial health
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {insights.map((insight, index) => (
          <div
            key={index}
            className="bg-gray-surface p-6 rounded-xl shadow-card dark:bg-gray-800"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-primary-50 rounded-lg dark:bg-primary-900/20">
                <insight.icon className={`w-6 h-6 ${insight.color}`} />
              </div>
            </div>
            
            <h3 className="text-card-title text-gray-600 dark:text-gray-400 mb-2">
              {insight.title}
            </h3>
            
            <p className={`text-metric-medium ${insight.color} mb-1`}>
              {insight.value}
            </p>
            
            <p className="text-caption text-gray-500 dark:text-gray-500">
              {insight.description}
            </p>
          </div>
        ))}
      </div>

      {/* Recommendations */}
      <div className="bg-gray-surface p-6 rounded-xl shadow-card dark:bg-gray-800">
        <h2 className="text-page-title text-gray-900 dark:text-gray-100 mb-6">
          Recommendations
        </h2>
        
        <div className="space-y-4">
          {recommendations.map((rec, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border ${
                rec.type === 'warning' 
                  ? 'bg-warning/10 border-warning/30 dark:bg-warning/5 dark:border-warning/20'
                  : 'bg-success/10 border-success/30 dark:bg-success/5 dark:border-success/20'
              }`}
            >
              <div className="flex items-start gap-3">
                <rec.icon className={`w-5 h-5 mt-0.5 ${
                  rec.type === 'warning' ? 'text-warning' : 'text-success'
                }`} />
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-1">
                    {rec.title}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {rec.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
