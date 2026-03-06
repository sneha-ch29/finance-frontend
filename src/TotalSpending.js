import React, { useState, useEffect } from 'react';
import axios from 'axios';

function TotalSpending({ userId, refreshKey }) {
    const [total, setTotal] = useState(0);

    useEffect(() => {
        // We use the "total" endpoint we created in the SubscriptionController
        axios.get(`http://localhost:8080/api/users/${userId}/subscriptions/total`)
            .then(res => setTotal(res.data))
            .catch(err => console.error("Error fetching total:", err));
    }, [userId, refreshKey]);

    return (
        <div style={{ 
            background: '#2c3e50', 
            color: 'white', 
            padding: '20px', 
            borderRadius: '10px', 
            textAlign: 'center',
            marginBottom: '20px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
            <h2 style={{ margin: 0, fontSize: '1.2rem', opacity: 0.8 }}>Total Monthly Spending</h2>
            <p style={{ margin: '10px 0 0 0', fontSize: '2.5rem', fontWeight: 'bold' }}>
                ${total.toFixed(2)}
            </p>
        </div>
    );
}

export default TotalSpending;