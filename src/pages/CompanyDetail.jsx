
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, Calendar, DollarSign, FileText, CheckCircle, Trash2 } from 'lucide-react';

const CompanyDetail = () => {
    const { name } = useParams();
    const navigate = useNavigate();
    const { dashboardData, placementsData, deleteCompany } = useData();
    const { user } = useAuth();

    // Find company details
    const company = dashboardData.find(c =>
        c.Company?.trim().toLowerCase() === decodeURIComponent(name).trim().toLowerCase()
    );

    if (!company) return <div style={{ padding: '2rem' }}>Company not found.</div>;

    const handleDelete = () => {
        if (window.confirm(`Are you sure you want to delete ${company.Company}? This action cannot be undone.`)) {
            deleteCompany(company.Company);
            navigate('/companies');
        }
    };

    // Filter Placements
    const selections = placementsData.filter(s =>
        s['Company ']?.trim().toLowerCase() === company.Company?.trim().toLowerCase()
    );

    return (
        <div className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <Link to="/companies" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', textDecoration: 'none' }}>
                    <ArrowLeft size={18} /> Back to Companies
                </Link>

                {user?.role === 'admin' && (
                    <button
                        onClick={handleDelete}
                        style={{
                            background: 'rgba(239, 68, 68, 0.1)',
                            color: '#ef4444',
                            border: '1px solid rgba(239, 68, 68, 0.2)',
                            padding: '0.5rem 1rem',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            fontSize: '0.9rem',
                            fontWeight: 500
                        }}
                    >
                        <Trash2 size={16} /> Delete Drive
                    </button>
                )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '2rem', marginBottom: '2rem' }}>
                {/* Left: Details Card */}
                <div className="glass-card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                        <div style={{
                            width: '64px', height: '64px',
                            borderRadius: '16px',
                            background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontWeight: 'bold', fontSize: '2rem', color: 'white'
                        }}>
                            {company.Company?.charAt(0)}
                        </div>
                        <div>
                            <h1 style={{ margin: 0, fontSize: '1.8rem' }}>{company.Company}</h1>
                            <span className="tag tag-info" style={{ marginTop: '0.5rem', display: 'inline-block' }}>{company['Drive Status'] || 'Ongoing'}</span>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <Calendar color="var(--text-secondary)" />
                            <div>
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Drive Date</div>
                                <div style={{ fontWeight: 500 }}>
                                    {typeof company['DRIVE DATE'] === 'number'
                                        ? new Date((company['DRIVE DATE'] - 25569) * 86400 * 1000).toLocaleDateString()
                                        : company['DRIVE DATE']}
                                </div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <DollarSign color="var(--text-secondary)" />
                            <div>
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Package (CTC)</div>
                                <div style={{ fontWeight: 500 }}>{company['PACKAGE(LPA)']} LPA</div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'start', gap: '1rem' }}>
                            <FileText color="var(--text-secondary)" />
                            <div>
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Job Description</div>
                                <div style={{ fontSize: '0.9rem', lineHeight: '1.6', color: 'var(--text-secondary)' }}>
                                    {company.JD_FILE ? (
                                        <div style={{ marginTop: '0.5rem' }}>
                                            <span style={{ display: 'block', marginBottom: '0.5rem', color: '#4ade80' }}>PDF Document Available</span>
                                            <a
                                                href={URL.createObjectURL(company.JD_FILE)}
                                                download={`JD_${company.Company}.pdf`}
                                                className="btn btn-primary"
                                                style={{ textDecoration: 'none', fontSize: '0.8rem', padding: '0.5rem 1rem', display: 'inline-block' }}
                                            >
                                                Download JD PDF
                                            </a>
                                        </div>
                                    ) : (
                                        company.JD || "No JD provided for this drive."
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Selections Stats/List */}
                <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>
                        <h3 style={{ margin: 0 }}>Selected Candidates</h3>
                        <span className="tag tag-success" style={{ fontSize: '1rem', padding: '0.25rem 0.75rem' }}>
                            Total: {selections.length}
                        </span>
                    </div>

                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                                    <th style={{ padding: '1rem' }}>Roll Number</th>
                                    <th style={{ padding: '1rem' }}>Name</th>
                                    <th style={{ padding: '1rem' }}>Department</th>
                                    <th style={{ padding: '1rem' }}>Gender</th>
                                    <th style={{ padding: '1rem' }}>Package</th>
                                </tr>
                            </thead>
                            <tbody>
                                {selections.length > 0 ? selections.map((student, i) => (
                                    <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                        <td style={{ padding: '1rem', fontFamily: 'monospace' }}>{student['Roll Number']}</td>
                                        <td style={{ padding: '1rem', fontWeight: 500 }}>{student.Name}</td>
                                        <td style={{ padding: '1rem' }}>{student.Department}</td>
                                        <td style={{ padding: '1rem' }}>{student.Gender}</td>
                                        <td style={{ padding: '1rem', color: '#4ade80' }}>
                                            {student.Package ? `${student.Package} LPA` : '-'}
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                            No selections recorded yet via Excel.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CompanyDetail;
