export const mockTransactions = [
  {
    id: '1',
    date: '2024-01-15',
    description: 'Salary Deposit',
    category: 'Income',
    amount: 5000,
    type: 'income',
    status: 'completed'
  },
  {
    id: '2',
    date: '2024-01-16',
    description: 'Grocery Store',
    category: 'Food',
    amount: 156.32,
    type: 'expense',
    status: 'completed'
  },
  {
    id: '3',
    date: '2024-01-17',
    description: 'Electric Bill',
    category: 'Bills',
    amount: 89.50,
    type: 'expense',
    status: 'completed'
  },
  {
    id: '4',
    date: '2024-01-18',
    description: 'Freelance Project',
    category: 'Income',
    amount: 1200,
    type: 'income',
    status: 'completed'
  },
  {
    id: '5',
    date: '2024-01-19',
    description: 'Restaurant',
    category: 'Food',
    amount: 67.89,
    type: 'expense',
    status: 'completed'
  },
  {
    id: '6',
    date: '2024-01-20',
    description: 'Gas Station',
    category: 'Transport',
    amount: 45.00,
    type: 'expense',
    status: 'completed'
  },
  {
    id: '7',
    date: '2024-01-21',
    description: 'Netflix Subscription',
    category: 'Entertainment',
    amount: 15.99,
    type: 'expense',
    status: 'completed'
  },
  {
    id: '8',
    date: '2024-01-22',
    description: 'Gym Membership',
    category: 'Health',
    amount: 29.99,
    type: 'expense',
    status: 'completed'
  }
];

export const categories = [
  'all',
  'Food',
  'Transport',
  'Bills',
  'Entertainment',
  'Health',
  'Shopping',
  'Income',
  'Other'
];

export const monthlyData = [
  { month: 'Jan', income: 6200, expenses: 2400 },
  { month: 'Feb', income: 5800, expenses: 2100 },
  { month: 'Mar', income: 6500, expenses: 2800 },
  { month: 'Apr', income: 7200, expenses: 2500 },
  { month: 'May', income: 6800, expenses: 2300 },
  { month: 'Jun', income: 7500, expenses: 2900 }
];

export const categorySpending = [
  { category: 'Food', amount: 450, color: '#ef4444' },
  { category: 'Transport', amount: 200, color: '#f59e0b' },
  { category: 'Bills', amount: 350, color: '#3b82f6' },
  { category: 'Entertainment', amount: 150, color: '#8b5cf6' },
  { category: 'Health', amount: 100, color: '#10b981' },
  { category: 'Shopping', amount: 300, color: '#ec4899' }
];
