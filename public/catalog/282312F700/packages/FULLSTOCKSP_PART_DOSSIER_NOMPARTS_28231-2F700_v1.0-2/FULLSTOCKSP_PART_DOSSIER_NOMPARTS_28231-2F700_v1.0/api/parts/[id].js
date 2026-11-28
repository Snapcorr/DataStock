const fs = require('fs');
const path = require('path');
module.exports = (req, res) => {
  const id = String((req.query && req.query.id) || '').toLowerCase();
  if (!/^[a-z0-9-]+$/.test(id)) return res.status(400).json({ error: 'Invalid part id' });
  const file = path.join(process.cwd(), 'parts', id, 'data.json');
  if (!fs.existsSync(file)) return res.status(404).json({ error: 'Part not found', id });
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  res.setHeader('Cache-Control', 'public, max-age=60');
  return res.status(200).json(data);
};
