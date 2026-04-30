const PDFDocument = require('pdfkit');
const fs = require('fs');

const doc = new PDFDocument({ margin: 50 });
doc.pipe(fs.createWriteStream('relatorio.pdf'));

// ── Título ──────────────────────────────────────────
doc
  .fontSize(22)
  .fillColor('#2c3e50')
  .text('Relatório de Vendas', { align: 'center' });

doc
  .fontSize(10)
  .fillColor('#888')
  .text(`Gerado em: ${new Date().toLocaleDateString('pt-BR')}`, { align: 'center' });

doc.moveDown(1.5);

// ── Texto ────────────────────────────────────────────
doc
  .fontSize(12)
  .fillColor('#333')
  .text('As vendas cresceram 15% em relação ao mês anterior. Confira o detalhamento abaixo:');

doc.moveDown();

// ── Tabela manual ────────────────────────────────────
const dados = [
  ['Produto',   'Qtd', 'Valor'],
  ['Produto A', '10',  'R$ 1.000'],
  ['Produto B', '25',  'R$ 2.500'],
  ['Produto C', '8',   'R$ 800'],
  ['Total',     '43',  'R$ 4.300'],
];

const startX = 50;
const colWidths = [200, 100, 150];
const rowHeight = 25;
let y = doc.y;

dados.forEach((row, rowIndex) => {
  const isHeader = rowIndex === 0;
  const isTotal  = rowIndex === dados.length - 1;

  // Fundo da linha
  doc
    .rect(startX, y, colWidths.reduce((a, b) => a + b, 0), rowHeight)
    .fill(isHeader ? '#2c3e50' : isTotal ? '#ecf0f1' : rowIndex % 2 === 0 ? '#f9f9f9' : '#fff');

  // Texto de cada célula
  let x = startX;
  row.forEach((cell, colIndex) => {
    doc
      .fillColor(isHeader ? '#fff' : '#333')
      .font(isHeader || isTotal ? 'Helvetica-Bold' : 'Helvetica')
      .fontSize(11)
      .text(cell, x + 8, y + 7, { width: colWidths[colIndex] - 16, align: 'center' });

    x += colWidths[colIndex];
  });

  y += rowHeight;
});

// ── Finaliza ─────────────────────────────────────────
doc.end();
console.log('✅ relatorio.pdf gerado com sucesso!');