import { dbRequest, json, adminAuthorized, handleError } from '../_lib/supabase.js';

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      if (req.query?.admin === '1' && !(await adminAuthorized(req))) return json(res, 401, { message: 'Admin authentication required.' });
      const rows = await dbRequest('team_members', { query: 'select=*&order=sort_order.asc,created_at.asc' });
      return json(res, 200, (rows || []).filter(row => req.query?.admin === '1' || row.is_visible).map(row => ({ ...row, _id: row.id })));
    }
    if (req.method === 'POST') {
      if (!(await adminAuthorized(req))) return json(res, 401, { message: 'Admin authentication required.' });
      const body = req.body || {};
      if (!String(body.name || '').trim()) return json(res, 400, { message: 'Name is required.' });
      const rows = await dbRequest('team_members', {
        method: 'POST',
        body: { name: String(body.name).trim(), role: String(body.role || ''), bio: String(body.bio || ''), image: String(body.image || ''), sort_order: Number(body.sort_order || 0), is_visible: body.is_visible !== false },
        prefer: 'return=representation'
      });
      return json(res, 201, { ...rows[0], _id: rows[0].id });
    }
    res.setHeader('Allow', 'GET, POST');
    return json(res, 405, { message: 'Method not allowed.' });
  } catch (error) { return handleError(res, error); }
}
