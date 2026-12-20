import { dbRequest, json, adminAuthorized, handleError } from '../_lib/supabase.js';

export default async function handler(req, res) {
  try {
    if (!(await adminAuthorized(req))) return json(res, 401, { message: 'Admin authentication required.' });
    const id = req.query?.id;
    if (!id) return json(res, 400, { message: 'Team member ID is required.' });
    if (req.method === 'PUT') {
      const body = req.body || {};
      const rows = await dbRequest('team_members', {
        method: 'PATCH',
        query: `id=eq.${encodeURIComponent(id)}&select=*`,
        body: { name: String(body.name || '').trim(), role: String(body.role || ''), bio: String(body.bio || ''), image: String(body.image || ''), sort_order: Number(body.sort_order || 0), is_visible: body.is_visible !== false, updated_at: new Date().toISOString() },
        prefer: 'return=representation'
      });
      if (!rows?.length) return json(res, 404, { message: 'Team member not found.' });
      return json(res, 200, { ...rows[0], _id: rows[0].id });
    }
    if (req.method === 'DELETE') {
      const rows = await dbRequest('team_members', { method: 'DELETE', query: `id=eq.${encodeURIComponent(id)}&select=id`, prefer: 'return=representation' });
      if (!rows?.length) return json(res, 404, { message: 'Team member not found.' });
      return json(res, 200, { message: 'Team member deleted.' });
    }
    res.setHeader('Allow', 'PUT, DELETE');
    return json(res, 405, { message: 'Method not allowed.' });
  } catch (error) { return handleError(res, error); }
}
