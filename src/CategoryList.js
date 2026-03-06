import React from 'react';

// 1. Icon Helper
const getIcon = (name) => {
    if (name === 'Entertainment') return '🎬';
    if (name === 'Gaming') return '🎮';
    return '💰';
};

const CategoryList = ({ categories = [], subscriptions = [] }) => {
    return (
        <div style={{ marginTop: '20px' }}>
            <h3 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px' }}>Budget Progress</h3>
            
            {categories.length === 0 ? (
                <p>No categories created yet.</p>
            ) : (
                categories.map(cat => {
                    // 2. Logic: Match subscriptions to this category by ID
                    const spent = (subscriptions || [])
                        .filter(sub => sub.category && sub.category.id === cat.id)
                        .reduce((sum, sub) => sum + sub.amount, 0);

                    const limit = cat.budgetLimit || 1;
                    const percentage = Math.min((spent / limit) * 100, 100);
                    const barColor = spent > limit ? '#ff4d4d' : '#4CAF50';

                    return (
                        <div key={cat.id} style={{ marginBottom: '20px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                {/* 3. Show Icon and Name */}
                                <span style={{ fontWeight: 'bold' }}>
                                    {getIcon(cat.name)} {cat.name}
                                </span>
                                <span style={{ color: '#666' }}>
                                    ${spent.toFixed(2)} / ${limit}
                                </span>
                            </div>

                            {/* 4. THE MISSING PROGRESS BAR UI */}
                            <div style={{ 
                                width: '100%', 
                                backgroundColor: '#e0e0e0', 
                                borderRadius: '10px', 
                                height: '12px',
                                overflow: 'hidden'
                            }}>
                                <div style={{ 
                                    width: `${percentage}%`, 
                                    backgroundColor: barColor, 
                                    height: '100%',
                                    transition: 'width 0.5s ease-in-out'
                                }} />
                            </div>
                        </div>
                    );
                })
            )}
        </div>
    );
};

export default CategoryList;