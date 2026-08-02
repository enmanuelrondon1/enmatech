// scripts/keep-alive.ts
const PING_URL = 'http://localhost:3000/api/ping';
const INTERVAL_MS = 2 * 60 * 1000; // cada 2 minutos
async function ping() {
  try {
    const res = await fetch(PING_URL);
    const data = await res.json();
    console.log(`[keep-alive] ${data.timestamp} — BD activa ✅`);
  } catch {
    console.log('[keep-alive] Falló el ping (¿el server dev está corriendo?)');
  }
}
console.log('Keep-alive iniciado. Presiona Ctrl+C para detener.');
ping();
setInterval(ping, INTERVAL_MS);