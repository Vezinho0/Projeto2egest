const XLSX = require('xlsx');
const wb = XLSX.readFile('Contas de Consumo última atualização_2025.xlsx');

// Full dump of Painel and Custo Energia
['Painel ', 'Custo Energia e Kwh', 'Grafico - Light '].forEach(name => {
    const ws = wb.Sheets[name];
    if (!ws) { console.log(`Sheet "${name}" NOT FOUND`); return; }
    const data = XLSX.utils.sheet_to_json(ws, { header: 1, defval: null });
    console.log(`\n========== SHEET: "${name}" ==========`);
    for (let i = 0; i < data.length; i++) {
        const row = data[i] || [];
        const nonNull = row.filter(v => v !== null && v !== undefined && v !== '');
        if (nonNull.length > 0) {
            const mapped = {};
            row.forEach((v, j) => { if (v !== null && v !== undefined && v !== '') mapped[j] = v; });
            console.log(`  R${i}: ${JSON.stringify(mapped)}`);
        }
    }
});
