const XLSX = require('xlsx');
const fs = require('fs');

const wb = XLSX.readFile('Contas de Consumo última atualização_2025.xlsx');

// Get detailed look at each sheet
wb.SheetNames.forEach(name => {
    const ws = wb.Sheets[name];
    const data = XLSX.utils.sheet_to_json(ws, { header: 1, defval: null });
    console.log(`\n\n========== SHEET: "${name}" ==========`);
    console.log(`Total rows: ${data.length}`);

    // Print ALL rows (limit to 50 per sheet)
    const limit = Math.min(data.length, 50);
    for (let i = 0; i < limit; i++) {
        const row = data[i] || [];
        const nonNull = row.filter(v => v !== null && v !== undefined && v !== '');
        if (nonNull.length > 0) {
            // Only show non-null values to be concise
            const mapped = {};
            row.forEach((v, j) => {
                if (v !== null && v !== undefined && v !== '') mapped[j] = v;
            });
            console.log(`  R${i}: ${JSON.stringify(mapped)}`);
        }
    }
    if (data.length > limit) console.log(`  ... ${data.length - limit} more rows`);

    // Also print merges if any
    if (ws['!merges']) {
        console.log(`  Merges: ${ws['!merges'].length} merged regions`);
    }
});
