import test from 'node:test';
import assert from 'node:assert/strict';
import { api, API_URL } from '../src/api.js';

function stub(t, handle) {
  const original = globalThis.fetch;
  t.after(() => { globalThis.fetch = original; });
  globalThis.fetch = handle;
}

test('sends a JSON request and returns parsed data', async t => {
  const input = { namaPet: 'Milo' };
  stub(t, async (url, options) => {
    assert.equal(url, API_URL + '/pets');
    assert.equal(options.method, 'POST');
    assert.equal(options.headers['Content-Type'], 'application/json');
    assert.deepEqual(JSON.parse(options.body), input);
    return Response.json({ idPet: 1 }, { status: 201 });
  });
  assert.deepEqual(await api('/pets', {
    method: 'POST', body: JSON.stringify(input)
  }), { idPet: 1 });
});

test('does not parse an empty 204 response', async t => {
  stub(t, async () => new Response(null, { status: 204 }));
  assert.equal(await api('/pets/1', { method: 'DELETE' }), null);
});

test('reports a server message or the first validation error', async t => {
  stub(t, async () => Response.json({ message: 'Missing pet' }, { status: 404 }));
  await assert.rejects(api('/pets/1'), /Missing pet/);
  globalThis.fetch = async () => Response.json({ namaPet: 'Required' }, { status: 400 });
  await assert.rejects(api('/pets'), /Required/);
});

test('falls back to the HTTP status for a non-JSON error', async t => {
  stub(t, async () => new Response('Unavailable', { status: 503 }));
  await assert.rejects(api('/pets'), /HTTP 503/);
});
