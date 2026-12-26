function escapePdfText(str = '') {
  return String(str)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, ' ');
}

/**
 * Generates a valid single-page PDF Blob URL for seeded/reference documents
 * when no uploaded binary fileUrl is attached yet.
 */
export function buildSampleDocumentPdfUrl({
  docName = 'NGO_Registration_Certificate.pdf',
  organizationName = 'AnnSetu Partner NGO',
  registrationNumber = 'Pending ID',
  status = 'Under Review',
  contactEmail = '',
}) {
  const lines = [
    'AnnSetu Compliance & Verification Document',
    `Document: ${docName}`,
    `Organization: ${organizationName}`,
    `Registration No: ${registrationNumber || 'Pending'}`,
    `Contact: ${contactEmail || 'N/A'}`,
    `Verification Status: ${status}`,
    'Note: Reference preview generated for compliance inspection.',
  ];

  const streamOps = [
    'BT',
    '/F1 16 Tf',
    '50 740 Td',
    `(${escapePdfText(lines[0])}) Tj`,
    '/F1 11 Tf',
    ...lines.slice(1).map((line, i) => `0 ${i === 0 ? -32 : -22} Td (${escapePdfText(line)}) Tj`),
    'ET',
  ].join('\n');

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${streamOps.length} >>\nstream\n${streamOps}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }
  const xrefPos = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  return URL.createObjectURL(blob);
}

export function isImageDocument(doc) {
  const src = doc?.fileUrl || doc?.dataUrl || doc?.name || '';
  return (
    src.startsWith('data:image/') ||
    /\.(png|jpe?g|webp|gif)$/i.test(src)
  );
}
