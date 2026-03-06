import React, { useState } from 'react';
import axios from 'axios';

function AddCategoryForm({ userId, onCategoryAdded }) {
    // 1. Setup local state for the form inputs
    const [name, setName] = useState('');
    const [limit, setLimit] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault(); // Prevents the browser from refreshing the page

        const newCategory = {
            name: name,
            budgetLimit: parseFloat(limit)
        };

        // 2. Send the POST request to Spring Boot
        axios.post(`http://localhost:8080/api/users/${userId}/categories`, newCategory)
            .then(response => {
                alert("Category Saved to MySQL!");
                setName('');  // Clear the input
                setLimit(''); // Clear the input
                onCategoryAdded(); // Tell the parent component to refresh the list
            })
            .catch(error => console.error("Error saving category:", error));
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: '30px', padding: '15px', background: '#f9f9f9' }}>
            <h3>Add New Budget Category</h3>
            <input 
                type="text" 
                placeholder="Category Name (e.g. Utilities)" 
                style={{ marginRight: '12px', padding: '2px' }}
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                required 
            />
            <input 
                type="number" 
                placeholder="Budget Limit ($)" 
                style={{ marginRight: '12px', padding: '2px' }}
                value={limit} 
                onChange={(e) => setLimit(e.target.value)} 
                required 
            />
            <button type="submit">Create Category</button>
        </form>
    );
}

export default AddCategoryForm;