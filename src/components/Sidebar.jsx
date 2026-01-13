
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Briefcase, PlusCircle, Settings, GraduationCap } from 'lucide-react';

const Sidebar = () => {
    const { user, logout } = useAuth(); // Auth Hook

    const navItems = [
        { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/' },
        { icon: <Briefcase size={20} />, label: 'Companies', path: '/companies' },
    ];

    if (!user) return null; // Or show specific limited view

    return (
        <aside style={{
            width: '260px',
            background: 'rgba(15, 23, 42, 0.95)',
            borderRight: '1px solid var(--glass-border)',
            padding: '2rem 1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '2rem'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingLeft: '0.5rem' }}>
                <img src="/logo.png" alt="Logo" style={{ width: '40px', height: '40px', objectFit: 'contain' }} />
                <h1 style={{ fontSize: '1.25rem', fontWeight: 'bold', letterSpacing: '1px', lineHeight: '1.2' }}>
                    TPO<span style={{ color: 'var(--accent-primary)' }}>.PORTAL</span>
                </h1>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `
              nav-item ${isActive ? 'active' : ''}
            `}
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            padding: '1rem',
                            borderRadius: '12px',
                            color: isActive ? 'white' : 'var(--text-secondary)',
                            background: isActive ? 'linear-gradient(90deg, var(--accent-primary), transparent)' : 'transparent',
                            textDecoration: 'none',
                            fontWeight: 500,
                            transition: 'all 0.3s'
                        })}
                    >
                        {item.icon}
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            <div style={{ marginTop: 'auto', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                <div style={{ marginBottom: '1rem' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{user.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>{user.role}</div>
                </div>

                <button
                    onClick={logout}
                    style={{
                        width: '100%',
                        padding: '0.5rem',
                        borderRadius: '6px',
                        border: '1px solid var(--glass-border)',
                        background: 'rgba(0,0,0,0.2)',
                        color: '#ef4444',
                        cursor: 'pointer'
                    }}
                >
                    Logout
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
