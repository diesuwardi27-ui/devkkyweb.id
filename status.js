export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const key = process.env.PAYGATE_API_KEY;
  if (!key) return res.status(500).json({ error: 'PAYGATE_API_KEY belum diatur di Vercel Environment Variables' });
  const base = (process.env.PAYGATE_API_BASE || 'https://payget.marilang.com').replace(/\/$/, '');
  const { paymentId } = req.body || {};
  if (!paymentId) return res.status(400).json({ error: 'paymentId wajib diisi' });
  try {
    const upstream = await fetch(`${base}/v1/payments/${encodeURIComponent(paymentId)}`, {
      method: 'GET', headers: { 'Authorization': `Bearer ${key}` }
    });
    const data = await upstream.json().catch(() => ({}));
    return res.status(upstream.status).json(data);
  } catch (error) {
    return res.status(502).json({ error: 'Tidak dapat menghubungi server PayGateMe', message: error.message });
  }
}
