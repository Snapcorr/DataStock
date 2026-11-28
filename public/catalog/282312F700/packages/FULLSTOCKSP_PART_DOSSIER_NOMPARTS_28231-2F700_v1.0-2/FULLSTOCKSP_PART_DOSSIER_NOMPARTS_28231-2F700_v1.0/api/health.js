module.exports = (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({ status: 'ok', service: 'FULLSTOCKSP_PART_DOSSIER', version: '1.0' });
};
