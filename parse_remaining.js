const XLSX = require('xlsx');
const fs = require('fs');

const wb = XLSX.readFile('Contas de Consumo última atualização_2025.xlsx');

// Focus on first sheet (links/menu) and remaining unreviewed sheets
const sheetsToExamine = ['CONTAS DE CONSUMO', 'Energia-Sede', 'Energia-Filial', 'Energia-comparativo', 'DIESEL-Gerador'];

sheetsToExamine.forEach(name => {
    const ws = wb.Sheets[name];
    if (!ws) { console.log(`Sheet "${name}" not found`); return; }
    const data = XLSX.utils.sheet_to_json(ws, { header: 1, defval: null });
    console.log(`\n========== SHEET: "${name}" ==========`);
    console.log(`Total rows: ${data.length}`);

    const limit = Math.min(data.length, 40);
    for (let i = 0; i < limit; i++) {
        const row = data[i] || [];
        const nonNull = row.filter(v => v !== null && v !== undefined && v !== '');
        if (nonNull.length > 0) {
            const mapped = {};
            row.forEach((v, j) => {
                if (v !== null && v !== undefined && v !== '') mapped[j] = v;
            });
            console.log(`  R${i}: ${JSON.stringify(mapped)}`);
        }
    }
    if (data.length > limit) console.log(`  ... ${data.length - limit} more rows`);

    // Merges
    if (ws['!merges']) {
        console.log(`  Merges: ${ws['!merges'].length} merged regions`);
        ws['!merges'].slice(0, 5).forEach(m => {
            console.log(`    ${XLSX.utils.encode_range(m)}`);
        });
    }
});

// Export all data as JSON for the dashboard
const allData = {};
wb.SheetNames.forEach(name => {
    const ws = wb.Sheets[name];
    allData[name] = XLSX.utils.sheet_to_json(ws, { header: 1, defval: null });
});
fs.writeFileSync('all_data.json', JSON.stringify(allData, null, 2));
console.log('\n\nAll data exported to all_data.json');
