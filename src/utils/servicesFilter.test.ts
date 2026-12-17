import test from 'node:test';
import assert from 'node:assert/strict';
import { CLINIC_SERVICES } from '../data/clinicData';
import { filterServices, normalizeText } from './servicesFilter';

test('normalizes accents and case properly', () => {
  assert.equal(normalizeText('Micropigmentação Labial'), 'micropigmentacao labial');
  assert.equal(normalizeText('  Cílios  '), 'cilios');
});

test('returns all 6 services when category is Todos and query is empty', () => {
  const result = filterServices(CLINIC_SERVICES, 'Todos', '');
  assert.equal(result.length, 6);
  const featured = result.filter((s) => s.featured);
  assert.equal(featured.length, 4);
});

test('filters by category accurately', () => {
  const result = filterServices(CLINIC_SERVICES, 'Depilação & Estética', '');
  assert.equal(result.length, 2);
  assert.deepEqual(
    result.map((s) => s.id),
    ['depilacao', 'estetacosmetologia']
  );
});

test('matches accent-insensitive search queries', () => {
  const cilios = filterServices(CLINIC_SERVICES, 'Todos', 'cilios');
  assert.equal(cilios.length, 1);
  assert.equal(cilios[0].id, 'extensao-cilios');

  const cursos = filterServices(CLINIC_SERVICES, 'Todos', 'alunas');
  assert.equal(cursos.length, 1);
  assert.equal(cursos[0].id, 'cursos-alunas');
});

test('returns empty array for unmatched queries', () => {
  const result = filterServices(CLINIC_SERVICES, 'Todos', 'zzzz-inexistente');
  assert.equal(result.length, 0);
});
