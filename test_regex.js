const fs = require('fs');
const text = fs.readFileSync('agua_fev_text_py.txt', 'utf8');

let consumoM3 = 0;
let dias = 30;

// O usuário apontou que Consumo = 210 e Dias = 28. No PDF aparece como: "0 210 213 28"
// "0 210 \d+ \d+" logo após LEITURA NORMAL
const matchAposLeitura = text.match(/LEITURA\s*NORMAL[\s\S]*?0\s+(\d+)\s+(\d+)\s+(\d{1,2})\b/i);
if (matchAposLeitura) {
    consumoM3 = parseInt(matchAposLeitura[1]);
    dias = parseInt(matchAposLeitura[3]);
} else {
    // Caso padrão falhe
    const matchFaturado = text.match(/0\s+(\d+)\s+\d{2}\/\d{2}\//);
    if (matchFaturado) consumoM3 = parseInt(matchFaturado[1]);
}

let valor = 0;
const matchValor = text.match(/(\d{1,3}(?:\.\d{3})*,\d{2})\s*\nICMS/i) ||
    text.match(/(\d{1,3}(?:\.\d{3})*,\d{2})\s*\nVIA DO CLIENTE/i) ||
    text.match(/TOTAL\s*A\s*PAGAR.*?(\d{1,3}(?:\.\d{3})*,\d{2})/i) ||
    text.match(/TOTAL\s*\(R\$\).*?(\d{1,3}(?:\.\d{3})*,\d{2})/i);
if (matchValor) {
    valor = parseFloat(matchValor[1].replace(/\./g, '').replace(',', '.'));
}

console.log("Consumo (m³)...:", consumoM3);
console.log("Dias...........:", dias);
console.log("Valor (R$).....:", valor.toFixed(2));
