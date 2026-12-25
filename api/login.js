const db = require('./_db');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return db.send(res, 405, { ok: false, error: 'POST only' });
  try {
    const b = await db.readBody(req);
    if (b.type === 'admin') {
      if (!db.ADMIN_PASSWORD) return db.send(res, 500, { ok: false, error: 'ADMIN_PASSWORD is not set in Vercel Environment Variables' });
      if (b.password !== db.ADMIN_PASSWORD) return db.send(res, 401, { ok: false, error: 'Wrong password' });
      return db.send(res, 200, { ok: true, token: db.adminToken() });
    }
    if (b.type === 'otp-request') {
      const mobile = String(b.mobile || '').replace(/\D/g, '').slice(-10);
      if (mobile.length !== 10) return db.send(res, 400, { ok: false, error: 'Enter a 10 digit mobile number' });
      const code = String(Math.floor(100000 + Math.random() * 900000));
      await db.addOtp(mobile, code);
      return db.send(res, 200, { ok: true, message: 'OTP requested. Admin will send it on WhatsApp or SMS.' });
    }
    if (b.type === 'otp-verify') {
      const mobile = String(b.mobile || '').replace(/\D/g, '').slice(-10);
      const found = await db.findOtp(mobile, String(b.code || ''));
      if (!found) return db.send(res, 401, { ok: false, error: 'Wrong OTP' });
      const state = await db.getState();
      const member = (state.members || []).find(m => String(m.mobile || '').replace(/\D/g, '').slice(-10) === mobile) || null;
      return db.send(res, 200, { ok: true, mobile, member });
    }
    db.send(res, 400, { ok: false, error: 'Unknown login type' });
  } catch (e) { db.send(res, 500, { ok: false, error: e.message }); }
};
