const crypto = require('crypto');

const SUPABASE_URL = process.env.SUPABASE_URL || '';
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_ANON_KEY || '';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';

const DEFAULT_STATE = {
  trustName: 'Sneh Manav Seva Charitable Trust',
  tagline: 'Service is the greatest duty',
  about: 'We stand ready for every kind of charitable work — education, healthcare, food, support for women and children, the environment and disaster relief. Wherever there is a need, we are there.',
  notice: '',
  contact: { mobile: '', whatsapp: '', email: '', address: '' },
  money: { upiId: '', qrImage: '', bankName: '', accountName: '', accountNumber: '', ifsc: '' },
  workAreas: [
    { icon: '📚', title: 'Education', text: 'Books, fees and learning support for children.' },
    { icon: '🏥', title: 'Health', text: 'Health camps and treatment support for families.' },
    { icon: '🍲', title: 'Food', text: 'Food for people who need it most.' },
    { icon: '👩‍👧', title: 'Women and Children', text: 'Support and safety for women and children.' },
    { icon: '🌱', title: 'Environment', text: 'Tree plantation and clean surroundings.' },
    { icon: '🆘', title: 'Disaster Relief', text: 'Help during flood, fire and other emergencies.' }
  ],
  media: [],
  sections: [],
  members: []
};

// In-memory fallback (demo mode, resets when server restarts)
let memory = { state: JSON.parse(JSON.stringify(DEFAULT_STATE)), submissions: [], otps: [] };

function hasDb() { return Boolean(SUPABASE_URL && SUPABASE_KEY); }

async function sb(path, options = {}) {
  const res = await fetch(SUPABASE_URL.replace(/\/$/, '') + '/rest/v1/' + path, {
    ...options,
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: 'Bearer ' + SUPABASE_KEY,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
      ...(options.headers || {})
    }
  });
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
  if (!res.ok) throw new Error('Supabase error ' + res.status + ': ' + text);
  return data;
}

async function getState() {
  if (!hasDb()) return memory.state;
  const rows = await sb('site_state?id=eq.1&select=data');
  if (rows && rows[0] && rows[0].data) return { ...DEFAULT_STATE, ...rows[0].data };
  await sb('site_state', { method: 'POST', body: JSON.stringify({ id: 1, data: DEFAULT_STATE }) });
  return DEFAULT_STATE;
}

async function saveState(state) {
  if (!hasDb()) { memory.state = state; return state; }
  await sb('site_state?id=eq.1', { method: 'PATCH', body: JSON.stringify({ data: state }) });
  return state;
}

async function listSubmissions() {
  if (!hasDb()) return memory.submissions;
  return sb('submissions?select=*&order=created_at.desc');
}

async function addSubmission(s) {
  if (!hasDb()) { const row = { id: Date.now(), created_at: new Date().toISOString(), ...s }; memory.submissions.unshift(row); return row; }
  const rows = await sb('submissions', { method: 'POST', body: JSON.stringify(s) });
  return rows[0];
}

async function deleteSubmission(id) {
  if (!hasDb()) { memory.submissions = memory.submissions.filter(x => String(x.id) !== String(id)); return; }
  await sb('submissions?id=eq.' + encodeURIComponent(id), { method: 'DELETE' });
}

async function addOtp(mobile, code) {
  const row = { mobile, code, created_at: new Date().toISOString() };
  if (!hasDb()) { memory.otps.unshift({ id: Date.now(), ...row }); return; }
  await sb('otp_requests', { method: 'POST', body: JSON.stringify(row) });
}

async function listOtps() {
  if (!hasDb()) return memory.otps.slice(0, 20);
  return sb('otp_requests?select=*&order=created_at.desc&limit=20');
}

async function findOtp(mobile, code) {
  if (!hasDb()) return memory.otps.find(o => o.mobile === mobile && o.code === code);
  const rows = await sb('otp_requests?mobile=eq.' + encodeURIComponent(mobile) + '&code=eq.' + encodeURIComponent(code) + '&order=created_at.desc&limit=1');
  return rows && rows[0];
}

function adminToken() {
  if (!ADMIN_PASSWORD) return '';
  return crypto.createHash('sha256').update('sneh-admin:' + ADMIN_PASSWORD).digest('hex');
}

function isAdmin(req) {
  const t = (req.headers && (req.headers['x-admin-token'] || req.headers['X-Admin-Token'])) || '';
  return Boolean(ADMIN_PASSWORD) && t === adminToken();
}

function send(res, status, obj) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(obj));
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  let raw = '';
  for await (const chunk of req) raw += chunk;
  try { return raw ? JSON.parse(raw) : {}; } catch (e) { return {}; }
}

module.exports = { DEFAULT_STATE, hasDb, getState, saveState, listSubmissions, addSubmission, deleteSubmission, addOtp, listOtps, findOtp, adminToken, isAdmin, send, readBody, ADMIN_PASSWORD };
