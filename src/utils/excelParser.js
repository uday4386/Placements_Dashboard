
import * as XLSX from 'xlsx';

export const loadPLCTData = async () => {
    try {
        const response = await fetch('/plct.xlsx');
        const arrayBuffer = await response.arrayBuffer();
        const workbook = XLSX.read(arrayBuffer, { type: 'array' });
        const sheet = workbook.Sheets['Sheet1']; // Assuming Sheet1

        // Read raw data to handle merged headers manually
        const rawData = XLSX.utils.sheet_to_json(sheet, { header: 1 });

        // Row 0: Headers (Company Names) - e.g., ["...", "SAVANTIS", "Unnamed", "Unnamed", "SNOVASYS", ...]
        // Row 1: Sub-headers - ["...", "STATUS", "ROLE", "PACKAGE", ...]
        const headers = rawData[0];
        const subHeaders = rawData[1];

        const students = [];

        // Identify Company Blocks
        // Start from index 5 (after Branch)
        const companies = [];
        for (let i = 5; i < headers.length; i++) {
            if (headers[i] && !headers[i].toString().startsWith('Unnamed')) {
                companies.push({
                    name: headers[i],
                    startIndex: i
                });
            }
        }

        // Process Rows (starting from index 2)
        for (let i = 2; i < rawData.length; i++) {
            const row = rawData[i];
            if (!row || !row[1]) continue; // Skip empty rows or missing Roll No

            const student = {
                'S.NO': row[0],
                'Roll Number': row[1],
                'Full Name': row[2],
                'GENDER': row[3],
                'Branch': row[4],
                'Selections': []
            };

            // Check each company for this student
            companies.forEach(company => {
                const statusIdx = company.startIndex;
                const roleIdx = statusIdx + 1;
                const packageIdx = statusIdx + 2;

                const status = row[statusIdx];

                if (status && String(status).trim().toUpperCase() === 'SELECTED') {
                    student['Selections'].push({
                        company: company.name,
                        role: row[roleIdx] || '-',
                        package: row[packageIdx] || '-'
                    });
                }
            });

            students.push(student);
        }

        return students;

    } catch (error) {
        console.error("Error loading PLCT data:", error);
        return [];
    }
};

export const loadExcelData = async () => {
    try {
        // Keep existing logic for Dashboard stats if needed, 
        // OR we might replace parts of it. For now, let's keep both 
        // but we will primarily use PLCT for student lists.
        const response = await fetch('/data.xlsx');
        const arrayBuffer = await response.arrayBuffer();
        const workbook = XLSX.read(arrayBuffer, { type: 'array' });

        // Parse DASHBOARD sheet
        const dashboardSheet = workbook.Sheets['DASHBOARD'];
        const dashboardData = XLSX.utils.sheet_to_json(dashboardSheet);

        // Parse PLACEMENT COUNT sheet
        const placementSheet = workbook.Sheets['PLACEMENT COUNT'];
        const placementData = XLSX.utils.sheet_to_json(placementSheet);

        // Parse HEAD COUNT sheet (if needed)
        const headCountSheet = workbook.Sheets['HEAD COUNT'];
        const headCountData = XLSX.utils.sheet_to_json(headCountSheet);

        // Load new PLCT Data
        const plctData = await loadPLCTData();

        return {
            dashboard: dashboardData,
            placements: placementData,
            headCount: headCountData,
            plct: plctData
        };
    } catch (error) {
        console.error("Error loading Excel data:", error);
        return null;
    }
};

export const formatExcelDate = (serial) => {
    if (!serial) return "";
    if (typeof serial === 'string') return serial; // Already a string
    const utc_days = Math.floor(serial - 25569);
    const utc_value = utc_days * 86400;
    const date_info = new Date(utc_value * 1000);
    return date_info.toLocaleDateString('en-GB'); // DD/MM/YYYY
};
