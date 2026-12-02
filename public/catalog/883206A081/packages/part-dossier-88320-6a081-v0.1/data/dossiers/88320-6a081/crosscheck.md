# Crosscheck — Research → Product Master → PDF/JSON

| Item | Research record | Product Master | Status |
|---|---|---|---|
| OEM 88320-6A081 | `number-matrix.csv`, SRC-001/002 | Included as primary OEM | PASS |
| Previous OEM 88320-6A080 | `number-matrix.csv`, SRC-001/003 | Restricted as previous number | PASS |
| DENSO DCP50076 | SRC-003 | Included as catalog cross-reference | PASS |
| DENSO DCP50085 | SRC-003 | Explicitly not unconditional 6A081 cross | PASS |
| 88410-35400 | Component, not full compressor | Excluded from compressor cross list | PASS |
| Eight model codes | `application-matrix.csv` | Fitment generalized only with VIN caveat | PARTIAL |
| Forum claims | Not enough post-level source evidence | Not asserted as verified | PASS (safe exclusion) |
| SEO volumes | Not obtained | `null`; terms marked analyst_seed | PASS (honest gap) |
| Assets | Four operator-provided files | Product Master uses only validated textual facts | PASS |
| Research status | Incomplete | Draft/unapproved | PASS |

## Technical conflict register (internal)
1. Historical DENSO cross-reference grouping for 88320-6A080/6A081 differs by catalog edition. The 2021 Application Tables split DCP50076 ↔ 6A081 and DCP50085 ↔ 6A080.
2. Early catalog records can display 88320-6A081 with a parent/previous number 88320-6A080 and historical dates. Do not convert these records into a blanket early fitment claim.
3. The eight model codes supplied by the operator are not all individually confirmed by exact EPC records in this build.

## Packaging status
Structural JSON/JSONL/YAML/image/PDF/ZIP tests are run during build. Research status remains `incomplete`; operator approval remains `pending`. A technically readable archive is not evidence that research is complete.
