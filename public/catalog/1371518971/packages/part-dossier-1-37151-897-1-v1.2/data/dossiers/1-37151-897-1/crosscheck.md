# Crosscheck — Isuzu 1-37151-897-1 v1.2

**Dossier ID:** `8a78690d-9160-4c73-b9ef-76caf61ae77d`  
**Build ID:** `f4854491-2cbf-4d99-b47e-0367c3e8aee6`  
**Generated UTC:** `2026-12-08T01:57:36Z`  
**Research status:** `complete_with_gaps`  
**Operator approval:** `partial_confirmation_received`  
**Package status:** `draft`

## Содержательные проверки

| Проверка | Статус | Основание |
|---|---|---|
| Исходный номер сохранён буквально | PASS | data.json / compendium.md |
| Точная каталожная категория | PASS WITH LIMIT | SRC-001 — сторонний каталог, не OEM/EPC |
| `897-0` ↔ `897-1` | PASS — OPERATOR CONFIRMED | SRC-024 / OP-001 |
| Кросс отделён от официальной supersession | PASS | `cross_numbers` заполнен; `supersessions` пуст |
| FRR 550 1997 / 6HH1 STD / MBJ6T перенесён | PASS WITH LIMIT | SRC-022 + SRC-024; перенос одобрен Оператором |
| Применимость подтверждена независимой EPC-строкой | WARN | Не получена |
| Применимость ограничена только указанной конфигурацией | PASS | application-matrix.csv |
| Другие модели/годы/двигатели не добавлены | PASS | data.json / SEO |
| Технические размеры и комплектность | WARN | Не установлены |
| Общий Isuzu workshop manual | PASS WITH LIMIT | SRC-023; только технический контекст |
| RU Community Frequency | PASS WITH LIMIT | Not rankable; нет статистической выборки |
| Supplier presence | PASS | QWERTY / Zzap / EXIST; без цен |
| Pricing excluded | PASS | commercial_data_policy |
| Точное фото с маркировкой 8971 | WARN | Не найдено |
| Фото 8970 используется как cross-reference | PASS WITH LIMIT | SRC-022 + SRC-024 |
| Source registry | PASS | 24 источника |
| Provenance | PASS | CLM-001–CLM-016; CLM-013 исторический и superseded |
| JSON / Schema / JSONL / YAML | PASS | Валидация сборки |
| PDF | PASS | Содержимое v1.2, локальные generic assets |
| Manifest / SHA-256 | PASS | Проверка фактических байтов |
| ZIP CRC / controlled extraction | PASS | После сборки |

## Важные ограничения

1. Кросс `897-0` ↔ `897-1` подтверждён Оператором, но не является независимо полученной официальной Isuzu supersession-записью.
2. FRR 550 / 1997 / 6HH1 STD / MBJ6T перенесён с карточки 8970 по подтверждённому кроссу; это не независимая EPC/MD/VIN строка.
3. Нельзя распространять применимость на другие конфигурации.
4. Точные размеры, положение, секционность и комплектность исходного вала не установлены.
5. RU Community Frequency не ранжируется.
6. Ценовые поля исходной выгрузки исключены.
7. Фото SRC-022 — карточка бывшей в употреблении детали 8970; не выдавать его за фото физически промаркированной 8971 детали.

## Критерий выпуска

Архив технически проверен. Пакет остаётся `draft`, поскольку официальный EPC/MD/VIN-контур и физическая идентификация не закрыты.
