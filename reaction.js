export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const key = process.env.REACTION_CH_API_KEY;
  if (!key) return res.status(500).json({ error: 'REACTION_CH_API_KEY belum diatur di Vercel Environment Variables' });
  const { kind = 'react', link, rest } = req.body || {};
  if (kind !== 'react' || typeof link !== 'string' || !link.trim() || typeof rest !== 'string' || !rest.trim()) {
    return res.status(400).json({ error: 'kind, link, dan rest wajib valid' });
  }
  try {
    const upstream = await fetch('https://rch.gv.uy/api/react', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-API-Key': key },
      body: JSON.stringify({ kind, link: link.trim(), rest: rest.trim() })
    });
    const data = await upstream.json().catch(() => ({}));
    return res.status(upstream.status).json(data);
  } catch (error) {
    return res.status(502).json({ error: 'Tidak dapat menghubungi API Reaction CH', message: error.message });
  }
}
