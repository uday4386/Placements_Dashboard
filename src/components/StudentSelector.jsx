
import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Search, Check } from 'lucide-react';

const StudentSelector = ({ onSelectionChange }) => {
    const { headCountData } = useData(); // Use headcount for master list of students
    const [query, setQuery] = useState('');
    const [selectedDocs, setSelectedDocs] = useState([]);

    // Search Logic
    const results = headCountData.filter(student => {
        if (!query) return false;
        const str = `${student['Roll Number']} ${student['Full Name']} ${student['Name']}`.toLowerCase();
        return str.includes(query.toLowerCase());
    }).slice(0, 10); // Limit results

    const toggleSelect = (student) => {
        const roll = student['Roll Number'];
        const exists = selectedDocs.find(s => s.roll === roll);

        let newSelection;
        if (exists) {
            newSelection = selectedDocs.filter(s => s.roll !== roll);
        } else {
            newSelection = [...selectedDocs, {
                roll: student['Roll Number'],
                name: student['Full Name'] || student['Name'],
                branch: student['Branch'] || student['Department'],
                gender: student['GENDER'] || student['Gender']
            }];
        }

        setSelectedDocs(newSelection);
        onSelectionChange(newSelection);
    };

    return (
        <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px' }}>
            <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Select Placed Students</h4>

            {/* Search Input */}
            <div style={{ position: 'relative', marginBottom: '0.5rem' }}>
                <input
                    type="text"
                    placeholder="Search by Roll No or Name..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    style={{
                        width: '100%', padding: '0.5rem', borderRadius: '6px',
                        border: '1px solid #334155', background: '#0f172a', color: 'white'
                    }}
                />
                <Search size={14} style={{ position: 'absolute', right: '10px', top: '10px', color: '#64748b' }} />
            </div>

            {/* Results Dropdown */}
            {query && (
                <div style={{ maxHeight: '150px', overflowY: 'auto', marginBottom: '1rem', background: '#1e293b', borderRadius: '6px' }}>
                    {results.map((s, i) => (
                        <div
                            key={i}
                            onClick={() => toggleSelect(s)}
                            style={{
                                padding: '0.5rem', cursor: 'pointer', borderBottom: '1px solid #334155',
                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                background: selectedDocs.find(x => x.roll === s['Roll Number']) ? 'rgba(59, 130, 246, 0.2)' : 'transparent'
                            }}
                        >
                            <span style={{ fontSize: '0.85rem' }}>{s['Roll Number']} - {s['Full Name'] || s['Name']}</span>
                            {selectedDocs.find(x => x.roll === s['Roll Number']) && <Check size={14} color="#60a5fa" />}
                        </div>
                    ))}
                    {results.length === 0 && <div style={{ padding: '0.5rem', color: '#64748b', fontSize: '0.8rem' }}>No matches found</div>}
                </div>
            )}

            {/* Selected Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {selectedDocs.map(s => (
                    <span key={s.roll} style={{
                        background: 'rgba(59, 130, 246, 0.2)', color: '#60a5fa',
                        padding: '2px 8px', borderRadius: '4px', fontSize: '0.8rem',
                        display: 'flex', alignItems: 'center', gap: '4px'
                    }}>
                        {s.roll}
                        <button onClick={() => toggleSelect({ 'Roll Number': s.roll })} style={{ border: 'none', background: 'none', color: 'inherit', cursor: 'pointer' }}>×</button>
                    </span>
                ))}
            </div>
        </div>
    );
};

export default StudentSelector;
