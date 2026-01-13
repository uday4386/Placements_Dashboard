
import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import StatCard from '../components/StatCard';
import BranchDetail from '../components/BranchDetail'; // New Component
import { Users, Briefcase, TrendingUp, Award, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { dashboardData, placementsData, headCountData, loading } = useData();
    const [selectedBranch, setSelectedBranch] = useState(null); // 'CSE', 'AIML', etc.

    if (loading) return <div style={{ color: 'white' }}>Loading Dashboard...</div>;

    if (selectedBranch) {
        return <BranchDetail branch={selectedBranch} onBack={() => setSelectedBranch(null)} />;
    }

    // Calculate Overall Stats
    const totalCompanies = dashboardData.length;
    // Get unique placements count (students with at least one offer)
    const uniquePlaced = new Set(placementsData.map(p => String(p['Roll Number']).trim().toLowerCase())).size;
    // Total Offers (rows in placement data)
    const totalOffers = placementsData.length;

    // Highest Package
    let maxPackage = 0;
    dashboardData.forEach(c => {
        const pkg = parseFloat(String(c['PACKAGE(LPA)']).replace(/[^0-9.]/g, ''));
        if (!isNaN(pkg) && pkg > maxPackage) maxPackage = pkg;
    });

    // Calculate Branch Wise Stats
    const branches = ['CSE', 'AIML', 'CSD', 'ECE', 'MCA']; // Defined branches
    const branchStats = branches.map(branch => {
        // 1. Total Head Count (from Head Count Sheet)
        const normalizedBranch = branch.trim().toUpperCase();
        const totalStudents = headCountData.filter(s =>
            s['Branch']?.trim().toUpperCase() === normalizedBranch ||
            s['Department']?.trim().toUpperCase() === normalizedBranch
        ).length;

        // 2. Total Placements (Sum of Selections from Dashboard Sheet for this branch column)
        // Wait, Dashboard sheet has columns 'CSE', 'AIML' etc. which are counts of selections per company.
        // Summing these gives Total Offers for that branch.
        const totalOffersForBranch = dashboardData.reduce((acc, company) => {
            const val = company[branch]; // Access by column name 'CSE', 'AIML'
            return acc + (parseInt(val) || 0);
        }, 0);

        // 3. Unique Placed (Count unique roll numbers in Placement Sheet for this branch)
        const uniquePlacedForBranch = new Set(
            placementsData
                .filter(p => p['Department']?.trim().toUpperCase() === normalizedBranch)
                .map(p => String(p['Roll Number']).trim().toLowerCase())
        ).size;

        return {
            name: branch,
            totalStudents,
            placedCount: uniquePlacedForBranch,
            offers: totalOffersForBranch
        };
    });

    return (
        <div className="animate-fade-in">
            <header style={{
                marginBottom: '2rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: 'rgba(255,255,255,0.03)',
                padding: '1.5rem',
                borderRadius: '16px',
                border: '1px solid rgba(255,255,255,0.05)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <img src="/logo.png" alt="College Logo" style={{ width: '80px', height: '80px', objectFit: 'contain' }} />
                    <div>
                        <h1 style={{ fontSize: '1.8rem', margin: 0, lineHeight: 1.2 }}>Placement Overview</h1>
                        <p style={{ color: 'var(--text-secondary)', margin: '0.25rem 0 0 0' }}>Academic Year 2025-2026</p>
                    </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                    <h2 style={{ fontSize: '1.5rem', color: 'var(--accent-primary)', margin: 0, textTransform: 'uppercase', letterSpacing: '1px' }}>
                        KITS AKSHAR INSTITUTE OF TECHNOLOGY
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', margin: '0.25rem 0 0 0', fontSize: '1rem' }}>
                        (KITS Guntur)
                    </p>
                </div>
            </header>

            {/* Stats Grid */}
            <div className="grid-cols-4" style={{ marginBottom: '2rem' }}>
                <StatCard
                    title="Total Offers"
                    value={totalOffers}
                    icon={<Users size={24} />}
                    trend={`${uniquePlaced} Students Placed`}
                />
                <StatCard
                    title="Companies Visited"
                    value={totalCompanies}
                    icon={<Briefcase size={24} />}
                />
                <StatCard
                    title="Highest Package"
                    value={`${maxPackage} LPA`}
                    icon={<Award size={24} />}
                />
                <StatCard
                    title="Average Package"
                    value="4.5 LPA"
                    icon={<TrendingUp size={24} />}
                />
            </div>

            {/* Branch Wise Stats */}
            <h3 style={{ marginBottom: '1rem' }}>Department Analytics</h3>
            <div className="grid-cols-2" style={{ marginBottom: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
                {branchStats.map(branch => (
                    <motion.div
                        key={branch.name}
                        className="glass-card"
                        whileHover={{ scale: 1.02 }}
                        onClick={() => setSelectedBranch(branch.name)}
                        style={{ cursor: 'pointer', position: 'relative', overflow: 'hidden' }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <div style={{
                                    width: '40px', height: '40px', borderRadius: '10px',
                                    background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontWeight: 'bold', color: 'var(--accent-primary)'
                                }}>
                                    {branch.name}
                                </div>
                                <div>
                                    <h4 style={{ margin: 0 }}>{branch.name} Engineering</h4>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{branch.totalStudents} Students</span>
                                </div>
                            </div>
                            <ChevronRight size={20} color="var(--text-secondary)" />
                        </div>

                        <div style={{ display: 'flex', gap: '2rem' }}>
                            <div>
                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{branch.offers}</div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Total Offers</div>
                            </div>
                            <div>
                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#4ade80' }}>
                                    {branch.totalStudents > 0 ? Math.round((branch.placedCount / branch.totalStudents) * 100) : 0}%
                                </div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Placement Rate</div>
                            </div>
                        </div>

                        {/* Progress Bar */}
                        <div style={{ marginTop: '1rem', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
                            <div style={{
                                height: '100%',
                                width: `${branch.totalStudents > 0 ? (branch.placedCount / branch.totalStudents) * 100 : 0}%`,
                                background: 'var(--accent-primary)'
                            }} />
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Recent Companies Section */}
            <div className="glass-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h3 style={{ margin: 0 }}>Recent Drives</h3>
                    <Link to="/companies" className="btn btn-secondary" style={{ fontSize: '0.9rem', textDecoration: 'none' }}>View All</Link>
                </div>

                <div className="company-list">
                    {dashboardData.slice(0, 5).map((company, index) => (
                        <Link
                            key={index}
                            to={`/company/${encodeURIComponent(company.Company)}`}
                            className="company-item"
                            style={{ textDecoration: 'none', color: 'inherit' }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{
                                    width: '40px', height: '40px',
                                    borderRadius: '50%',
                                    background: 'var(--accent-primary)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontWeight: 'bold', fontSize: '1.2rem'
                                }}>
                                    {company.Company?.charAt(0)}
                                </div>
                                <div>
                                    <div style={{ fontWeight: '600' }}>{company.Company}</div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                                <div>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Package</span>
                                    <div style={{ fontWeight: '600' }}>{company['PACKAGE(LPA)']} LPA</div>
                                </div>
                                <div>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Selections</span>
                                    <div style={{ fontWeight: '600', color: 'var(--accent-primary)' }}>
                                        {company['Selections '] || 0}
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
