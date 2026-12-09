# CROSS-CHECK / QUALITY CONTROL

## Source counts
- ABCP priced rows: 26 (OEM replacement: 2; analogs: 24).
- Exist visible product groups: 29 (source page reports 29 offers).
- ZZap visible seller cards: 47 (first-page extract only); platform summary reports 1,500 rows and 31 pages.
- Original user TXT copied unchanged to RAW_SOURCE_01.txt.

## Data integrity controls
- Duplicate offers are preserved; no row-level deduplication applied.
- Exist masked part numbers remain masked.
- ZZap seller records retain raw excerpts to avoid losing multi-line conditions and payment text.
- Supplier delivery probability in ABCP is not treated as fitment probability.
- Market prices are not copied into user listing price fields.
- Official OEM supersession chain is separated from shared aftermarket OE-equivalence families.
- Related components (seals, cover, thermostat, turbo coolant lines, fasteners) are not presented as the pump itself.
- FREY 723023201 is retained as a catalogue cross-reference; the separate masked Exist FREY 72......01 row remains unmapped because its displayed description is “стеклоподъемник”. H108WK is excluded due category conflict.
- M157 applications are conditional and separate from primary M278 matrix.

## Archive verification
- ZIP format: standard ZIP32, ZIP_STORED (no compression), no encryption, no nested archive, flat root.
- Filenames are ASCII.
- Python ZipFile.testzip(): PASS.
- `unzip -t`: PASS.
- All files enumerated in MANIFEST.json; SHA256.txt contains checksums for all files except itself.

## Known limitations
- The uploaded ZZap extract contains only 47 seller cards, although the platform reports 1,500 rows. Remaining pages were not supplied.
- Product-image binaries were not embedded because external downloads were blocked; IMAGE_REFERENCES.md stores image URLs and rights notes.
- The dossier does not identify the user's actual lot condition, quantity, sale price, location, or warranty; those fields remain blank.
