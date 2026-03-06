import React, { useState, useEffect } from 'react';

const AddSubscriptionForm = ({ userId, onSubscriptionAdded }) => {
    const [categories, setCategories] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        amount: '',
        nextBillingDate: '',
        categoryId: ''
    });

    // Fetch categories for the dropdown
    useEffect(() => {
        fetch(`http://localhost:8080/api/users/${userId}/categories`)
            .then(res => res.json())
            .then(data => setCategories(data));
    }, [userId]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const payload = {
            name: formData.name,
            amount: parseFloat(formData.amount),
            nextBillingDate: formData.nextBillingDate,
            category: { id: parseInt(formData.categoryId) } // Matches your backend Entity structure
        };

        const response = await fetch(`http://localhost:8080/api/users/${userId}/subscriptions`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            onSubscriptionAdded(); // Refresh the list in the parent component
            setFormData({ name: '', amount: '', nextBillingDate: '', categoryId: '' });
        }
    };
    

    return (
        <form onSubmit={handleSubmit} className="add-sub-form">
            <h3>Add New Subscription</h3>
            <input 
                type="text" placeholder="Name (e.g. Netflix)" required
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} 
            />
            <input 
                type="number" step="0.01" placeholder="Amount" required
                value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} 
            />
            <input 
                type="date" required
                value={formData.nextBillingDate} onChange={e => setFormData({...formData, nextBillingDate: e.target.value})} 
            />
            <select 
                required value={formData.categoryId} 
                onChange={e => setFormData({...formData, categoryId: e.target.value})}
            >
                <option value="">Select Category</option>
                {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
            </select>
            <button type="submit">Add Subscription</button>
        </form>
    );
};



export default AddSubscriptionForm;