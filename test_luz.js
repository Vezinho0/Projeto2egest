const fs = require('fs');
const text = fs.readFileSync('luz_jan_text_py.txt', 'utf8');

let dias = 30;

// O texto: DEZ/2025 09/01/2026 R$22.423,8630/11/2025 31/12/2025 31 31/01/2026
const matchHeader = text.match(/([A-Z]{3})\/(\d{4})\s+\d{2}\/\d{2}\/\d{4}\s+R\$([\d.]+,\d{2})\d{2}\/\d{2}\/\d{4}\s+\d{2}\/\d{2}\/\d{4}\s+(\d{1,2})/i);

if (matchHeader) {
    console.log("Match Header funcionou!");
    console.log("Dias:", matchHeader[4]);
} else {
    console.log("Falhou Match Header!");
}

const lines = text.split('\n');
console.log("Linha 8:", lines[7]);

const matchTest = lines[7].match(/([A-Z]{3})\/(\d{4})\s+\d{2}\/\d{2}\/\d{4}\s+R\$([\d.]+,\d{2})\d{2}\/\d{2}\/\d{4}\s+\d{2}\/\d{2}\/\d{4}\s+(\d{1,2})/i);
if (matchTest) console.log("Match Test Dias:", matchTest[4]);
