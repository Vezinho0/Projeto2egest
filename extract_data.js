const XLSX = require('xlsx');
const fs = require('fs');

const wb = XLSX.readFile('Contas de Consumo última atualização_2025.xlsx');

// Helper: convert Excel serial date to ISO string
function excelDate(serial) {
    if (!serial || typeof serial !== 'number') return null;
    const d = new Date((serial - 25569) * 86400 * 1000);
    return d.toISOString().split('T')[0];
}

// ============ LIGHT (Energia) ============
function extractLight() {
    const ws = wb.Sheets['Light'];
    const data = XLSX.utils.sheet_to_json(ws, { header: 1, defval: null });
    const months = ['Janeiro', 'Feveireiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
    // Structure: rows 3-14 are months, headers at row 2-3 area
    // Years: 2021(cols 5-8), 2022(cols 9-12), 2023(cols 13-16), 2024(cols 17-20), 2025(cols 21-24)
    const years = [2021, 2022, 2023, 2024, 2025];
    const yearCols = [
        { r: 5, kwh: 6, dias: 7, rk: 8 },
        { r: 9, kwh: 10, dias: 11, rk: 12 },
        { r: 13, kwh: 14, dias: 15, rk: 16 },
        { r: 17, kwh: 18, dias: 19, rk: 20 },
        { r: 21, kwh: 22, dias: 23, rk: 24 }
    ];

    const result = [];
    for (let m = 0; m < 12; m++) {
        const rowIdx = 3 + m;
        const row = data[rowIdx] || [];
        for (let y = 0; y < years.length; y++) {
            const cols = yearCols[y];
            const valor = row[cols.r];
            const kwh = row[cols.kwh];
            if (valor || kwh) {
                result.push({
                    mes: months[m],
                    mesIdx: m,
                    ano: years[y],
                    valorRS: typeof valor === 'number' ? Math.round(valor * 100) / 100 : null,
                    kwh: typeof kwh === 'number' ? kwh : null,
                    dias: typeof row[cols.dias] === 'number' ? row[cols.dias] : null,
                    rsKwh: typeof row[cols.rk] === 'number' ? Math.round(row[cols.rk] * 10000) / 10000 : null
                });
            }
        }
    }

    // Totals row 15
    const totalsRow = data[15] || [];
    const totals = {};
    years.forEach((yr, y) => {
        const cols = yearCols[y];
        totals[yr] = {
            valorRS: typeof totalsRow[cols.r] === 'number' ? Math.round(totalsRow[cols.r] * 100) / 100 : null,
            kwh: typeof totalsRow[cols.kwh] === 'number' ? totalsRow[cols.kwh] : null
        };
    });

    return { records: result, totals };
}

// ============ ÁGUA ============
function extractAgua() {
    const ws = wb.Sheets['Água'];
    const data = XLSX.utils.sheet_to_json(ws, { header: 1, defval: null });
    const months = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
    // Years: 2022(cols 1-5), 2023(cols 6-10), 2024(cols 11-15), 2025(cols 16-20)
    const years = [2022, 2023, 2024, 2025];
    const yearCols = [
        { m3: 1, r: 2, dias: 3, m3dia: 4, rm3: 5 },
        { m3: 6, r: 7, dias: 8, m3dia: 9, rm3: 10 },
        { m3: 11, r: 12, dias: 13, m3dia: 14, rm3: 15 },
        { m3: 16, r: 17, dias: 18, m3dia: 19, rm3: 20 }
    ];

    const result = [];
    for (let m = 0; m < 12; m++) {
        const rowIdx = 5 + m;
        const row = data[rowIdx] || [];
        for (let y = 0; y < years.length; y++) {
            const cols = yearCols[y];
            const consumo = row[cols.m3];
            const valor = row[cols.r];
            if (consumo || valor) {
                result.push({
                    mes: months[m],
                    mesIdx: m,
                    ano: years[y],
                    consumoM3: typeof consumo === 'number' ? consumo : null,
                    valorRS: typeof valor === 'number' ? Math.round(valor * 100) / 100 : null,
                    dias: typeof row[cols.dias] === 'number' ? row[cols.dias] : null,
                    m3Dia: typeof row[cols.m3dia] === 'number' ? Math.round(row[cols.m3dia] * 100) / 100 : null,
                    rsPorM3: typeof row[cols.rm3] === 'number' ? Math.round(row[cols.rm3] * 100) / 100 : null
                });
            }
        }
    }

    return { records: result };
}

// ============ GLP COZINHA ============
function extractGLPCozinha() {
    const ws = wb.Sheets['GLP-cozinha'];
    const data = XLSX.utils.sheet_to_json(ws, { header: 1, defval: null });
    // Header row 4: Data, _, Empresa, _, _, NF, _, Qtd-KG, _, Espécie, R$, Dias, R$/Kg
    const result = [];
    for (let i = 5; i < data.length; i++) {
        const row = data[i] || [];
        const dt = row[0];
        if (!dt) continue;
        result.push({
            data: excelDate(dt),
            dataSerial: dt,
            empresa: row[2] ? String(row[2]).trim() : null,
            nf: row[5] ? String(row[5]) : null,
            qtdKg: typeof row[7] === 'number' ? row[7] : null,
            especie: row[9] ? String(row[9]).trim() : null,
            valorRS: typeof row[10] === 'number' ? Math.round(row[10] * 100) / 100 : null,
            dias: typeof row[11] === 'number' ? row[11] : null,
            rsPorKg: typeof row[12] === 'number' ? Math.round(row[12] * 1000) / 1000 : null
        });
    }
    return { records: result };
}

// ============ GLP EMPILHADEIRA ============
function extractGLPEmpilhadeira() {
    const ws = wb.Sheets['GLP-empilhadeira'];
    const data = XLSX.utils.sheet_to_json(ws, { header: 1, defval: null });
    // Header row 4: Data, _, Empresa, _, _, NF, _, Espécie, Qtd-KG, _, R$, Dias, Qtd, R$/Kg
    const result = [];
    for (let i = 5; i < data.length; i++) {
        const row = data[i] || [];
        const dt = row[0];
        if (!dt) continue;
        result.push({
            data: excelDate(dt),
            dataSerial: dt,
            empresa: row[2] ? String(row[2]).trim() : null,
            nf: row[5] ? String(row[5]) : null,
            especie: row[7] ? String(row[7]).trim() : null,
            qtdKg: typeof row[8] === 'number' ? row[8] : null,
            valorRS: typeof row[10] === 'number' ? Math.round(row[10] * 100) / 100 : null,
            dias: typeof row[11] === 'number' ? row[11] : null,
            quantidade: typeof row[12] === 'number' ? row[12] : null,
            rsPorKg: typeof row[13] === 'number' ? Math.round(row[13] * 100) / 100 : null
        });
    }
    return { records: result };
}

// ============ ÓLEO GERADOR MIRIAM ============
function extractOleoMiriam() {
    const ws = wb.Sheets['Óleo Gerador-Miriam'];
    const data = XLSX.utils.sheet_to_json(ws, { header: 1, defval: null });
    // Header row 5: Data, _, Fornecedor, _, Quantidade, _, Preço Litro, Valor, _, Horas Fun., Consumo Horas Acum, Consumo Litros Acum, Desp.Oleo Ger, Desp.Oleo Veic, Excedente, Consumo Óleo Oficina
    const result = [];
    for (let i = 6; i < data.length; i++) {
        const row = data[i] || [];
        const dt = row[0];
        if (!dt || typeof dt !== 'number') continue;
        result.push({
            data: excelDate(dt),
            dataSerial: dt,
            fornecedor: row[2] ? String(row[2]).trim() : null,
            quantidade: row[4] ? String(row[4]).trim() : null,
            precoLitro: typeof row[6] === 'number' ? row[6] : (row[6] ? String(row[6]).replace(',', '.') : null),
            valor: typeof row[7] === 'number' ? Math.round(row[7] * 100) / 100 : null,
            horasFuncionamento: row[9] !== null && row[9] !== undefined ? String(row[9]).trim() : null,
            consumoHorasAcum: row[10] ? String(row[10]).trim() : null,
            consumoLitrosAcum: typeof row[11] === 'number' ? row[11] : null,
            despesaOleoGerador: typeof row[12] === 'number' ? Math.round(row[12] * 100) / 100 : null,
            despesaOleoVeiculos: typeof row[13] === 'number' ? Math.round(row[13] * 100) / 100 : null,
            consumoOficina: typeof row[15] === 'number' ? row[15] : null
        });
    }
    return { records: result };
}

// ============ IMPRESSÕES ============
function extractImpressoes() {
    const ws = wb.Sheets['Impressões'];
    const data = XLSX.utils.sheet_to_json(ws, { header: 1, defval: null });
    // Row 1: headers with year groups, Row 2: month names
    // Rows 3-16: sector data, Row 17: TOTAL, Row 18: MÉDIA

    // Sectors from rows 3 to 16
    const sectors = [];
    const monthNames = ['Ago', 'Set', 'Out', 'Nov', 'Dez', 'Jan ', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago',
        'Set', 'Out', 'Nov', 'Dez'];

    // Build year-month columns mapping manually based on the data structure
    // 2022: cols 1-6 (Ago-Dez + Total), 2023: cols 7-19 (Jan-Dez + Total + variation)
    // Then 2023 repeated, 2024, 2025

    // Simpler approach: extract per-year annual totals per sector
    const yearData = {};
    const years = [2022, 2023, 2024, 2025];
    // Total columns by year: 6(2022), 19(2023 first), 33(2023 second), 47(2024), 61(2025)
    // Actually let's just extract the meaningful data: sectors with yearly totals

    const sectorNames = [];
    const records = [];

    for (let i = 3; i <= 16; i++) {
        const row = data[i] || [];
        const sector = row[0];
        if (!sector || sector === 'TOTAL' || sector === 'MÉDIA') continue;
        sectorNames.push(String(sector).trim());

        // Extract monthly data for each year period
        // 2022 (Aug-Dec): cols 1-5, total col 6
        // 2023: cols 7-18, total col 19
        // 2024: cols 35-46, total col 47
        // 2025: cols 49-60, total col 61

        const yearConfigs = [
            { ano: 2023, startCol: 7, months: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'] },
            { ano: 2024, startCol: 35, months: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'] },
            { ano: 2025, startCol: 49, months: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'] }
        ];

        for (const yc of yearConfigs) {
            yc.months.forEach((mes, mIdx) => {
                const val = row[yc.startCol + mIdx];
                if (val !== null && val !== undefined && typeof val === 'number') {
                    records.push({
                        setor: String(sector).trim(),
                        mes: mes,
                        mesIdx: mIdx,
                        ano: yc.ano,
                        valor: Math.round(val * 100) / 100
                    });
                }
            });
        }
    }

    return { records, sectors: sectorNames };
}

// ============ ASSEMBLE ALL DATA ============
const dashboardData = {
    energia: extractLight(),
    agua: extractAgua(),
    glpCozinha: extractGLPCozinha(),
    glpEmpilhadeira: extractGLPEmpilhadeira(),
    oleoGerador: extractOleoMiriam(),
    impressoes: extractImpressoes()
};

// Write as JS module
const output = `// Auto-generated from spreadsheet - ${new Date().toISOString()}
const DASHBOARD_DATA = ${JSON.stringify(dashboardData, null, 2)};
`;

fs.writeFileSync('dashboard_data.js', output);
console.log('Data extracted successfully!');
console.log('Energia records:', dashboardData.energia.records.length);
console.log('Água records:', dashboardData.agua.records.length);
console.log('GLP Cozinha records:', dashboardData.glpCozinha.records.length);
console.log('GLP Empilhadeira records:', dashboardData.glpEmpilhadeira.records.length);
console.log('Óleo Gerador records:', dashboardData.oleoGerador.records.length);
console.log('Impressões records:', dashboardData.impressoes.records.length);
console.log('Impressões sectors:', dashboardData.impressoes.sectors);
