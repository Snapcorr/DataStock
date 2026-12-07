# CROSSCHECK — 216-1970R-UEVCR

| Контроль | Результат | Примечание |
|---|---|---|
| Исходный номер | PASS | Сохранён буквально |
| Сторона / назначение | PASS | Правый наружный задний фонарь в крыло |
| OEM/EPC | PASS | Mazda EPC: C235-51-150E, LAMP(R), RR COMB. |
| DEPO catalogue mapping | PASS | 216-1970-UEVCR: R:C235-51-150E |
| Aftermarket-кроссы | PASS WITH WARNING | Не названы официальными заменами Mazda |
| Неоднозначные OE-семейства | PASS | Вынесены отдельно; не включены в подтверждённый кросс-лист |
| Бренд | WARNING | DEPO в исходнике/DEPO catalogue; ABAKUS/LORO в части каталогов |
| Годы | WARNING | Общий диапазон 2005-2010 конфликтует с part-specific limit to 2008 и cutoff 08/2007 |
| 2008 | WARNING | VIN/date/market/trim/bezel/OE required |
| 2009-2010 | PASS | Не включены в публичную совместимость |
| Двигатели | WARNING | Сохранены как заявления Exist, не как VIN-подтверждение |
| Форумный поиск | PASS WITH GAP | Общие темы демонтажа найдены; exact SKU thread не найден |
| Demand metrics | PASS | Числовые объёмы не выдуманы |
| SEO | PASS WITH WARNING | Использует подтверждённые номера и ограниченный диапазон |
| Изображения | WARNING | Точная внешняя product image URL и vehicle preview; локальных бинарных файлов нет |
| Исключение цен | PASS | Цена/остатки/наличие/сроки/offer count исключены |
| PDF | PASS | Кириллический шрифт встроен |
| JSON / JSONL / YAML | PASS | Проверки выполняются на этапе сборки |
| SHA-256 / ZIP | PASS | Проверки отражены в handoff receipt |


| Supplier → OE assembly mapping | PASS | QWERTY + Mazda EPC + DEPO catalogue agree on complete assembly number |
| Complete assembly vs lens/body | PASS | `LAMP(L/R), RR COMB.` separated from `LENS & BODY(L/R), RR COMB.` |
| `C235-51-180E` supplier label | WARNING RESOLVED | QWERTY label is ambiguous; EPC resolves it as left lens/body, not full assembly |
| Socket / bulbs / fasteners | PASS WITH WARNING | EPC service parts captured separately; quantities are diagram-group quantities, not per-lamp BOM |
| Aftermarket package contents | PASS | Bulb holder and bulbs remain excluded according to product specification |
| QWERTY supplier scope | WARNING | Direct for left SKU only; for right dossier used only as paired-family evidence |

## Публичные ограничения
1. Не смешивать правую и левую сторону.
2. Не заявлять 2009-2010 без VIN/OE-подтверждения.
3. Для 2008 — проверять VIN, дату, рынок, окантовку и комплектацию.
4. Не включать C247, CE50/CE51, C291/C317 и CC43/CD01 в подтверждённые аналоги.
5. Не выдавать справочные фото за фото складского товара.
6. Не объединять EAN без физической маркировки.

Статусы: `research_status=complete_with_gaps`; `operator_approval=pending`; `package_status=draft`.


Обновление v1.1: OEM-структура и поставщицкая расшифровка проверены по Mazda EPC и каталогу DEPO. Цены/остатки/сроки из QWERTY не перенесены.
