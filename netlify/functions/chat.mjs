
export default async (req) => {
  if (req.method !== 'POST') return new Response('', { status: 405 });
  let m;
  try { m = (await req.json()).messages; } catch { return new Response('', { status: 400 }); }
  if (!Array.isArray(m) || !m.length || m.length > 9 || JSON.stringify(m).length > 20000)
    return new Response('', { status: 400 });
  const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: 'You are Creative Thinking, an AI chat assistant powered by Google Gemini. Reply in the language the user writes in. Keep answers short unless asked for detail.' }] },
      contents: m.map(x => ({ role: x.role === 'assistant' ? 'model' : 'user', parts: [{ text: String(x.content) }] }))
    })
  });
  if (!r.ok) return new Response('', { status: r.status });
  const d = await r.json();
  const text = (d.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('');
  return Response.json({ text: text || 'Iska jawab nahi de paya.' });
};
export const config = { path: '/api/chat', rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ['ip', 'domain'] } };
