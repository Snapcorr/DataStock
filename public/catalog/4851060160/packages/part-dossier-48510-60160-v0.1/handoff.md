# HANDOFF — TOYOTA 48510-60160

## Read order
1. `compendium.md`
2. `data/product_master.json`
3. `research/fitment_matrix.csv`
4. `research/cross_reference.csv`
5. `research/forum_matrix.csv`
6. `technical_discrepancies.md`
7. `research/sources.md`
8. `pdf/48510-60160-research-dossier.pdf`
9. `pdf/48510-60160-product-master.pdf`

## Hard constraints
- Work only on Toyota/Lexus front AHC shock/strut case `48510-60160`.
- Treat `48510-60160` as the component marking (`MARK`) and `48510-69355` as the catalogue orderable part number for the cited variants.
- Do not broaden fitment to all Toyota Land Cruiser 200 / all Lexus LX570 without VIN/frame, production date, market and AHC/AVS option checks.
- Do not merge `48510-60150`, `48510-60170`, `48510-60180`, `48510-60240`, `48510-60630` with this case.
- Treat CGA `7SAB160RA`, FATHER `F5398R79`, TYS1300911 and ORT340062 as unverified/conditional trade substitutions, not confirmed OEM equivalents.
- `TABSA200F` is a bushing, not the complete shock absorber.
- Do not include price analysis. Raw source TXT has prices but they are outside this research task.
- Do not claim the four photo files are locally embedded: gallery currently uses external URLs. Replace with authorized local files before production deployment.
- No Exist source file was available in the captured input set.

## Expected next work
- If the operator supplies VIN/frame or Exist screenshots, reconcile against the current fitment matrix without overwriting the established MARK ↔ service-part distinction.
- If authorized product photos are supplied, save 3–4 local landscape 4:3 images and update `photo_manifest.json`, `image_register.csv`, `gallery.html`, checksums and ZIP.
- Do not silently upgrade confidence for seller cross references without a manufacturer/EPC source.
