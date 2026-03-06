import React, { useState, useEffect, useCallback } from 'react';
import CategoryList from './CategoryList';
import AddCategoryForm from './AddCategoryForm';
import AddSubscriptionForm from './AddSubscriptionForm';
import SubscriptionList from './SubscriptionList';
import TotalSpending from './TotalSpending';

function App() {
  // 1. Define the missing state variables
  const [categories, setCategories] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0); // Single key to trigger refreshes
  const [subRefresh, setSubRefresh] = useState(0);
  const userId = 1;

  // 2. Centralized Fetch Logic
  const fetchData = useCallback(async () => {
    try {
      const [catRes, subRes] = await Promise.all([
        fetch(`http://localhost:8080/api/users/${userId}/categories`),
        fetch(`http://localhost:8080/api/users/${userId}/subscriptions`)
      ]);

      const catData = await catRes.json();
      const subData = await subRes.json();

      setCategories(catData);
      setSubscriptions(subData);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  }, [userId]);

  // Initial load and refresh trigger
  useEffect(() => {
    fetchData();
  }, [fetchData, refreshKey]);

  const handleUpdate = () => {
    setRefreshKey(prev => prev + 1);
  };
  const handleSubscriptionAdded = () => {
    setSubRefresh(prev => prev + 1);
  };

  return (
    <div style={{ padding: '40px', maxWidth: '900px', margin: '0 auto', backgroundColor: '#f4f7f6', minHeight: '100vh' }}>
      <header style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: '#2c3e50' }}>🏦 Personal Finance Dashboard</h1>
      </header>
      
      {/* Total Spending can now use the state directly or its own refresh */}
      <TotalSpending userId={userId} refreshKey={refreshKey} />
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
        
        {/* Budget Layer */}
        <section style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <AddCategoryForm userId={userId} onCategoryAdded={handleUpdate} />
          <hr style={{ margin: '20px 0' }} />
          {/* categories and subscriptions are now defined and passed here */}
          <CategoryList categories={categories} subscriptions={subscriptions} />
        </section>

        {/* Expense Layer */}
        <section style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <AddSubscriptionForm userId={userId} onSubscriptionAdded={handleUpdate} />
          <hr style={{ margin: '20px 0' }} />
          <SubscriptionList userId={userId} refreshKey={subRefresh} onSubscriptionDeleted={handleSubscriptionAdded} />
        </section>

      </div>
    </div>
  );
}

export default App;