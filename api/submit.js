const db = require('./_db');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return db.send(res, 405, { ok: false, error: 'POST only' });
  try {
    const b = await db.readBody(req);
    if (!b.name || !b.mobile) return db.send(res, 400, { ok: false, error: 'Name and mobile are required' });
    const row = await db.addSubmission({
      name: String(b.name).slice(0, 120),
      mobile: String(b.mobile).slice(0, 20),
      email: String(b.email || '').slice(0, 120),
      city: String(b.city || '').slice(0, 120),
      interest: String(b.interest || '').slice(0, 120)
    });
    db.send(res, 200, { ok: true, submission: row });
  } catch (e) { db.send(res, 500, { ok: false, error: e.message }); }
};
