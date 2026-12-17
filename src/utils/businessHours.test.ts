import test from 'node:test';
import assert from 'node:assert/strict';
import { getClinicStatus } from './businessHours';

// America/Sao_Paulo is UTC-3 (no DST in Brazil since 2019)
test('returns open on Tuesday at 08:00 Sao Paulo time', () => {
  // 2026-12-15 is a Tuesday; 08:00 BRT = 11:00 UTC
  const status = getClinicStatus(new Date('2026-12-15T11:00:00Z'));
  assert.equal(status.isOpen, true);
  assert.equal(status.compactLabel, 'Aberto');
  assert.equal(status.detailedLabel, 'Aberto agora • Fecha às 18:00');
  assert.equal(status.dayIndex, 2);
});

test('returns closed on Tuesday at 07:59 and opens today at 08:00', () => {
  const status = getClinicStatus(new Date('2026-12-15T10:59:00Z'));
  assert.equal(status.isOpen, false);
  assert.equal(status.compactLabel, 'Fechado');
  assert.equal(status.nextOpeningText, 'Abre hoje às 08:00');
});

test('returns open on Saturday at 17:59 Sao Paulo time', () => {
  // 2026-12-19 is a Saturday; 17:59 BRT = 20:59 UTC
  const status = getClinicStatus(new Date('2026-12-19T20:59:00Z'));
  assert.equal(status.isOpen, true);
  assert.equal(status.dayIndex, 6);
});

test('returns closed on Saturday at 18:00 and opens Tuesday at 08:00', () => {
  // 18:00 BRT = 21:00 UTC
  const status = getClinicStatus(new Date('2026-12-19T21:00:00Z'));
  assert.equal(status.isOpen, false);
  assert.equal(status.nextOpeningText, 'Abre terça-feira às 08:00');
});

test('returns closed on Sunday and opens Tuesday at 08:00', () => {
  // 2026-12-20 is Sunday; 12:00 BRT = 15:00 UTC
  const status = getClinicStatus(new Date('2026-12-20T15:00:00Z'));
  assert.equal(status.isOpen, false);
  assert.equal(status.dayIndex, 0);
  assert.equal(status.nextOpeningText, 'Abre terça-feira às 08:00');
});

test('returns closed on Monday and opens tomorrow (Tuesday) at 08:00', () => {
  // 2026-12-21 is Monday; 14:00 BRT = 17:00 UTC
  const status = getClinicStatus(new Date('2026-12-21T17:00:00Z'));
  assert.equal(status.isOpen, false);
  assert.equal(status.dayIndex, 1);
  assert.equal(status.nextOpeningText, 'Abre amanhã (terça-feira) às 08:00');
});

test('returns closed on Friday evening and opens tomorrow (Saturday) at 08:00', () => {
  // 2026-12-18 is Friday; 19:30 BRT = 22:30 UTC
  const status = getClinicStatus(new Date('2026-12-18T22:30:00Z'));
  assert.equal(status.isOpen, false);
  assert.equal(status.nextOpeningText, 'Abre amanhã (sábado) às 08:00');
});
