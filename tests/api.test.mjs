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
    assert.equal(new Headers(options.headers).get('Content-Type'), 'application/json');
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

test('keeps the JSON default with additional request headers', async t => {
  const headers = { Accept: 'application/json' };
  stub(t, async (_, options) => {
    const sent = new Headers(options.headers);
    assert.equal(sent.get('content-type'), 'application/json');
    assert.equal(sent.get('accept'), headers.Accept);
    return Response.json([]);
  });
  await api('/pets', { headers });
  assert.deepEqual(headers, { Accept: 'application/json' });
});

test('respects caller content types regardless of casing or header format', async t => {
  stub(t, async (_, options) => {
    assert.equal(new Headers(options.headers).get('Content-Type'), 'text/plain');
    return Response.json([]);
  });
  for (const headers of [
    { 'content-type': 'text/plain' },
    [['content-type', 'text/plain']],
    new Headers({ 'Content-Type': 'text/plain' }),
  ]) {
    await api('/pets', { headers });
  }
});

test('handles a JSON null error response without masking its status', async t => {
  stub(t, async () => Response.json(null, { status: 502 }));
  await assert.rejects(api('/pets'), /HTTP 502/);
});
