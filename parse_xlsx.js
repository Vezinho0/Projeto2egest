const XLSX = require('xlsx');
const fs = require('fs');

const wb = XLSX.readFile('Contas de Consumo última atualização_2025.xlsx');

console.log('=== SHEET NAMES ===');
wb.SheetNames.forEach((name, i) => console.log(`  ${i}: ${name}`));
console.log();

const result = {};

wb.SheetNames.forEach(name => {
    const ws = wb.Sheets[name];
    const range = XLSX.utils.decode_range(ws['!ref'] || 'A1');
    console.log(`\n=== SHEET: "${name}" ===`);
    console.log(`  Range: ${ws['!ref']}`);
    console.log(`  Rows: ${range.e.r - range.s.r + 1}, Cols: ${range.e.c - range.s.c + 1}`);
    
    // Get all data as JSON
    const data = XLSX.utils.sheet_to_json(ws, { header: 1, defval: null });
    
    console.log(`  --- First 8 rows ---`);
    data.slice(0, 8).forEach((row, idx) => {
        const nonNull = row.filter(v => v !== null && v !== undefined && v !== '');
        if (nonNull.length > 0) {
            console.log(`  Row ${idx}: ${JSON.stringify(row.slice(0, 15))}`);
        }
    });
    
    // Try to find header row (first row with multiple non-empty cells)
    let headerRowIdx = -1;
    for (let i = 0; i < Math.min(10, data.length); i++) {
        const nonEmpty = (data[i] || []).filter(v => v !== null && v !== undefined && v !== '');
        if (nonEmpty.length >= 3) {
            headerRowIdx = i;
            break;
        }
    }
    
    if (headerRowIdx >= 0) {
        console.log(`  Likely header row: ${headerRowIdx}`);
        console.log(`  Headers: ${JSON.stringify(data[headerRowIdx])}`);
    }
    
    console.log(`  --- Last 3 rows ---`);
    data.slice(-3).forEach((row, idx) => {
        const nonNull = row.filter(v => v !== null && v !== undefined && v !== '');
        if (nonNull.length > 0) {
            console.log(`  Row ${data.length - 3 + idx}: ${JSON.stringify(row.slice(0, 15))}`);
        }
    });
    
    // Store summary
    result[name] = {
        rows: data.length,
        cols: range.e.c - range.s.c + 1,
        headerRowIdx,
        headers: headerRowIdx >= 0 ? data[headerRowIdx] : null,
        sampleData: data.slice(headerRowIdx + 1, headerRowIdx + 4)
    };
});

// Write full JSON for deeper analysis
fs.writeFileSync('spreadsheet_analysis.json', JSON.stringify(result, null, 2));
console.log('\n\nFull analysis saved to spreadsheet_analysis.json');
