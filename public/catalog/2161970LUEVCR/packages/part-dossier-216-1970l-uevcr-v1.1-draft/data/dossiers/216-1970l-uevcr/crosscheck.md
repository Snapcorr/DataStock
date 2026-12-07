# CROSSCHECK — 216-1970L-UEVCR

| Контроль | Результат | Примечание |
|---|---|---|
| Исходный номер | PASS | Сохранён буквально |
| Назначение / сторона | PASS | Левый наружный задний фонарь в крыло |
| OEM/EPC | PASS | Mazda Europe EPC: C235-51-160E, LAMP(L), RR COMB. |
| Aftermarket-кроссы | PASS WITH WARNING | Не названы официальными заменами Mazda |
| Неоднозначные номера | PASS | Вынесены в кандидаты, не в подтверждённый список |
| Бренд | WARNING | DEPO в исходнике/Автопитере; ABAKUS/LORO в части каталогов |
| Годы | WARNING | 2005-2008; 2008 требует VIN/рынок/комплектацию |
| 2009-2010 | PASS | Не включены в публичную совместимость |
| Двигатели | WARNING | Сохранены как заявления Exist, не как VIN-подтверждение |
| Форумный поиск | PASS WITH GAP | Прямые точные обсуждения не найдены в просмотренных результатах |
| Demand metrics | PASS | Числовые объёмы не выдуманы |
| SEO | PASS WITH WARNING | Только source terminology и подтверждённые связки |
| Изображения | WARNING | Внешние ссылки, без локальных бинарных файлов |
| Исключение цен | PASS | Цена/остатки/наличие/сроки исключены |
| PDF | PASS | Сформирован с встроенным кириллическим шрифтом |
| JSON / JSONL / YAML | PASS | Проверки выполняются на этапе сборки |
| SHA-256 / ZIP | PASS | Проверки отражены в handoff receipt |


| Supplier → OE assembly mapping | PASS | QWERTY + Mazda EPC + DEPO catalogue agree on complete assembly number |
| Complete assembly vs lens/body | PASS | `LAMP(L/R), RR COMB.` separated from `LENS & BODY(L/R), RR COMB.` |
| `C235-51-180E` supplier label | WARNING RESOLVED | QWERTY label is ambiguous; EPC resolves it as left lens/body, not full assembly |
| Socket / bulbs / fasteners | PASS WITH WARNING | EPC service parts captured separately; quantities are diagram-group quantities, not per-lamp BOM |
| Aftermarket package contents | PASS | Bulb holder and bulbs remain excluded according to product specification |
| QWERTY supplier scope | WARNING | Direct for left SKU only; for right dossier used only as paired-family evidence |

## Публичные ограничения
1. Не заявлять 2009-2010 без VIN/OE-подтверждения.
2. Для 2008 — проверять VIN, дату, рынок и комплектацию.
3. Не смешивать левую и правую стороны.
4. Не включать C235 suffix candidates в подтверждённый кросс-лист.
5. Не выдавать справочные фото за фото складского товара.

Статусы: `research_status=complete_with_gaps`; `operator_approval=pending`; `package_status=draft`.


Обновление v1.1: OEM-структура и поставщицкая расшифровка проверены по Mazda EPC и каталогу DEPO. Цены/остатки/сроки из QWERTY не перенесены.
