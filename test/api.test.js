const request = require('supertest');
const app = require('../src/app');

describe('GET /standup', () => {
  it('returns a standup with all three fields', async () => {
    const res = await request(app).get('/standup');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('yesterday');
    expect(res.body).toHaveProperty('today');
    expect(res.body).toHaveProperty('blockers');
    expect(typeof res.body.yesterday).toBe('string');
    expect(typeof res.body.today).toBe('string');
    expect(typeof res.body.blockers).toBe('string');
  });

  it('accepts valid role parameter', async () => {
    const res = await request(app).get('/standup?role=backend');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('yesterday');
  });

  it('accepts valid mood parameter', async () => {
    const res = await request(app).get('/standup?mood=burned-out');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('yesterday');
  });

  it('accepts valid vibe parameter', async () => {
    const res = await request(app).get('/standup?vibe=corporate');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('yesterday');
  });

  it('accepts combined parameters', async () => {
    const res = await request(app).get('/standup?role=devops&mood=burned-out&vibe=chaotic');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('yesterday');
  });

  it('returns 400 for invalid role', async () => {
    const res = await request(app).get('/standup?role=wizard');
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
    expect(res.body.error).toContain('Invalid role');
  });

  it('returns 400 for invalid mood', async () => {
    const res = await request(app).get('/standup?mood=euphoric');
    expect(res.status).toBe(400);
    expect(res.body.error).toContain('Invalid mood');
  });
});

describe('GET /standup/random', () => {
  it('returns a single random field', async () => {
    const res = await request(app).get('/standup/random');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('field');
    expect(res.body).toHaveProperty('value');
    expect(['yesterday', 'today', 'blockers']).toContain(res.body.field);
    expect(typeof res.body.value).toBe('string');
  });
});

describe('GET /health', () => {
  it('returns ok status', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body).toHaveProperty('timestamp');
  });
});

describe('GET /meta', () => {
  it('returns valid roles, moods, and vibes', async () => {
    const res = await request(app).get('/meta');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.roles)).toBe(true);
    expect(Array.isArray(res.body.moods)).toBe(true);
    expect(Array.isArray(res.body.vibes)).toBe(true);
    expect(res.body.roles).toContain('backend');
  });
});

describe('404 handler', () => {
  it('returns 404 for unknown routes', async () => {
    const res = await request(app).get('/nonexistent');
    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty('error');
  });
});
