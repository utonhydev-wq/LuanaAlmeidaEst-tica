import test from 'node:test';
import assert from 'node:assert/strict';
import { getClinicStatus } from './businessHours';
import { generateAssistantReply } from './assistantEngine';

const openStatus = getClinicStatus(new Date('2026-12-15T14:00:00Z')); // Tue 11:00 BRT
const closedStatus = getClinicStatus(new Date('2026-12-20T15:00:00Z')); // Sun 12:00 BRT

test('never invents prices and redirects to WhatsApp and online booking', () => {
  const reply = generateAssistantReply('Quanto custa design de sobrancelha?', openStatus);
  assert.match(reply.text, /valores são informados diretamente pelo nosso WhatsApp/i);
  assert.doesNotMatch(reply.text, /R\$\s*\d/);
  assert.ok(reply.actions.some((a) => a.href.startsWith('https://wa.me/5581998673849?text=')));
  assert.ok(reply.actions.some((a) => a.href === 'https://maapp.com.br/Luanaalmeidaestetica'));
});

test('reports live open/closed status accurately', () => {
  const openReply = generateAssistantReply('Vocês estão abertos agora?', openStatus);
  assert.match(openReply.text, /abertos/i);
  assert.match(openReply.text, /18:00/);

  const closedReply = generateAssistantReply('Horário agora', closedStatus);
  assert.match(closedReply.text, /fechados/i);
  assert.match(closedReply.text, /terça-feira/i);
});

test('responds with verified address and Google Maps link', () => {
  const reply = generateAssistantReply('Qual a localizacao?', openStatus);
  assert.match(reply.text, /Estr\. Velha do Jordão, 1232/);
  assert.ok(reply.actions.some((a) => a.href === 'https://maps.app.goo.gl/uZM1cvJWZZ275A966'));
});

test('responds about courses for students with contextual WhatsApp link', () => {
  const reply = generateAssistantReply('Vocês têm curso para alunas?', openStatus);
  assert.match(reply.text, /Cursos e Formação para Alunas/i);
  assert.ok(reply.actions.some((a) => a.href.includes('Cursos')));
});

test('responds with Google review link when asked about reviews', () => {
  const reply = generateAssistantReply('Como posso avaliar no Google?', openStatus);
  assert.ok(
    reply.actions.some(
      (a) =>
        a.href === 'https://search.google.com/local/writereview?placeid=ChIJxbA6ze_hqgcRPgJa-HoWi9E'
    )
  );
});
