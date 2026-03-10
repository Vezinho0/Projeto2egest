import fs from 'fs';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

const data = new Uint8Array(fs.readFileSync('./agua fev.pdf'));

const doc = await getDocument({ data, verbosity: 0 }).promise;
for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    const text = content.items.map(item => item.str).join(' ');
    fs.writeFileSync('./agua_pdf_output.txt', text, 'utf8');
    console.log('Written to agua_pdf_output.txt, length:', text.length);
}
