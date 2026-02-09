import React, { useState } from 'react';
import Layout from './components/Layout';
import { TransactionProvider } from './context/TransactionContext';
import { Dashboard } from './components/Dashboard';
import { TransactionList } from './components/TransactionList';
import { AddTransaction } from './components/AddTransaction';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Listen for the custom event from Navbar (or handle via context/props if preferred)
  // For simplicity since Layout triggers it via window event in my previous code:
  React.useEffect(() => {
    const handleOpenModal = () => setIsModalOpen(true);
    window.addEventListener('openAddTransactionModal', handleOpenModal);
    return () => window.removeEventListener('openAddTransactionModal', handleOpenModal);
  }, []);

  return (
    <TransactionProvider>
      <Layout>
        <Dashboard />
        <TransactionList />
        <AddTransaction isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </Layout>
    </TransactionProvider>
  );
}

export default App;
