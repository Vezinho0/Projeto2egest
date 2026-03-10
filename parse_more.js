const XLSX = require('xlsx');
const wb = XLSX.readFile('Contas de Consumo última atualização_2025.xlsx');
const sheetsToExamine = ['Painel ', 'Custo Energia e Kwh', 'Light', 'Light-comparativo', 'Óleo Gerador-Miriam', 'Óleo Gerador-Caxias ', 'Resumo-Óleo'];

sheetsToExamine.forEach(name => {
    const ws = wb.Sheets[name];
    if (!ws) { console.log(`Sheet "${name}" not found`); return; }
    const data = XLSX.utils.sheet_to_json(ws, { header: 1, defval: null });
    console.log(`\n========== SHEET: "${name}" ==========`);
    console.log(`Total rows: ${data.length}`);
    const limit = Math.min(data.length, 30);
    for (let i = 0; i < limit; i++) {
        const row = data[i] || [];
        const nonNull = row.filter(v => v !== null && v !== undefined && v !== '');
        if (nonNull.length > 0) {
            const mapped = {};
            row.forEach((v, j) => { if (v !== null && v !== undefined && v !== '') mapped[j] = v; });
            console.log(`  R${i}: ${JSON.stringify(mapped)}`);
        }
    }
    if (data.length > limit) console.log(`  ... ${data.length - limit} more rows`);
});
