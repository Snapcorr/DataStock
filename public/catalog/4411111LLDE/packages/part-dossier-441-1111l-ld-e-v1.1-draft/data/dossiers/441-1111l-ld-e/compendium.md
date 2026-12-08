# PART-DOSSIER — DEPO 441-1111L-LD-E
**Версия 1.1 | DRAFT | 08.12.2026**  
**Dossier ID:** `f2f8d1a7-7f9e-4db1-8b6c-4411111c0001`

## Change log v1.0 → v1.1
- Структура синхронизирована с парным досье `441-1111R-LD-E`.
- OEM разделён на базовый OE, точные supplier variants и широкое семейство TYC.
- AN/AL/AM/AJ привязаны к VALEO/BOSCH/SATURNUS/HELLA только в рамках VAG-каталога 1998 VIN-range и right-hand traffic.
- Добавлены supplier analytics, 40 строк применимости, CSV-таблицы, source registry, provenance, deviations и checksums.
- Предыдущая версия v1.0 сохранена в `source-extracts/`.

## 01 / Паспорт позиции
- Артикул: `441-1111L-LD-E`; DEPO; левая основная галогенная фара VW Golf III.
- H4/P43t, W5W габарит, ECE.
- Без ламп и без электромотора корректора.
- Масса исходной выгрузки 2 200 г; упаковка 273×158×145 мм.
- Парная правая фара: `441-1111R-LD-E`.

### Сверка пары
| Поле | Левая | Правая |
|---|---|---|
| SKU | 441-1111L-LD-E | 441-1111R-LD-E |
| Base OE | 1H6941017 | 1H6941018 |
| Тип | H4/P43t | H4/P43t |
| Комплектность | Без лампы/мотора | Без лампы/мотора |
| Масса исходного источника | 2 200 г | 2 900 г |
| Упаковка | 273×158×145 мм | 273×158×145 мм |

Разница массы 700 г не нормализуется автоматически: проверить физические детали и коробки.

## 02 / OEM
- Базовый OE DEPO: **1H6941017**.
- Exact-SKU OE ссылки: **1H6941017AL / AM / AN / R**.
- VAG 1998 VIN-range, right-hand traffic: **AN=VALEO, AL=BOSCH, AM=SATURNUS, AJ=HELLA**.
- Valeo catalogue: **085740 / 1H6941017AN**.
- TYC H4 family: `1H6941017`, `F`, `J`, `E`, `R`, `Q`, `AA`, `AJ`, `AL`, `T`, `AM`, `AN`.
- `1H6941017AK` в VAG 1998 VIN catalogue — left HELLA для левостороннего движения.
- `1H6941017B/L/AC/AF` — отдельная H1/H1 twin-headlamp family.

Суффиксы AN/AL/AM/AJ — supplier variants для конкретного VIN-range, не универсальная цепочка supersession. Для машины сверять VIN, рынок, traffic-side, маркировку старой фары.

## 03 / Aftermarket cross-reference
- ALKAR — `2701125` (Exact-SKU catalogue cross).
- ALKAR — `2761128` (Additional TecDoc cross).
- BOSCH — `0 301 034 103` (Exact-SKU catalogue cross).
- BOSCH — `0 301 034 113` (TYC/aggregator cross).
- DIEDERICHS — `2212085` (Exact-SKU catalogue cross).
- DJ AUTO — `HVW704-1L00E1` (Exact-SKU catalogue cross).
- JOHNS — `953809` (Exact-SKU catalogue cross).
- KLOKKERHOLM — `95220123A1` (Exact-SKU catalogue cross).
- KLOKKERHOLM — `95220129 / 95220131` (Secondary cross; verify).
- LUCAS / ELTA — `LWB957` (Exact-SKU catalogue cross).
- MCS — `327000264` (Exact-SKU catalogue cross).
- PRASCO — `VG0324604 / VW0324604` (Exact-SKU catalogue cross).
- SCHLIECKMANN — `50451101` (Exact-SKU catalogue cross).
- TYC — `20-3472-05-2` (Primary aftermarket H4 cross).
- TYC — `20-3472-05-2B` (Alternate TYC reference).
- VAN WEZEL — `5880947 / 5880947S / 5880947V` (Exact/secondary cross).
- HELLA — `1AJ 007 235-231` (Hella application; high-trim caveat).
- VALEO — `085740` (Original supplier code linked to 1H6941017AN).
- MAGNETI MARELLI — `710301034103 / 710301034113 / 714098196071 / LPE512` (Secondary TecDoc cross).
- EUROLITES LEART — `24.451.500` (Secondary cross).
- HERTH+BUSS — `80 658 122` (Secondary cross).
- NOR — `95222027` (Secondary cross).
- DPA — `89410197602` (Lower-confidence aggregator cross).

VALEO 085740 — original supplier code, not a glass component. HELLA 1AJ 007 235-231 — separate H4 competitor lamp; its application excludes GTI/16V/VR6 in the cited catalogue row.

## 04 / OEM EPC — отдельные компоненты
- VAG `1H0941295E` — Headlamp range-control motor; 1998 VIN-range EPC.
- VALEO `087538` — Range-control motor; Separate service item.
- HELLA `6NM 007 282-211` — Range-control actuator; Separate service item.
- TYC `20-5443-WA-1` — Wiring adapter; Not confirmed in DEPO carton.
- VAG `1H0971671` — Wiring adapter OE; Check physical connector.
- VAG `N 017 7632` — H4 bulb; Not included.
- VAG `N 017 7532` — W5W position bulb; Not included.
- VAG `1H6941607A` — Protective cap; Separate.
- VAG `1H6941607B / 357941607` — Protective cap variants; Separate.
- VAG `7M0941953 / 7M0941953A` — Bulb carrier / position-lamp socket; Separate.
- VAG `411941669` — Bulb socket; Check application.
- VAG `1H6941141` — Adjusting screw; Separate.
- VAG `357941160 / 1H6941160 / 1H6941160A` — Bulb retaining springs; Separate.
- VAG `443941323` — O-ring; Separate.
- VAG `N 013 8882; N 011 6733; N 011 6735` — Screws and washers; Separate.
- VAG `111971939B` — Watertight connector; Separate.

EPC parts are service components, not a DEPO carton BOM. DEPO exact SKU is supplied without bulb and levelling motor.

## 05 / Стекла — отдельные позиции
- NTP `VW0310209L` — Left H4 headlamp glass; Not a complete lamp.
- SDS Exclusive `AOV00026XXX` — Left headlamp glass; Not a complete lamp.
- SDS Exclusive `AOV00024XXX` — Left transparent headlamp glass; Not a complete lamp.
- Astera `BR37412063L` — Left transparent headlamp glass; Not a complete lamp.
- Astera `BR3741ASR2063L` — Left single-bulb headlamp glass; Not a complete lamp.
- SDS Exclusive `AOV00028XXX` — Right-side headlamp glass; Wrong side; excluded.

Do not list glass-only items as complete headlamp analogues. Right-side SDS `AOV00028XXX` excluded.

## 06 / Применимость
40 source rows are preserved in `tables/fitment.csv`. Body ranges: Golf III Hatchback 1H1/1W1 (1991–1997), Variant 1H5 (1993–1999), Cabriolet 1E7 (1993–1998). Cabriolet and GT/GTI/VR6 rows are conditional because H4/H1 configuration may vary. VIN and physical old-lamp inspection required.

## 07 / Connector and installation
TYC lists adapter `20-5443-WA-1` / OE `1H0971671` for early vehicles until 01/1993. Connector shape differs among catalogue versions; compare the actual old connector. Levelling motor is not included. Check mounting, stroke and connector before transfer. After installation, adjust beam on a headlamp tester.

## 08 / Commercial snapshot 07.12.2026
- QWERTY DEPO: 13 lines; 4 550–43 700 ₽; median 11 250 ₽. Main cluster: 4 550–7 850 ₽ (6 lines), median 7 050 ₽.
- QWERTY VAG `1H6941017AN`: 17 lines; 6 950–41 800 ₽; median 8 700 ₽. 14 lines fall in 6 950–9 400 ₽.
- Zzap: 9 platform rows; 5 clearly described complete lamps 3 780–4 644 ₽, median 4 254 ₽. Four generic/reflector rows excluded.
- EXIST: DEPO from 9 522 ₽; VAG AN from 10 378 ₽.
- Yandex Market indexed listing from 3 950 ₽; 9 offers, recheck.

All prices/stock/delivery are a snapshot, not live quotes.

## 09 / Forum check
No detailed owner review for exact SKU found. VWTS FAQ discusses actuator connector changes around 1991–1994 and a separate three-contact levelling motor. Community evidence only, not a factory bulletin.

## 10 / SEO
**Title:** Фара левая VW Golf 3 DEPO 441-1111L-LD-E H4

**Description:** Левая основная галогенная фара DEPO 441-1111L-LD-E для VW Golf III. H4/P43t, ECE. Без ламп и мотора корректора. Base OE 1H6941017; supplier variants for 1998 VIN-range: AN/VALEO, AL/BOSCH, AM/SATURNUS, AJ/HELLA. Подбор по VIN и старой фаре.

## 11 / Images
Four external image references are listed in `tables/image-references.csv`. They are catalogue or used-condition references, not user's stock photos. No local binaries or commercial rights clearance.

## 12 / Status
`validated_with_warnings`; operator approval pending. Do not publish without VIN/old-lamp check, physical brand/MPN inspection, connector verification and actual stock photos.
