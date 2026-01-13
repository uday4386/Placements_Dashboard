
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { User, Shield, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
    const { loginStudent, loginAdmin } = useAuth();
    const navigate = useNavigate();
    const [mode, setMode] = useState('student'); // 'student' or 'admin'
    const [formData, setFormData] = useState({ roll: '', username: '', password: '' });
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (mode === 'student') {
            if (loginStudent(formData.roll)) {
                navigate('/');
            } else {
                setError('Roll Number not found in records.');
            }
        } else {
            if (loginAdmin(formData.username, formData.password)) {
                navigate('/');
            } else {
                setError('Invalid Admin credentials.');
            }
        }
    };

    return (
        <div style={{
            height: '100vh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            background: 'radial-gradient(circle at center, #1e293b 0%, #0f172a 100%)'
        }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card"
                style={{ width: '100%', maxWidth: '400px', padding: '2.5rem' }}
            >
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem', background: 'linear-gradient(to right, #60a5fa, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        Placement Portal
                    </h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Sign in to continue</p>
                </div>

                {/* Toggle */}
                <div style={{
                    display: 'flex',
                    background: 'rgba(0,0,0,0.2)',
                    padding: '4px',
                    borderRadius: '12px',
                    marginBottom: '2rem'
                }}>
                    <button
                        type="button"
                        onClick={() => { setMode('student'); setError(''); }}
                        style={{
                            flex: 1,
                            padding: '10px',
                            border: 'none',
                            borderRadius: '8px',
                            background: mode === 'student' ? 'var(--bg-secondary)' : 'transparent',
                            color: mode === 'student' ? 'white' : 'var(--text-secondary)',
                            cursor: 'pointer',
                            fontWeight: 500,
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                            transition: 'all 0.3s'
                        }}
                    >
                        <User size={16} /> Student
                    </button>
                    <button
                        type="button"
                        onClick={() => { setMode('admin'); setError(''); }}
                        style={{
                            flex: 1,
                            padding: '10px',
                            border: 'none',
                            borderRadius: '8px',
                            background: mode === 'admin' ? 'var(--bg-secondary)' : 'transparent',
                            color: mode === 'admin' ? 'white' : 'var(--text-secondary)',
                            cursor: 'pointer',
                            fontWeight: 500,
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                            transition: 'all 0.3s'
                        }}
                    >
                        <Shield size={16} /> Admin
                    </button>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.5rem' }}>
                    {mode === 'student' ? (
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Roll Number</label>
                            <input
                                type="text"
                                placeholder="e.g. 22JK1A0501"
                                value={formData.roll}
                                onChange={e => setFormData({ ...formData, roll: e.target.value })}
                                style={{
                                    width: '100%', padding: '1rem', borderRadius: '12px',
                                    border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.2)',
                                    color: 'white', outline: 'none', fontSize: '1rem', boxSizing: 'border-box'
                                }}
                            />
                        </div>
                    ) : (
                        <>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Username</label>
                                <input
                                    type="text"
                                    value={formData.username}
                                    onChange={e => setFormData({ ...formData, username: e.target.value })}
                                    style={{
                                        width: '100%', padding: '1rem', borderRadius: '12px',
                                        border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.2)',
                                        color: 'white', outline: 'none', fontSize: '1rem', boxSizing: 'border-box'
                                    }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Password</label>
                                <input
                                    type="password"
                                    value={formData.password}
                                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                                    style={{
                                        width: '100%', padding: '1rem', borderRadius: '12px',
                                        border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.2)',
                                        color: 'white', outline: 'none', fontSize: '1rem', boxSizing: 'border-box'
                                    }}
                                />
                            </div>
                        </>
                    )}

                    {error && <div style={{ color: '#ef4444', fontSize: '0.9rem', textAlign: 'center' }}>{error}</div>}

                    <button className="btn btn-primary" style={{ justifyContent: 'center', width: '100%', padding: '1rem' }}>
                        Login <ArrowRight size={18} />
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

export default Login;
