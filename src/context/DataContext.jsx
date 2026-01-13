
import React, { createContext, useState, useEffect, useContext } from 'react';
import { loadExcelData } from '../utils/excelParser';
import * as XLSX from 'xlsx';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
    const [dashboardData, setDashboardData] = useState([]);
    const [placementsData, setPlacementsData] = useState([]);
    const [headCountData, setHeadCountData] = useState([]);
    const [plctData, setPlctData] = useState([]); // State for new PLCT data
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            const data = await loadExcelData();
            if (data) {
                setDashboardData(data.dashboard);
                setPlacementsData(data.placements);
                setHeadCountData(data.headCount);
                setPlctData(data.plct); // Set it
            }
            setLoading(false);
        };
        fetchData();
    }, []);

    const addCompany = (companyDetails) => {
        // companyDetails: { name, date, package, jdFile, selectedStudents, ... }

        // 1. Update Dashboard Data (Company List)
        setDashboardData(prev => [...prev, {
            'S.No': prev.length + 1,
            'Company': companyDetails.name,
            'DRIVE DATE': companyDetails.date,
            'PACKAGE(LPA)': companyDetails.package,
            'Drive Status': 'Completed', // Assumed completed if we are adding selections
            'Selections ': companyDetails.selectedStudents.length,
            'JD_FILE': companyDetails.jdFile, // Store file object or URL
            'JD': 'PDF Uploaded',
            ...companyDetails
        }]);

        // 2. Update Placements Data (Selections)
        // selectedStudents should be an array of student objects from our master list
        const newPlacements = companyDetails.selectedStudents.map((stud) => ({
            'S.No': placementsData.length + 1, // rough auto-increment
            'Roll Number': stud.roll,
            'Name': stud.name,
            'Department': stud.branch,
            'Gender': stud.gender,
            'Company ': companyDetails.name,
            'Package': companyDetails.package
        }));

        setPlacementsData(prev => [...prev, ...newPlacements]);

        // 3. Update PLCT Data (The master detailed sheet)
        // We need to add this new company to the specific students' 'Selections' array in plctData
        setPlctData(prev => prev.map(student => {
            const isSelected = companyDetails.selectedStudents.some(s => s.roll === student['Roll Number']);
            if (isSelected) {
                return {
                    ...student,
                    'Selections': [...student['Selections'], {
                        company: companyDetails.name,
                        role: 'Trainee', // Default
                        package: companyDetails.package
                    }]
                };
            }
            return student;
        }));
    };

    const deleteCompany = (companyName) => {
        // 1. Remove from Dashboard
        setDashboardData(prev => prev.filter(c => c.Company !== companyName));

        // 2. Remove from Placements Data
        setPlacementsData(prev => prev.filter(p => p['Company '] !== companyName));

        // 3. Remove from PLCT Data (Selections)
        setPlctData(prev => prev.map(student => {
            // Check if student has a selection with this company
            const hasSelection = student['Selections'].some(s => s.company === companyName);
            if (hasSelection) {
                return {
                    ...student,
                    'Selections': student['Selections'].filter(s => s.company !== companyName)
                };
            }
            return student;
        }));
    };

    const exportExcel = () => {
        const wb = XLSX.utils.book_new();

        // Dashboard Sheet
        // Filter out file objects before saving to avoid circular json error
        const cleanDashboard = dashboardData.map(d => {
            const { JD_FILE, ...rest } = d;
            return rest;
        });
        const wsDashboard = XLSX.utils.json_to_sheet(cleanDashboard);
        XLSX.utils.book_append_sheet(wb, wsDashboard, "DASHBOARD");

        // Placements Sheet
        const wsPlacements = XLSX.utils.json_to_sheet(placementsData);
        XLSX.utils.book_append_sheet(wb, wsPlacements, "PLACEMENT COUNT");

        XLSX.writeFile(wb, "UPDATED_BANNER_TPO_2026.xlsx");
    };

    return (
        <DataContext.Provider value={{ dashboardData, placementsData, headCountData, plctData, loading, addCompany, deleteCompany, exportExcel }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => useContext(DataContext);
