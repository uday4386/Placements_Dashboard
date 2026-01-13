
import React from 'react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon, trend }) => {
    return (
        <motion.div
            className="glass-card"
            whileHover={{ y: -5 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{title}</p>
                    <h3 className="stat-value" style={{ margin: 0 }}>{value}</h3>
                </div>
                <div style={{
                    padding: '10px',
                    borderRadius: '12px',
                    background: 'rgba(59, 130, 246, 0.1)',
                    color: 'var(--accent-primary)'
                }}>
                    {icon}
                </div>
            </div>
            {trend && (
                <div style={{ marginTop: '1rem', fontSize: '0.8rem', color: '#4ade80' }}>
                    {trend}
                </div>
            )}
        </motion.div>
    );
};

export default StatCard;
