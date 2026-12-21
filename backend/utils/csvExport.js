/**
 * Small dependency-free CSV serializer for controlled, read-only exports.
 * Every output cell is quoted. Text cells are protected against spreadsheet
 * formula injection; numeric cells can opt out so legitimate negative values
 * are preserved exactly as supplied by the authoritative record.
 */
export function escapeCsvCell(value, { formulaSafe = true } = {}) {
  const raw = value === null || value === undefined ? '' : String(value);
  let firstMeaningfulCharacter = 0;
  while (firstMeaningfulCharacter < raw.length && raw.charCodeAt(firstMeaningfulCharacter) <= 0x20) {
    firstMeaningfulCharacter += 1;
  }
  const formulaPrefix = raw[firstMeaningfulCharacter];
  const startsWithFormula = formulaPrefix === '='
    || formulaPrefix === '+'
    || formulaPrefix === '-'
    || formulaPrefix === '@';
  const normalized = formulaSafe && startsWithFormula ? `'${raw}` : raw;
  return `"${normalized.replaceAll('"', '""')}"`;
}

export function serializeCsv(rows, columns) {
  if (!Array.isArray(rows) || !Array.isArray(columns) || columns.length === 0) {
    throw new TypeError('CSV rows and a non-empty column definition are required.');
  }
  const header = columns.map((column) => escapeCsvCell(column.label)).join(',');
  const records = rows.map((row) => columns.map((column) => (
    escapeCsvCell(row?.[column.key], { formulaSafe: column.formulaSafe !== false })
  )).join(','));
  return `\uFEFF${[header, ...records].join('\r\n')}\r\n`;
}
