const fs = require('fs');
const path = require('path');
const norm = (v) => String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
module.exports = (req, res) => {
  const raw = (req.query && (req.query.number || req.query.q)) || '';
  const q = norm(raw);
  if (!q) return res.status(400).json({ error: 'Provide ?number= or ?q=' });
  const p = path.join(process.cwd(), 'catalog', 'index.json');
  const catalog = JSON.parse(fs.readFileSync(p, 'utf8'));
  const items = catalog.items.filter(item => [item.name, item.primary_oem, item.seller_sku, ...(item.search_keys || [])].some(k => norm(k).includes(q) || q.includes(norm(k))));
  res.setHeader('Cache-Control', 'public, max-age=60');
  return res.status(200).json({ query: raw, normalized_query: q, count: items.length, items });
};
