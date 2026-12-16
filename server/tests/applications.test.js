const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../src/app');

let mongo;
beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
});
afterEach(async () => mongoose.connection.dropDatabase());
afterAll(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

const valid = { company: 'Acme', role: 'MERN Developer', status: 'Applied' };

describe('Applications API', () => {
  test('creates an application', async () => {
    const res = await request(app).post('/api/applications').send(valid);
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject(valid);
  });

  test('rejects missing required fields', async () => {
    const res = await request(app).post('/api/applications').send({ company: 'Acme' });
    expect(res.status).toBe(400);
    expect(res.body.errors).toContain('Role is required');
  });

  test('rejects invalid status and bad link', async () => {
    const res = await request(app).post('/api/applications').send({ ...valid, status: 'Nope', link: 'ftp://x' });
    expect(res.status).toBe(400);
    expect(res.body.errors).toHaveLength(2);
  });

  test('filters by status and search', async () => {
    await request(app).post('/api/applications').send(valid);
    await request(app).post('/api/applications').send({ company: 'Globex', role: 'QA', status: 'Rejected' });
    const byStatus = await request(app).get('/api/applications?status=Rejected');
    expect(byStatus.body).toHaveLength(1);
    const bySearch = await request(app).get('/api/applications?search=acme');
    expect(bySearch.body[0].company).toBe('Acme');
  });

  test('updates and deletes', async () => {
    const { body } = await request(app).post('/api/applications').send(valid);
    const upd = await request(app).put(`/api/applications/${body._id}`).send({ status: 'Offer' });
    expect(upd.body.status).toBe('Offer');
    expect((await request(app).delete(`/api/applications/${body._id}`)).status).toBe(204);
    expect((await request(app).delete(`/api/applications/${body._id}`)).status).toBe(404);
  });

  test('returns 400 for malformed id', async () => {
    expect((await request(app).put('/api/applications/123').send({})).status).toBe(400);
  });

  test('returns stats per status', async () => {
    await request(app).post('/api/applications').send(valid);
    const res = await request(app).get('/api/applications/stats');
    expect(res.body).toMatchObject({ Applied: 1, Offer: 0 });
  });
});
