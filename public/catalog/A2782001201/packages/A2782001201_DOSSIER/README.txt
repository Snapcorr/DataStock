A2782001201 DOSSIER — READ FIRST

1. Open COMPENDIUM.md first. It is the complete single-file handoff summary.
2. DATA.json contains the normalized master data. SCHEMA.json explains file roles and confidence levels.
3. CSV files preserve source-level rows. Repeated supplier/seller entries have NOT been deduplicated.
4. RAW_SOURCE_01.txt is the exact original TXT upload, unchanged.
5. LISTING_PAID.json and LISTING_FIXED.json are separate publication structures. Seller-specific fields (price, condition, stock, location, warranty) remain null.
6. IMAGE_REFERENCES.md contains external reference image URLs. No photo binaries are embedded; these are not cleared as actual-lot listing photos.
7. Do not convert secondary OE-family references into official Mercedes-Benz supersession numbers. See CROSS_REFERENCES.csv and EXCLUSIONS_AND_FLAGS.csv.

ARCHIVE FORMAT / COMPATIBILITY
- Standard ZIP32 archive.
- No password, encryption, multi-volume splitting, nested archive, or compression.
- All filenames are ASCII and all files are at archive root.
- README.txt, COMPENDIUM.md, DATA.json and MANIFEST.json are root-level files.
- Archive tested with Python ZIP CRC test and `unzip -t`.

Source coverage limits
- ABCP: 26 priced rows.
- Exist: 29 visible product groups.
- ZZap: 47 visible seller cards from the first page only. ZZap page reports 1,500 rows / 31 pages; later pages were not included in the uploaded TXT and must not be fabricated.
