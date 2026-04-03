import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './store/store';
import { MainLayout } from './components/Layout/MainLayout';
import { Dashboard } from './components/Dashboard/Dashboard';
import { Transactions } from './components/Transactions/Transactions';
import { Insights } from './components/Insights/Insights';
import { RoleSelector } from './components/Layout/RoleSelector';
import { setTransactions } from './store/actions';
import { mockTransactions } from './utils/mockData';
import { useSelector } from 'react-redux';

// Main App Component with routing simulation
const AppContent = () => {
  const [currentPage, setCurrentPage] = React.useState('dashboard');
  const theme = useSelector(state => state.theme);

  useEffect(() => {
    // Initialize with mock data if no data exists
    const currentState = store.getState();
    if (currentState.transactions.length === 0) {
      store.dispatch(setTransactions(mockTransactions));
    }
  }, []);

  // Apply theme to document
  React.useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'transactions':
        return <Transactions />;
      case 'insights':
        return <Insights />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <MainLayout>
      <RoleSelector />
      {/* Navigation Tabs */}
      <div className="flex gap-4 mb-8 border-b border-gray-border dark:border-gray-700">
        {[
          { id: 'dashboard', label: 'Dashboard' },
          { id: 'transactions', label: 'Transactions' },
          { id: 'insights', label: 'Insights' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setCurrentPage(tab.id)}
            className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors ${
              currentPage === tab.id
                ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      
      {renderPage()}
    </MainLayout>
  );
};

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <AppContent />
      </PersistGate>
    </Provider>
  );
}

export default App;
