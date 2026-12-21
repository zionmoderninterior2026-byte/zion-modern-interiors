import { dbRequest, json, adminAuthorized, handleError } from '../_lib/supabase.js';

const defaults = {
  brandName: 'ZION Modern Interiors',
  tagline: 'Modern Living · Timeless Style',
  homeEyebrow: 'INTERIOR DESIGN · FIT-OUT · RENOVATION',
  homeTitle: 'Transform Your Space with Modern Interiors.',
  homeDescription: 'Thoughtful designs, functional spaces and elegant finishes for homes, offices and commercial spaces.',
  aboutEyebrow: 'ABOUT ZION',
  aboutTitle: 'Designing Spaces That Inspire.',
  aboutDescription: 'ZION Modern Interiors brings design thinking and practical planning together for homes and businesses. From concept to completion, we focus on tailored interiors that balance beauty, comfort and everyday functionality.',
  aboutPageEyebrow: 'MEET ZION',
  aboutPageTitle: 'People behind the spaces.',
  aboutPageDescription: 'Meet the people who bring thoughtful design, careful planning and quality execution to every project.',
  servicesTitle: 'Design for the way you live and work.',
  portfolioTitle: 'Spaces with purpose and character.',
  galleryTitle: 'Spaces made personal.',
  productsTitle: 'Explore our products.',
  contactTitle: 'Your home. Your vision.',
  footerDescription: 'Thoughtful interiors, made around the way you live.',
  heroBannerImage: '',
  heroBannerImages: [],
  heroBannerEnabled: true,
  galleryAtlasUrl: '',
  testimonialQuote: '',
  testimonialName: '',
  testimonialProject: ''
};

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      const rows = await dbRequest('site_content', { query: 'content_key=eq.main&select=content&limit=1' });
      return json(res, 200, { ...defaults, ...(rows?.[0]?.content || {}) });
    }
    if (req.method === 'PUT') {
      if (!(await adminAuthorized(req))) return json(res, 401, { message: 'Admin authentication required.' });
      const patch = req.body && typeof req.body === 'object' ? req.body : {};
      const existing = await dbRequest('site_content', { query: 'content_key=eq.main&select=content&limit=1' });
      const content = { ...(existing?.[0]?.content || {}), ...patch };
      const rows = await dbRequest('site_content', {
        method: 'POST',
        query: 'on_conflict=content_key',
        body: { content_key: 'main', content, updated_at: new Date().toISOString() },
        prefer: 'resolution=merge-duplicates,return=representation'
      });
      return json(res, 200, rows?.[0]?.content || content);
    }
    res.setHeader('Allow', 'GET, PUT');
    return json(res, 405, { message: 'Method not allowed.' });
  } catch (error) { return handleError(res, error); }
}
