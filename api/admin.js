const db = require('./_db');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return db.send(res, 405, { ok: false, error: 'POST only' });
  if (!db.isAdmin(req)) return db.send(res, 401, { ok: false, error: 'Admin login required' });
  try {
    const b = await db.readBody(req);
    if (b.action === 'save-state') {
      if (!b.state || typeof b.state !== 'object') return db.send(res, 400, { ok: false, error: 'state required' });
      await db.saveState(b.state);
      return db.send(res, 200, { ok: true });
    }
    if (b.action === 'delete-submission') {
      await db.deleteSubmission(b.id);
      return db.send(res, 200, { ok: true });
    }
    db.send(res, 400, { ok: false, error: 'Unknown action' });
  } catch (e) { db.send(res, 500, { ok: false, error: e.message }); }
};
