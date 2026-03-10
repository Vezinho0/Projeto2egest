const fs = require('fs');
const pdf = require('pdf-parse');

let dataBuffer = fs.readFileSync('agua fev.pdf');

pdf(dataBuffer).then(function (data) {
    let text = data.text;

    fs.writeFileSync('agua_fev_text.txt', text);
    console.log("=== INÍCIO DO TEXTO DO PDF ===");
    console.log(text.substring(0, 500));
    console.log("\n==============================\n");

    let mes = "Janeiro", ano = new Date().getFullYear();
    const matchRef = text.match(/REFERÊNCIA\s+([A-Z][a-z]{2})\/(\d{4})/i) || text.match(/([A-Z][a-z]{2})\/(\d{4})/i) || text.match(/([A-Za-zç]{3})\/(\d{4})/i);
    if (matchRef) {
        const mesStr = matchRef[1].toUpperCase();
        const mapMeses = { 'JAN': 'Janeiro', 'FEV': 'Fevereiro', 'MAR': 'Março', 'ABR': 'Abril', 'MAI': 'Maio', 'JUN': 'Junho', 'JUL': 'Julho', 'AGO': 'Agosto', 'SET': 'Setembro', 'OUT': 'Outubro', 'NOV': 'Novembro', 'DEZ': 'Dezembro' };
        if (mapMeses[mesStr]) mes = mapMeses[mesStr];
        ano = parseInt(matchRef[2]);
    }

    let consumoM3 = 0;
    const matchConsumo = text.match(/CONSUMO\s+FATURAD(?:O|IO)\s+MÉDIA\s+(\d+)/i) ||
        text.match(/CONSUMO\s*MEDIDO\s*EM\s*M3.*?(\d+)\s/i) ||
        text.match(/FATURADO\s+\d+\s+(\d+)\s+/i) ||
        text.match(/(\d{2,4})\s+INFORMA/i);
    if (matchConsumo) {
        consumoM3 = parseInt(matchConsumo[1] || matchConsumo[0].match(/\d+/)[0]);
    }

    let valor = 0;
    const matchValor = text.match(/TOTAL\s+A\s+PAGAR\s+\(R\$\)\s+([\d.]+,\d{2})/i) ||
        text.match(/TOTAL\s*A\s*PAGAR\s*\(?R\$\)?\s*.*?(\d{1,3}(?:\.\d{3})*,\d{2})/i) ||
        text.match(/(\d{1,3}(?:\.\d{3})*,\d{2})\s*(?:ICMS|VIA\s+DO\s+CLIENTE)/i) ||
        text.match(/R\$\s*(\d{1,3}(?:\.\d{3})*,\d{2})/i);
    if (matchValor) {
        valor = parseFloat(matchValor[1].replace(/\./g, '').replace(',', '.'));
    }

    let dias = 30;
    const matchDias = text.match(/N[º°]\s+DE\s+DIAS\s+(\d+)/i) ||
        text.match(/N[º°]\s*DE\s*DIAS\s*.*?CONSUMO.*?(\d+)\s+(\d+)\s+(\d+)\s+(\d+)/i) ||
        text.match(/LEITURA\s*NORMAL\s+\d+\s+\d+\s+\d+\s+(\d+)/i) ||
        text.match(/LEITURA\s*NORMAL\s+\d+\s+(\d+)\s+(\d+)\s+(\d+)/i);
    if (matchDias) {
        dias = parseInt(matchDias[1] || matchDias[4] || matchDias[3]);
    }

    let m3Dia = (consumoM3 > 0 && dias > 0) ? (consumoM3 / dias) : 0;
    let rsPorM3 = (consumoM3 > 0) ? (valor / consumoM3) : 0;

    console.log("Mês/Ano........:", `${mes}/${ano}`);
    console.log("Consumo (m³)...:", consumoM3);
    console.log("Valor (R$).....:", valor.toFixed(2));
    console.log("Dias...........:", dias);
    console.log("m³/dia.........:", m3Dia.toFixed(2));
    console.log("R$/m³..........:", rsPorM3.toFixed(2));
}).catch(function (error) {
    console.log(error);
});
