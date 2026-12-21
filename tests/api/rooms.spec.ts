import { test, expect } from '@playwright/test';

test('rooms API returns a list of rooms', async ({ request }) => {
  const response = await request.get('/api/room');
  expect(response.ok()).toBeTruthy();

  const body = await response.json();
  expect(body.rooms.length).toBeGreaterThan(0);
});