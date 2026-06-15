const request = require('supertest');
const createApp = require('../src/app');

const app = createApp();

describe('health endpoints', () => {
  it('GET /healthz returns ok', async () => {
    const res = await request(app).get('/healthz');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  it('sets a correlation id header', async () => {
    const res = await request(app).get('/healthz');
    expect(res.headers['x-request-id']).toBeDefined();
  });

  it('unknown routes return a 404 envelope', async () => {
    const res = await request(app).get('/does-not-exist');
    expect(res.status).toBe(404);
    expect(res.body.error.status).toBe(404);
  });
});
