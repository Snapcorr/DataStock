# Crosscheck — 28231-2F700

**Dossier ID:** `ff6bcae5-dcae-47b8-ac8b-bf84cb0fcb6a`  
**Build ID:** `92f5b825-591b-47cc-943a-9ec1853a3597`  
**Research status:** `complete_with_gaps`  
**Operator approval:** `pending`  
**Package status:** `draft`

## Проверки содержания

| Проверка | Статус | Основание |
|---|---|---|
| Исходный OEM номер сохранён буквально | PASS | `data.json`, `compendium.md`, `meta.yaml` |
| Aftermarket SKU отделён от OEM | PASS | `282312F700N` не записан как форматный вариант OEM |
| OEM 2F700 и 2F701 разведены | PASS | PartSouq показывает конфигурационные записи; supersession не заявлен |
| Garrett 796017 и 784114 разведены | PASS | Garrett official list: 796017-5008S / GTB1752VKL и 784114-5003S / GTB1752VLK |
| 2F000/2F001 классифицированы | PASS | Отдельная полная турбина 784114 family, не CHRA-only |
| BTS T917217 классифицирован | PASS | Remanufactured product, не новый NOMPARTS |
| Santa Fe DM exact application | PASS | 2F700 2WD Auto6 Euro5; 2F701 4WD отдельной строкой |
| ix35/Tucson/Sportage QL | WARN | Aftermarket/Garrett/BTS cross; VIN and tag required |
| Sorento XM | WARN | Seller claims only; no exact OEM/Garrett/BTS fitment record |
| Sportage III SL | WARN | Separate 784114 family exists; exact 2F700 not confirmed |
| Tucson/Sportage 136 hp Euro 6 | PASS/WARN | Separate BV40 / 28231-2F670 family identified; excluded from 2F700 |
| Tucson/Sportage 185 hp | WARN | BTS T917217 reman / Garrett cross only; VIN/EPC required |
| Cooling method | WARN | EPC water hose + Diesel-OK oil/water vs RIVTRON 2F700 oil-only |
| Actuator connector/pin count | WARN | 4 contacts are supplier claim; OEM drawing/physical unit not checked |
| Flange geometry | WARN | 3+3 and intake/EGR details are supplier claim only |
| Exact dimensions and wheel data | WARN | Not found |
| Community frequency | WARN | No exact-number user discussions; category signals only |
| Russian market presence | PASS | Drom 63 / FarPost 62 mixed offers; supply-only |
| Search volume metrics | WARN | Wordstat/Trends series not obtained |
| Exact product photo local | WARN | External image found; not locally embedded |
| Vehicle previews local | WARN | External references only; not locally embedded |
| Source IDs resolve | PASS | `sources.json` |
| Provenance claims linked | PASS | `provenance.json` |
| JSON / Schema / JSONL / YAML | PASS | `checksums/validation-report.json` |
| PDF with searchable full dossier | PASS | Full compendium rendered into `pdf/28231-2f700.pdf` |
| Manifest and SHA-256 | PASS | Checked after build |
| ZIP CRC and controlled extraction | PASS | Checked after temporary archive build |

## Ключевые содержательные коррекции относительно предыдущей рабочей карточки

1. `28231-2F000 / 2F001` — отдельные номера полной турбины семейства 784114, а не просто номера картриджа.
2. `GTB1752VKL` и `GTB1752VLK` разведены по официальному Garrett list: 796017-5008S и 784114-5003S соответственно.
3. `BTS T917217` обозначен как reman; его application list не включает Sorento XM и Sportage III.
4. Sorento XM и Sportage III оставлены условными/неподтверждёнными для 2F700, несмотря на общие supplier claims.
5. Santa Fe DM 2WD/4WD разделены по OEM 2F700/2F701.
6. Охлаждение и исполнение актуатора не объявлены закрытыми: источники противоречат друг другу.
7. Форумные темы и видео учитываются как D4HA turbo-system signals, но не как подтверждение установки 2F700.
8. Выявлена отдельная BV40 / 28231-2F670 ветка для Tucson/Sportage 136 hp Euro 6; 28235-2F700 в этой ветке — актуатор, а не турбина. Каталог BTS T917217 включает эти 136 hp строки, поэтому его broad application table нельзя применять без сверки OEM и турбо-таблички.

## Ограничения

- Поставщицкие кроссы не равны заводской supersession.
- Каталоги reman не подтверждают автоматически применимость нового NOMPARTS экземпляра.
- Количество объявлений не равно продажам.
- Отсутствие точного результата в индексируемом поиске не доказывает отсутствие предложений.
- Пакет `draft` до решения Оператора.
