# DOSSIER: MERCEDES-BENZ A2782001201 — WATER PUMP

**Dossier ID:** MB-A2782001201-2026-12-09  
**Version:** 1.0  
**Source upload:** `Новый текстовый документ(20261209-013715).TXT`  
**Capture timestamp inferred from filename:** 2026-12-09 01:37:15; timezone not specified.

## 1. Identification

- Main OEM: `A2782001201` / `278 200 12 01`.
- Part: mechanical engine water pump / coolant pump.
- Primary application family: petrol Mercedes-Benz M278 V8 4.7L.
- Exact vehicle fitment must be checked by VIN, engine code, engine serial and existing pump number.
- Do not confuse with auxiliary electric circulation pumps.

## 2. OEM supersession

The Mercedes-Benz USA genuine-parts listing identifies `2782001201` as the current pump and states that it replaces `2782000501`, `278200050180`, and `278200120180`. The latter two suffix variants are remanufactured/reconditioned references in catalogues. This is the official supersession group captured here.

Other OEM numbers (`A2782000007`, `A2782000701`, `A2782000601`, `A1572000107`, `A1572000201`) appear in shared aftermarket-equivalence catalogues. They are **not** automatically part of the official MB supersession chain for A2782001201. Treat them as secondary references and verify by VIN.

## 3. Uploaded platform data — preservation audit

The raw TXT is copied byte-for-byte as `RAW_SOURCE_01.txt`. Parsed rows are split by source but not deduplicated.

- ABCP: 26 priced rows = 2 OEM replacement rows + 24 analog rows. Analog offer range in this snapshot: 4,000–24,100 RUB. OEM replacement rows: 77,300 and 77,700 RUB. Supplier delivery probability is a logistics indicator, not a compatibility confidence score.
- Exist: 29 visible product groups = 3 OEM/manufacturer replacement groups + 26 replacement groups. The current OEM row shows from 26,452 RUB; remanufactured OEM row from 15,348 RUB; earlier OEM row from 21,024 RUB. Replacement price range: 8,268–57,010 RUB. The page says 29 offers. Masked part codes remain masked in the CSV.
- ZZap: 47 seller cards visible in the uploaded extract. The platform summary reports 1,500 rows over 31 pages, 142 in-stock offers (2,100 / average 11,500 / max 150,000 RUB) and 247 on-order offers (7,000 / average 50,531 / max 112,610 RUB). Only the first 47 cards are present in this TXT; later pages are not included. All 47 cards are retained, including repeats.

## 4. Confirmed M278 fitment — manufacturer catalogue

LUZAR LWP 1510 lists the following M278 applications (reference fitment, not a replacement for VIN confirmation). Exact drive/body/year rows are preserved in `FITMENT_M278.csv`; grouped view is in `FITMENT_M278_SUMMARY.csv`:

| Model | Chassis/body | Years | Engine | Power |
|---|---|---:|---|---:|
| CLS | C218 | 2011–2017 | M278.922 | 408 hp |
| CLS Shooting Brake | X218 | 2012–2017 | M278.922 | 408 hp |
| E-Class sedan | W212 | 2011–2015 | M278.922 | 408 hp |
| E-Class coupe/cabriolet | C207/A207 | 2011–2016 | M278.922 | 408 hp |
| E-Class estate | S212 | 2011–2016 | M278.922 | 408 hp |
| GL-Class | X166 | 2012–2015 | M278.928 | 435 hp |
| GLE | W166/C292 | 2015–2019 | M278.928 | 435/456 hp |
| GLS | X166 | 2015–2019 | M278.928 | 456 hp |
| M/ML-Class | W166 | 2012–2015 | M278.928 | 408 hp |
| S-Class | W221/V221 | 2011–2013 | M278.932 | 435 hp |
| S-Class / CL coupe | C216 | 2011–2013 | M278.920 | 435 hp |
| S-Class | W222/V222 | 2013–2017 | M278.929 | 435/455 hp |
| S-Class Coupe | C217/A217 | 2014–2017 | M278.929 | 455 hp |
| SL | R231 | 2012–2020 | M278.927 | 435/455 hp |

The EPC example VIN `WDD2163731A029823` is a CL500 application with engine M278.920 and lists A2782001201/A2782000501 in the water pump group. It is one VIN-specific example, not a universal fitment proof.

## 5. Conditional M157 AMG branch

FEBI 1572000107 / 172281 and Saleri PA1730 aftermarket catalogues cross-reference A1572000107 and A2782001201 in a shared family. ECS Tuning lists M157 AMG fitments, with the following engine-number threshold on certain 2014 applications: **from engine # 60 060809, from 08/09/14** (source notation; date format not specified). Later applications may require vehicle-selector confirmation.

Keep M157 in a separate conditional fitment table. Do not merge it into the default M278 ad title or claim unconditional compatibility.

## 6. Cross-reference register

High-confidence aftermarket references include FEBI 172281, HEPU P1573, SALERI PA1730, LUZAR LWP 1510, TRUCKTEC 02.19.369, GEBA 13165, GK 980468, GMB 147-3090, TRISCAN 8600 23083, VAICO V30-50093-1, DOLZ M283, GRAF PA1560, METELLI 24-1560, OPTIMAL AQ-2531 and QUINTON HAZELL QCP3895, FREY 723023201, OSSCA 41378, PATRON PWP1754 and other TecDoc/Spareto equivalents. See `CROSS_REFERENCES.csv` for evidence level and caution.

Supplier-only candidates from the upload remain preserved separately: TIBAO TB-WP0160/TB-WP0154, CGA 13WTP278RA, FATHER F3545R70, SUMOMOTO SM-A2782000501, ACQ ADE-1201, ZIKMAR Z69635R, QUATTRO FRENI QF05A00176, PATRON PWP1379, STRON STP0178, INA 5381098100, etc. These are not all independently confirmed.

**Do not merge TruckTec 02.19.369 and 02.19.969.** 02.19.369 has an explicit reference list including A2782001201; 02.19.969 is separately tied to OE 2782000007 by a retailer catalogue and is a secondary family reference.

## 7. Assembly and component research

EPC water-pump group (VIN-specific):
- A2782001201 — water pump.
- A0009931202 — catch spring.
- A2782010280 — elastomer seal.
- A2782010180 and A2782010380 — metal seals.
- N000000001433 — M8x80 bolt, 4 pieces.
- N000000006376 — M7x25 bolt, 11 pieces.

Adjacent but separate assemblies: thermostat-with-housing variants A2782000415/A2782000515/A2782000715/A2782000815; thermostat O-ring A0229976445; water pump cover A2782010103; belt tensioner variants A2782000470/A2782000570; guide pulley A2782020519; turbo coolant feed-line variants A2782000800/A2782001051/A2782001951. These must not be described as included with the pump unless the exact aftermarket package confirms them.

Aftermarket kit examples:
- LUZAR LWP 1510: pump with pulley, gasket x1, O-rings x5, rubber bushings x2, clips x2, passport x1.
- FEBI 172281: pump, gasket, sealing ring; metal impeller, 6 blades. Weight is source-dependent (2.103 kg on one listing; 2.236 kg on Spareto), so it is not used as an identification criterion.
- HEPU P1573: mechanical pump with gaskets/seals, accessories and sealing plug.
- TruckTec 02.19.369: ABCP describes a metal kit with gasket, OE quality; confirm package contents on the box.
- GMB 147-3090: GMB says required hardware included; reseller catalogue specifies pulley and one metal gasket.

## 8. Technical and forum check

- A Japanese repair shop documented a W222 S550 M278 case with coolant leakage at the water-pump shaft. Access to the pump was difficult because of surrounding components; turbo coolant lines were described as brittle during disassembly. This is one repair case, not a frequency statistic.
- MBWorld discusses a timing-case cover coolant leak around the same general area. A leak near the pump does not automatically prove pump failure; localize it before selecting the part.
- A secondary M278/W222 review says a recurring pump-failure pattern is not established in its reviewed material. Therefore do not advertise this pump as a “known common defect”.
- Auxiliary electric coolant pumps are separate from this mechanical pump.

## 9. Market snapshot and listing logic

Uploaded-source ranges are retained in `MARKET_SNAPSHOT.csv`. Public marketplace search shows a large mixed-condition listing pool; it is not a recommended selling price. Do not infer the user's sale price from competitor listings. Seller price, condition, quantity, location and warranty remain null until supplied.

Two distinct listing structures are prepared: `LISTING_PAID.json` and `LISTING_FIXED.json`. Both contain SEO copy, OEM references, fitment and explicit caveats. Paid-placement and fixed-placement controls are separate.

## 10. SEO draft

**Title:** Водяной насос Mercedes-Benz A2782001201 M278 4.7 V8 — помпа системы охлаждения

**Description:** Водяной насос системы охлаждения двигателя Mercedes-Benz, OEM A2782001201. Каталожная применимость — бензиновые V8 M278 4.7 л на отдельных версиях CL/CLS/E/GL/GLE/GLS/ML/S/SL. Перед заказом обязательна сверка по VIN, коду двигателя и исходному номеру насоса. Комплектация и наличие прокладок/уплотнений зависят от производителя и артикула.

M157 AMG is kept out of the default title and description unless the engine number and VIN have been checked.

## 11. Image references

See `IMAGE_REFERENCES.md`. LUZAR images depict LWP 1510 aftermarket pump, not the exact OEM item. No image binaries were embedded because direct downloads were blocked in the working environment. Actual lot photos or usage rights are needed before public listing.

## 12. Archive compatibility

This package is intentionally flat and uses ASCII filenames. ZIP is standard ZIP32, no encryption, no multi-volume archive, no nested ZIP and no compression. `README.txt`, `COMPENDIUM.md`, `MANIFEST.json` and the CSV/JSON files are at archive root. The archive was tested with CRC and `unzip -t`. A standalone `COMPENDIUM.md` is provided outside the archive as fallback.
