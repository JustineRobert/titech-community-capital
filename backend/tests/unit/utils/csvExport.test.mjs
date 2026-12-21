import test from 'node:test';
import assert from 'node:assert/strict';
import { escapeCsvCell, serializeCsv } from '../../../utils/csvExport.js';

test('CSV cells quote delimiters and escape embedded quotes', () => {
  assert.equal(escapeCsvCell('SACCO, "A"'), '"SACCO, ""A"""');
});

test('CSV text cells neutralize spreadsheet formula prefixes', () => {
  for (const value of ['=1+1', '+CMD()', '-2+3', '@SUM(A1:A2)', '  =1+1', '\t=1+1', '\r\n@SUM(A1:A2)']) {
    assert.equal(escapeCsvCell(value).startsWith('"\''), true);
  }
});

test('CSV numeric columns preserve authoritative negative values', () => {
  const csv = serializeCsv([{ amountMinor: -1250 }], [
    { key: 'amountMinor', label: 'Amount (minor units)', formulaSafe: false },
  ]);
  assert.match(csv, /"-1250"/);
  assert.doesNotMatch(csv, /"'-1250"/);
});

test('CSV serialization emits a UTF-8 BOM and stable CRLF records', () => {
  const csv = serializeCsv([{ name: 'Group' }], [{ key: 'name', label: 'Name' }]);
  assert.equal(csv.charCodeAt(0), 0xFEFF);
  assert.equal(csv, '\uFEFF"Name"\r\n"Group"\r\n');
});
