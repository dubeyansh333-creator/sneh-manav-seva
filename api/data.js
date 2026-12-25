const db = require('./_db');
module.exports = async (req, res) => {
  try {
    const state = await db.getState();
    const out = { ok: true, demoMode: !db.hasDb(), state };
    if (db.isAdmin(req)) {
      out.submissions = await db.listSubmissions();
      out.otps = await db.listOtps();
    }
    db.send(res, 200, out);
  } catch (e) { db.send(res, 500, { ok: false, error: e.message }); }
};
