import React, { useState, useEffect } from 'react';
import axios from 'axios';

function SubscriptionList({ userId, refreshKey, onSubscriptionDeleted }) {
    const [subscriptions, setSubscriptions] = useState([]);

    useEffect(() => {
        axios.get(`http://localhost:8080/api/users/${userId}/subscriptions`)
            .then(res => setSubscriptions(res.data))
            .catch(err => console.error(err));
    }, [userId, refreshKey]);

    // --- NEW DELETE LOGIC ---
    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this subscription?")) {
            try {
                // Calls your Spring Boot @DeleteMapping endpoint
                const response = await axios.delete(`http://localhost:8080/api/users/subscriptions/${id}`);
                
                if (response.status === 200 || response.status === 204) {
                    // This triggers handleUpdate in App.js to refresh the whole dashboard
                    onSubscriptionDeleted(); 
                }
            } catch (err) {
                console.error("Error deleting subscription:", err);
                alert("Could not delete the subscription. Check if the backend is running.");
            }
        }
    };

    return (
        <div style={{ marginTop: '20px' }}>
            <h3>Current Subscriptions</h3>
            <table border="1" cellPadding="10" style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ backgroundColor: '#f4f4f4' }}>
                        <th>Name</th>
                        <th>Amount</th>
                        <th>Category</th>
                        <th>Action</th> {/* New Column */}
                    </tr>
                </thead>
                <tbody>
                    {subscriptions.map(sub => (
                        <tr key={sub.id}>
                            <td>{sub.name}</td>
                            <td>${sub.amount.toFixed(2)}</td>
                            <td>{sub.category?.name || 'General'}</td>
                            <td style={{ textAlign: 'center' }}>
                                <button 
                                    onClick={() => handleDelete(sub.id)}
                                    style={{ 
                                        backgroundColor: '#e74c3c', 
                                        color: 'white', 
                                        border: 'none', 
                                        padding: '5px 10px', 
                                        borderRadius: '4px', 
                                        cursor: 'pointer' 
                                    }}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default SubscriptionList;