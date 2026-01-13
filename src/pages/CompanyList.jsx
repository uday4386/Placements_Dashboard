
import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Search, Plus, X, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import StudentSelector from '../components/StudentSelector';

const CompanyList = () => {
    const { dashboardData, addCompany, exportExcel } = useData();
    const { user } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [newCompany, setNewCompany] = useState({
        name: '',
        date: '',
        package: '',
        jd: '',
        jdFile: null,
        selectedStudents: [],
        status: 'Scheduled'
    });

    const filteredCompanies = dashboardData.filter(c =>
        c.Company?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSubmit = (e) => {
        e.preventDefault();
        addCompany(newCompany);
        setShowModal(false);
        setNewCompany({ name: '', date: '', package: '', jd: '', jdFile: null, selectedStudents: [], status: 'Scheduled' });
    };

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setNewCompany({ ...newCompany, jdFile: e.target.files[0] });
        }
    };

    return (
        <div className="animate-fade-in">
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Companies</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Manage recruitment drives</p>
                </div>
                {user?.role === 'admin' && (
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button onClick={exportExcel} className="btn btn-secondary">
                            <Download size={18} /> Export Excel
                        </button>
                        <button onClick={() => setShowModal(true)} className="btn btn-primary">
                            <Plus size={18} /> Add Drive
                        </button>
                    </div>
                )}
            </header>

            {/* Search Bar */}
            <div className="glass-card" style={{ padding: '1rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Search color="var(--text-secondary)" />
                <input
                    type="text"
                    placeholder="Search companies..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'white',
                        fontSize: '1rem',
                        width: '100%',
                        outline: 'none'
                    }}
                />
            </div>

            {/* List */}
            <div className="company-list">
                {filteredCompanies.map((company, index) => (
                    <Link
                        key={index}
                        to={`/company/${encodeURIComponent(company.Company)}`}
                        className="company-item glass-card"
                        style={{ textDecoration: 'none', color: 'inherit', border: '1px solid rgba(255,255,255,0.05)' }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', width: '30%' }}>
                            <div style={{
                                width: '48px', height: '48px',
                                borderRadius: '12px',
                                background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontWeight: 'bold', fontSize: '1.5rem', color: 'white'
                            }}>
                                {company.Company?.charAt(0)}
                            </div>
                            <div style={{ fontWeight: '600', fontSize: '1.1rem' }}>{company.Company}</div>
                        </div>

                        <div style={{ width: '20%' }}>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Date</div>
                            <div>{typeof company['DRIVE DATE'] === 'number'
                                ? new Date((company['DRIVE DATE'] - 25569) * 86400 * 1000).toLocaleDateString()
                                : company['DRIVE DATE']}</div>
                        </div>

                        <div style={{ width: '20%' }}>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>CTC</div>
                            <div>{company['PACKAGE(LPA)']} LPA</div>
                        </div>

                        <div style={{ width: '15%' }}>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Selected</div>
                            <div style={{ fontWeight: 'bold' }}>{company['Selections '] || 0}</div>
                        </div>

                        <div style={{ width: '15%', textAlign: 'right' }}>
                            <span className={`tag ${String(company['Drive Status']).toLowerCase().includes('completed') ? 'tag-success' : 'tag-warning'
                                }`}>
                                {company['Drive Status'] || 'Upcoming'}
                            </span>
                        </div>
                    </Link>
                ))}
            </div>

            {/* Add Company Modal */}
            <AnimatePresence>
                {showModal && (
                    <div style={{
                        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                        background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(5px)',
                        display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
                    }}>
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="glass-card"
                            style={{ width: '600px', maxWidth: '90%', maxHeight: '90vh', overflowY: 'auto', background: '#1e293b' }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                                <h2>Add Recruitment Drive</h2>
                                <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}><X /></button>
                            </div>

                            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Company Name</label>
                                    <input required type="text" value={newCompany.name} onChange={e => setNewCompany({ ...newCompany, name: e.target.value })}
                                        style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #334155', background: '#0f172a', color: 'white' }} />
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Date</label>
                                        <input type="date" value={newCompany.date} onChange={e => setNewCompany({ ...newCompany, date: e.target.value })}
                                            style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #334155', background: '#0f172a', color: 'white' }} />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Package (LPA)</label>
                                        <input type="text" value={newCompany.package} onChange={e => setNewCompany({ ...newCompany, package: e.target.value })}
                                            style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #334155', background: '#0f172a', color: 'white' }} />
                                    </div>
                                </div>

                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Upload JD (PDF)</label>
                                    <input
                                        type="file"
                                        accept=".pdf"
                                        onChange={handleFileChange}
                                        style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #334155', background: '#0f172a', color: 'white' }}
                                    />
                                    {newCompany.jdFile && <div style={{ fontSize: '0.8rem', marginTop: '4px', color: '#4ade80' }}>Selected: {newCompany.jdFile.name}</div>}
                                </div>

                                {/* Student Selection Component */}
                                <StudentSelector
                                    onSelectionChange={(students) => setNewCompany({ ...newCompany, selectedStudents: students })}
                                />

                                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                                    Selections: {newCompany.selectedStudents.length} Students
                                </div>

                                <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center', marginTop: '1rem' }}>
                                    Add Drive
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CompanyList;
