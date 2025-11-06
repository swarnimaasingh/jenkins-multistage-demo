const request = require('supertest');
const app = require('../app');

describe('GET /inventory', () => {
  it('should return the inventory list', async () => {
    const response = await request(app).get('/inventory');
    expect(response.status).toBe(200);
    expect(response.body).toEqual([
      { id: 1, name: 'Item 1', quantity: 10 },
      { id: 2, name: 'Item 2', quantity: 5 }
    ]);
  });
});
