import { SUPABASE_URL, SUPABASE_API_KEY } from '../config.js';
import { setTimeout as delay } from 'node:timers/promises';

const endpoint = new URL('/rest/v1/rpc/hs_keepalive', SUPABASE_URL);
for (let attempt = 1; attempt <= 3; attempt++) {
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { apikey: SUPABASE_API_KEY, 'Content-Type': 'application/json' },
      body: '{}',
      redirect: 'error',
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) {
      const hint = response.status === 404 ? ' Apply migrations/006_keepalive.sql.' : '';
      throw new Error(`Supabase returned HTTP ${response.status}.${hint}`);
    }
    if (await response.json() !== 1) throw new Error('Unexpected database response.');
    console.log('Supabase database responded.');
    break;
  } catch (error) {
    if (attempt === 3) throw error;
    console.warn(`Attempt ${attempt} failed. Retrying in 5 seconds.`);
    await delay(5000);
  }
}
