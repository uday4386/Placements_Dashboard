
import React, { useState, useMemo } from 'react';
import { useData } from '../context/DataContext';
import { ArrowLeft, Search, Filter } from 'lucide-react';

const BranchDetail = ({ branch, onBack }) => {
    const { plctData } = useData();
    const [filter, setFilter] = useState('all'); // 'all', 'placed', 'unplaced'
    const [searchTerm, setSearchTerm] = useState('');

    // Normalize branch names
    const normalizedBranch = branch.trim().toUpperCase();

    // Process Data from PLCT (this sheet has all students + selections)
    const processedData = useMemo(() => {
        // Exact mapping based on Excel values
        const branchMap = {
            'CSE': ['Computer Science Engineering'],
            'AIML': ['Computer Science Engineering - Machine learning'],
            'CSD': ['Computer Science Engineering - Data Science'],
            'ECE': ['Electronics and Communication Engineering'],
            'MCA': ['MCA']
        };

        // Fallback or exact match
        const targetBranches = branchMap[normalizedBranch] || [normalizedBranch];

        return plctData.filter(student => {
            if (!student['Roll Number']) return false;

            const studentBranch = String(student['Branch'] || '').trim();

            // precise checking
            return targetBranches.some(target =>
                studentBranch.toLowerCase() === target.toLowerCase()
            );
        }).map(student => {
            // ... (rest of the mapping logic remains same)
            const companies = student['Selections'].map(s => s.company);
            const packages = student['Selections'].map(s => s.package);
            const numericPackages = packages.map(p => {
                const val = parseFloat(String(p).replace(/[^0-9.]/g, ''));
                return isNaN(val) ? 0 : val;
            });

            return {
                roll: student['Roll Number'],
                name: student['Full Name'],
                gender: student['GENDER'],
                isPlaced: student['Selections'].length > 0,
                companies: companies,
                detailedSelections: student['Selections'],
                maxPackage: numericPackages.length > 0 ? Math.max(...numericPackages) : 0
            };
        });
    }, [plctData, normalizedBranch]);

    // Filter & Search
    const filteredList = processedData.filter(student => {
        const matchesFilter =
            filter === 'all' ? true :
                filter === 'placed' ? student.isPlaced :
                    !student.isPlaced; // unplaced

        const matchesSearch =
            student.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            String(student.roll).toLowerCase().includes(searchTerm.toLowerCase()) ||
            student.companies.some(c => c.toLowerCase().includes(searchTerm.toLowerCase()));

        return matchesFilter && matchesSearch;
    });

    return (
        <div className="animate-fade-in">
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <button onClick={onBack} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '1rem' }}>
                    <ArrowLeft size={18} /> Back
                </button>
                <div style={{ textAlign: 'right' }}>
                    <h1 style={{ margin: 0, textTransform: 'uppercase', letterSpacing: '1px' }}>{branch} <span style={{ color: 'var(--accent-primary)' }}>DEPARTMENT</span></h1>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Student Placement Records (from PLCT)</p>
                </div>
            </div>

            {/* Controls */}
            <div className="glass-card" style={{ padding: '1rem', marginBottom: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                        className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setFilter('all')}
                    >
                        All Students ({processedData.length})
                    </button>
                    <button
                        className={`btn ${filter === 'placed' ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setFilter('placed')}
                    >
                        Placed ({processedData.filter(s => s.isPlaced).length})
                    </button>
                    <button
                        className={`btn ${filter === 'unplaced' ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setFilter('unplaced')}
                    >
                        Unplaced ({processedData.filter(s => !s.isPlaced).length})
                    </button>
                </div>

                <div style={{ position: 'relative', width: '300px' }}>
                    <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                    <input
                        type="text"
                        placeholder="Search by name, roll no, or company..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{
                            width: '100%', padding: '0.75rem 1rem 0.75rem 3rem', borderRadius: '12px', boxSizing: 'border-box',
                            border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none'
                        }}
                    />
                </div>
            </div>

            {/* Table */}
            <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead style={{ background: 'rgba(0,0,0,0.2)' }}>
                            <tr>
                                <th style={{ padding: '1.2rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Roll Number</th>
                                <th style={{ padding: '1.2rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Student Name</th>
                                <th style={{ padding: '1.2rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Status</th>
                                <th style={{ padding: '1.2rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Selected In (Pkg)</th>
                                <th style={{ padding: '1.2rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Highest Pkg</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredList.length > 0 ? filteredList.map((student, i) => (
                                <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', transition: 'background 0.2s' }} className="hover-row">
                                    <td style={{ padding: '1.2rem', fontFamily: 'monospace', color: 'var(--text-secondary)' }}>
                                        {student.roll}
                                    </td>
                                    <td style={{ padding: '1.2rem', fontWeight: 500 }}>
                                        {student.name}
                                    </td>
                                    <td style={{ padding: '1.2rem' }}>
                                        <span className={`tag ${student.isPlaced ? 'tag-success' : 'tag-warning'}`} style={{ fontSize: '0.85rem' }}>
                                            {student.isPlaced ? 'PLACED' : 'PENDING'}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1.2rem' }}>
                                        {student.detailedSelections.length > 0 ? (
                                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                                {student.detailedSelections.map((sel, idx) => (
                                                    <div key={idx} style={{
                                                        background: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa',
                                                        padding: '4px 10px', borderRadius: '6px', fontSize: '0.8rem', border: '1px solid rgba(59, 130, 246, 0.2)',
                                                        display: 'flex', alignItems: 'center', gap: '0.5rem'
                                                    }}>
                                                        <span>{sel.company}</span>
                                                        {sel.package && sel.package !== '-' && (
                                                            <span style={{ fontSize: '0.75rem', color: '#4ade80', background: 'rgba(0,0,0,0.3)', padding: '0 4px', borderRadius: '4px' }}>
                                                                {sel.package}
                                                            </span>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>-</span>
                                        )}
                                    </td>
                                    <td style={{ padding: '1.2rem', color: student.maxPackage ? '#4ade80' : 'var(--text-secondary)', fontWeight: 600 }}>
                                        {student.maxPackage ? `${student.maxPackage} LPA` : '-'}
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="5" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                        No records found matching your criteria.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default BranchDetail;
