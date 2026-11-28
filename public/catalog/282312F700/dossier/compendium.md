# Исследовательское досье — NOMPARTS 28231-2F700

**Dossier ID:** `ff6bcae5-dcae-47b8-ac8b-bf84cb0fcb6a`  
**Build ID:** `92f5b825-591b-47cc-943a-9ec1853a3597`  
**Исходный номер:** `28231-2F700`  
**Номер NOMPARTS:** `282312F700N`  
**Версия досье:** `1.0`  
**Дата фиксации:** `2026-11-28`  
**Research status:** `complete_with_gaps`  
**Operator approval:** `pending`  
**Package status:** `draft`

---

## 1. Краткий результат

Исследуемая позиция — турбокомпрессор NOMPARTS с товарным артикулом `282312F700N`, заявленный продавцом как турбина Hyundai/Kia для двигателя D4HA 2.0 CRDi. Основной OEM reference — `28231-2F700`. В каталогах также встречается связанный OEM-номер `28231-2F701`, но официальная последовательность замены `2F700 → 2F701` не установлена. Номера следует рассматривать как отдельные исполнения до проверки VIN и маркировки старого агрегата. [SRC-001] [SRC-002] [SRC-008]

**Главный подтверждённый случай:** Hyundai Santa Fe III (DM/DMA), двигатель 2.0 R, автоматическая 6-ступенчатая трансмиссия, Euro 5: PartSouq показывает `28231-2F700` для 2WD и отдельный `28231-2F701` для 4WD. Это не позволяет автоматически распространить 2F700 на все Santa Fe DM. [SRC-001] [SRC-002]

**Основной Garrett reference:** `796017-5008S`, модель Garrett `GTB1752VKL`, указана в официальном перечне Garrett для Hyundai Santa Fe, ix35 и Tucson 2.0 CRDi. В том же перечне отдельно указана `784114-5003S / GTB1752VLK` для ix35 2.0 CRDi и `796017-9008S` как Original Reman для Sportage. Это разные строки и разные номера; `GTB1752VKL` и `GTB1752VLK` нельзя считать взаимозаменяемыми только по сходству написания. [SRC-005]

**Критические ограничения:**
- `28231-2F000 / 2F001` относятся к отдельному семейству Garrett `784114` / `GTB1752VK`; прежнее обозначение этих номеров как просто картриджных номеров было ошибочным. Это номера полной турбины в ряде каталогов. [SRC-005] [SRC-012] [SRC-013]
- `BTS T917217` — восстановленный турбокомпрессор, а не новый NOMPARTS. Его каталог применимости перечисляет ix35 LM, Santa Fe DM/DMA, Tucson TL/TLE и Sportage QL/QLE; Sorento XM в этой карточке не указан. [SRC-006]
- Для охлаждения есть конфликт: OEM-каталог показывает водяной патрубок в схеме 2F700; Diesel-OK описывает масляное и водяное охлаждение; RIVTRON для 2F700 пишет только oil-cooled, а для 2F701 — water and oil cooled. Итоговое исполнение охлаждения конкретной поставки NOMPARTS не подтверждено физическим осмотром. [SRC-002] [SRC-009] [SRC-010] [SRC-011]
- Указание продавца на 4-контактный электромеханический актуатор не подтверждено заводским чертежом именно этой поставки. Номер актуатора, разъём и калибровка должны проверяться отдельно. [SRC-009] [SRC-013] [SRC-014]
- В русскоязычных обсуждениях найдены случаи проблем с наддувом/актуатором на D4HA, но прямых упоминаний номера `28231-2F700` в найденных пользовательских темах нет. [SRC-015] [SRC-016] [SRC-017] [SRC-018]

**Итоговая позиция:** технически подтверждённый базовый якорь — Santa Fe DM 2.0 R 2WD Euro 5 с OEM `28231-2F700`. ix35, Tucson TL и Sportage QL — условные применения по Garrett/BTS-кроссам, требующие сверки номера на старой турбине и VIN. Sorento XM и Sportage III нельзя публиковать как безусловно подтверждённые применения только на основании общих страниц продавцов.

## 2. Идентификация номера

| Поле | Значение | Статус |
|---|---|---|
| Категория | Exhaust turbocharger / турбокомпрессор | Подтверждено каталогами |
| Бренд автомобиля / OE | Hyundai / Kia | OEM reference |
| Производитель исследуемой aftermarket-позиции | NOMPARTS | Указан в карточке поставщика |
| Артикул NOMPARTS | `282312F700N` | Карточка DVS |
| Основной OEM reference | `28231-2F700` | Подтверждён PartSouq |
| Связанный OEM reference | `28231-2F701` | Отдельная OEM-позиция; не доказана официальная замена |
| Двигатель | D4HA / R 2.0 CRDi | Для применений, подтверждаемых источниками |
| Объём | 1995 см³ / 2.0 л | Garrett/BTS/DVS каталоги |
| Тип наддува | VGT, изменяемая геометрия | Diesel-OK и EPC-контекст |
| Управление | Электромеханический актуатор | Поставщик; исполнение разъёма требует проверки |

**Важное разграничение:** `28231-2F700` — OEM-номер, а `282312F700N` — артикул aftermarket-продукта NOMPARTS. Это не оригинальная турбина Hyundai/Kia только потому, что на карточке указан OEM reference. Продавец заявляет комплектность с актуатором; физическая комплектность конкретного экземпляра проверяется по фото/осмотру. [SRC-008] [SRC-009]

### 2.1. Форматы номера

- `28231-2F700` — исходное написание OEM.
- `282312F700` — та же последовательность без разделителей.
- `28231 2F700` — поисковая форма с пробелом.
- `282312F700N` — отдельный артикул NOMPARTS, не форматная запись OEM.
- `28231-2F701` / `282312F701` — отдельный связанный OEM-номер, не форматная запись 2F700.

### 2.2. Идентификационный вывод

В объявлении и в структурированных данных нельзя заменять OEM `28231-2F700` на артикул `282312F700N` или наоборот. Оба значения нужны, но относятся к разным уровням номенклатуры: OE и aftermarket manufacturer SKU.

## 3. OEM/EPC и заводская номенклатура

### 3.1. Hyundai Santa Fe III DM/DMA

Каталог PartSouq для Santa Fe 2012–2015 показывает отдельные номера по конфигурации:
- `28231-2F700` — двигатель 2000 CC-R, автомат 6-speed, 2WD, VGT regular engine, DOM Euro 5.
- `28231-2F701` — двигатель 2000 CC-R, автомат 6-speed, 4WD, VGT regular engine, DOM Euro 5.
- `28231-2F750` — 2200 CC-R, отдельная конфигурация 2.2 R. [SRC-001]

В индивидуальной записи Santa Fe 07.02.2013 номер `282312F700` указан как TURBOCHARGER. В той же схеме перечислены `282402F700` (маслоподающая трубка), `256602F000` (водяной патрубок турбокомпрессора, вход) и `282422A000` (прокладка сливной линии масла). Это подтверждает наличие связанных водяных/масляных компонентов в EPC-схеме, но само по себе не раскрывает полный внутренний контур охлаждения турбины. [SRC-002]

### 3.2. Kia Sportage III

В конкретных каталоговых записях Sportage 2014 встречается `28231-2F701` как для 2WD, так и для 4WD, в зависимости от выбранной vehicle record. Это не доказывает универсальную применимость `2F701` ко всем Sportage III. Для другого поколения/рынка/производственной даты может встречаться иное исполнение. [SRC-003] [SRC-004]

### 3.3. Заводская замена

В проверенных источниках не обнаружена заводская цепочка supersession вида `28231-2F700 → 28231-2F701` или обратная. Каталоги показывают оба номера в качестве OE references для одной восстановленной aftermarket-позиции BTS, а также в карточках поставщиков. Это не является доказательством официальной замены Hyundai/Kia. [SRC-001] [SRC-006] [SRC-010] [SRC-011]

## 4. Кросс-номера и замены

### 4.1. Номера, связанные с исследуемым семейством

| Номер | Классификация | Основание | Ограничение |
|---|---|---|---|
| `28231-2F700` | Основной OE | PartSouq | Конфигурационно-зависимый |
| `28231-2F701` | Связанный OE | PartSouq / BTS / supplier catalogs | Не доказана официальная замена 2F700 |
| `796017-5008S` | Garrett new reference | Garrett official list | GTB1752VKL; проверить конкретную табличку |
| `796017-9008S` | Garrett Original Reman | Garrett official list, Sportage | Восстановленное исполнение, не новая 5008S |
| `796017-0002/-0003/-0007/-0008` | Семейные/каталожные ссылки | BTS reference list | Не подтверждать взаимозаменяемость каждого суффикса отдельно |
| `796017-5002S/-5003S/-5007S` | Семейные/каталожные ссылки | BTS reference list | Нужна проверка по Garrett ID и OEM |
| `BTS T917217` | Aftermarket reman | K MOTORSHOP | Восстановленная турбина |
| `BE TURBO 131308` | Aftermarket cross | BTS reference list | Не OEM; состояние/комплектность уточнять |
| `SCHLÜTTER 172-03617` | Aftermarket cross | BTS reference list | Не OEM |
| `FEBI 186923` | Aftermarket cross | BTS reference list | Не OEM |
| `MOTAIR 337197` | Aftermarket cross | BTS reference list | Не OEM |
| `BMTS 40009631` | Aftermarket cross | BTS reference list | Не OEM |
| `TURBO-MOT 680313` | Aftermarket cross | BTS reference list | Не OEM |

[SRC-005] [SRC-006]

### 4.2. Отдельное семейство 784114 — не прямой кросс 796017

Garrett отдельно указывает:
- `784114-5003S` — `GTB1752VLK`, ix35 2.0 CRDi, new.
- `784114-9003S` — `GTB1752VK`, ix35 2.0 CRDi, Original Reman.
- `796017-5008S` — `GTB1752VKL`, Santa Fe / ix35 / Tucson 2.0 CRDi, new.
- `796017-9008S` — `GTB1752VKL`, Sportage 2.0, Original Reman. [SRC-005]

Следовательно, `GTB1752VKL` и `GTB1752VLK` — не просто варианты перестановки букв, которые можно считать одним обозначением. В перечне Garrett они привязаны к разным заводским номерам: 796017 и 784114.

Каталоги RIVTRON иногда объединяют оба написания на одной странице и приводят перекрёстные OE-номера. Эти записи фиксируются как противоречивые aftermarket-данные, а не как основание для прямой замены. [SRC-010] [SRC-011] [SRC-012]

### 4.3. Номера, которые нельзя подставлять вместо 2F700

- `28231-2F000 / 28231-2F001` — отдельные OE-номера семейства Garrett `784114`, GTB1752VK/GTB1751VK. Это номера полной турбины в каталогах, а не просто номера картриджа. [SRC-012] [SRC-013] [SRC-014]
- `28231-2F750` — отдельное исполнение для 2.2 R; не кросс D4HA 2.0. [SRC-001]
- `28231-2F770` — отдельная запись для иной конфигурации 2.0 R/Euro 6; не включать в кроссы 2F700 без VIN/EPC. [SRC-001]
- `28235-2F250` — номер актуатора в некоторых каталогах, а не номер полной турбины.
- `282132F700` — тяга актуатора (ROD-ACTUATOR) в EPC, а не турбокомпрессор. [SRC-003] [SRC-004]
- `796027-5002` — встречался в прежней карточке продавца, но независимое подтверждение не получено; исключён из прямых кроссов.

### 4.4. Supersession

Подтверждённая официальная последовательность замен не установлена. В `data.json` массив `supersessions` оставлен пустым. Связанные номера хранятся в `cross_numbers` с ограничениями и не превращаются в утверждение «заменяет».

## 5. Техническая идентификация и параметры

### 5.1. Подтверждаемый технический профиль

| Параметр | Данные | Статус |
|---|---|---|
| Тип | Турбокомпрессор выхлопных газов | Подтверждено |
| Геометрия | VGT / изменяемая геометрия | Каталог поставщика |
| Двигатель | Hyundai/Kia R-engine D4HA | Подтверждено для соответствующих применений |
| Объём | 1995 см³ / 2.0 л | Каталоги |
| Мощность | 110–136 кВт / 150–185 hp в широких aftermarket-кроссах | Не переносить на каждую конфигурацию |
| Garrett family | 796017-5008S / GTB1752VKL | Manufacturer application list |
| Управление | Электромеханический актуатор | Поставщик; сверить физически |
| Контакты актуатора | 4 контакта по Diesel-OK | Не подтверждено OEM-чертежом |
| Охлаждение | Масло + вода / только масло — противоречие источников | Не закрыто |
| Выпускные фланцы | 3+3 болта по Diesel-OK | Поставщик; измерить |
| Впуск | 2 резиновых патрубка + фланец EGR на 2 болта по Diesel-OK | Поставщик; измерить |
| Диаметр колёс, A/R, длина корпуса | Не установлены | Не найдены в проверенных источниках |

[SRC-005] [SRC-009] [SRC-010] [SRC-011]

### 5.2. Конфликт охлаждения

В доступных данных три разных формулировки:
1. PartSouq EPC для Santa Fe 2F700 включает водяной патрубок турбокомпрессора на входе. [SRC-002]
2. Diesel-OK указывает масляное двухстороннее и водяное одностороннее охлаждение. [SRC-009]
3. RIVTRON на странице 2F700 пишет `Oil Cooled`, а на странице 2F701 — `Water and Oil Cooled`. [SRC-010] [SRC-011]

Вывод: нельзя без осмотра конкретного корпуса NOMPARTS объявить систему охлаждения только масляной или безусловно одинаковой для 2F700 и 2F701. Перед заказом сравнить количество и расположение штуцеров, линии масла/ОЖ и маркировку старого агрегата.

### 5.3. Актуатор

Diesel-OK указывает электромеханический актуатор с четырьмя контактами. PartSouq в EPC показывает отдельные детали: актуатор, тягу актуатора и фиксирующее кольцо; номера деталей не следует путать с номером турбины. [SRC-009] [SRC-003] [SRC-004]

Turbo Pros связывает `28235-2F250 / 2F200` с турбинами 2F000/2F001 и Garrett 784114. HLTurbo отдельно показывает: актуатор `28235-2F700` для BV40 / турбо-номера `28231-2F670` на Tucson/Sportage 2.0 CRDi. RIVTRON, напротив, широко кроссирует `28235-2F250C/2F250/2F200` с OEM 2F000/001/2F700/2F701. Это не позволяет считать один номер актуатора универсальным: требуется VIN/EPC и сравнение корпуса/разъёма. [SRC-013] [SRC-014] [SRC-026] [SRC-027]

### 5.4. Комплектность

DVS описывает продукт NOMPARTS как турбину с актуатором. Фактический комплект конкретного экземпляра должен быть осмотрен: турбина в сборе, актуатор, тяга, крепёж, прокладки и монтажный комплект не предполагаются автоматически. [SRC-008]

## 6. Матрица применимости

| Автомобиль | Поколение / код | Двигатель | Период / мощность | Основание | Статус для 28231-2F700 |
|---|---|---|---|---|---|
| Hyundai Santa Fe | III DM/DMA | D4HA 2.0 R | 2012/09–2015/04; 150 hp | PartSouq: 2F700 для 2WD Auto 6 Euro 5 | **Подтверждено для указанной конфигурации** |
| Hyundai Santa Fe | III DM/DMA | D4HA 2.0 R | 2012/09–2015/04; 150 hp; 4WD | PartSouq: 2F701 для 4WD Auto 6 Euro 5 | Отдельный связанный OEM вариант; не считать тем же номером |
| Hyundai ix35 | LM/EL/ELH | D4HA 2.0 CRDi | 2010–2015; 184 hp / 135 kW | Garrett 796017-5008S / GTB1752VKL; BTS T917217 reman | **Условно**: сверить ID турбины |
| Hyundai ix35 | LM/EL/ELH | D4HA 2.0 CRDi | 2010–2015; 136 hp / 100 kW | Garrett отдельно указывает 784114-5003S / GTB1752VLK | **Отдельная 784114-ветка**, не считать 2F700 без таблички |
| Hyundai Tucson | TL/TLE | D4HA 2.0 CRDi | 2015–2020; 185 hp / 136 kW | AUTODOC BTS T917217, OE 2F700/2F701; Garrett 796017-5008S | **Условно**: VIN и номер старой турбины |
| Hyundai Tucson | TL/TLE | D4HA 2.0 CRDi Euro 6 | 2015–2021; 136 hp / 100 kW | BV40, 28231-2F670, BorgWarner 54409700030 | **Не 2F700**; отдельная турбина |
| Kia Sportage | IV QL/QLE | D4HA 2.0 CRDi | 2015–2022; 185 hp / 136 kW | BTS T917217 reman; Garrett Sportage 796017-9008S Original Reman | **Условно**: cross по reman, VIN проверить |
| Kia Sportage | IV QL/QLE | D4HA 2.0 CRDi Euro 6 | 2015–2022; 136 hp / 100 kW | BV40, 28231-2F670, BorgWarner 54409700030 | **Не 2F700**; отдельная турбина |
| Kia Sportage | III SL | D4HA 2.0 CRDi | 2010–2015; 136/184 hp | Есть отдельное семейство 2F000/001 / 784114; Garrett также показывает Sportage 796017 reman | **Не подтверждено как новый 2F700**; номер старого агрегата обязателен |
| Kia Sorento | II XM | D4HA 2.0 CRDi | 2012–2018; 184 hp в части версий | DVS/RIVTRON broad seller claims; форумный случай D4HA, но нет exact OEM; нет в BTS T917217 list | **Не подтверждено**; только VIN/EPC |

[SRC-001] [SRC-002] [SRC-003] [SRC-004] [SRC-005] [SRC-006] [SRC-008] [SRC-010] [SRC-011] [SRC-015] [SRC-016]

**Правило матрицы:** совпадение двигателя D4HA не равно совпадению турбокомпрессора. Для ix35/Sportage особенно важно различать 796017 и 784114. Для Santa Fe — учитывать 2WD/4WD и отдельные OEM-номера.

## 7. Российская представленность и приоритет моделей для Avito

### 7.1. Представленность в каталогах и объявлениях

- DVS размещает конкретный продукт NOMPARTS `282312F700N` с заявленной широкой применимостью к Santa Fe, Tucson, ix35, Sorento и Sportage. Это коммерческая карточка поставщика, не EPC. [SRC-008]
- Drom показывает 63 предложения по OEM-странице `282312F700`; внутри выдачи смешаны полные турбины, картриджи, актуаторы, восстановленные агрегаты и аналоги. 37 предложений отмечены как имеющие фото. [SRC-019]
- FarPost показывает 62 предложения, также с разными типами товара и аналогами. [SRC-020]
- По точному запросу Avito индексируемая выдача в текущем поисковом проходе не обнаружена. Это не доказывает отсутствие объявлений внутри площадки.

Количество предложений — показатель предложения/представленности, а не число продаж, спроса или покупателей. Ценовой анализ в настоящем досье не проводился.

### 7.2. Рекомендуемый порядок моделей для объявления

| Приоритет | Модель | Почему | Как публиковать |
|---|---|---|---|
| 1 | Santa Fe III DM/DMA 2.0 CRDi 150 hp 2WD | Есть точная OEM-запись 2F700 для Auto 6 Euro 5 | Можно ставить в основное описание с ограничением по конфигурации |
| 2 | ix35 LM 2.0 CRDi 184 hp | Garrett показывает 796017-5008S; для 136 hp отдельно указан 784114 | Только с проверкой старого Garrett/OE номера |
| 3 | Tucson TL/TLE 2.0 CRDi 185 hp | AUTODOC BTS T917217 указывает OE 2F700/2F701; Garrett 796017-5008S | Условная применимость по VIN и ID-табличке |
| 4 | Sportage IV QL/QLE 2.0 CRDi 185 hp | BTS T917217 reman и Garrett 796017-9008S Original Reman | Не заявлять как прямой OEM без VIN |
| 5 | Sorento XM 2.0 D4HA | Продавцы заявляют, форумы показывают turbo-related issues, но независимый OEM-кросс не получен | Не ставить в заголовок; проверка по VIN и табличке |
| 6 | Sportage III SL 2.0 D4HA | Есть отдельная 784114/2F000-2F001 ветка; новый 2F700 не подтверждён | Не ставить в заголовок без прямого номера |

**Исключение из списка 2F700:** Tucson TL/TLE и Sportage QL/QLE 2.0 CRDi 136 hp / 100 kW Euro 6 2015+ относятся к BV40 / OEM `28231-2F670` / BorgWarner `54409700030`. Их нельзя рекламировать как применимость 2F700. [SRC-014] [SRC-027] [SRC-028] [SRC-030]

Порядок — не рейтинг продаж. Для Tucson TL и Sportage QL в условную применимость 2F700 включаются только 185-сильные исполнения, которые aftermarket-каталог T917217 связывает с 2F700/2F701. Каталог T917217 одновременно показывает и 136-сильные строки, поэтому требуется проверка по VIN и табличке, а не только по модели/двигателю. [SRC-007] [SRC-029]

## 8. Русскоязычные сообщества и Demand Intelligence

### 8.1. Найденные обсуждения

| Источник | Объект | Содержание | Классификация |
|---|---|---|---|
| CarMasters, 14.12.2020 | Sportage III 2011 D4HA 2.0 CRDi | P0299, «Недостаток зарядки», турбина с электроактуатором, поведение актуатора | Прямой разговор о системе наддува D4HA, но без номера 2F700 |
| Autoprogs, пост #2147, 23.10.2025 | Sorento XM II 2.0 D4HA | Владелец сообщает о разрушении турбокомпрессора, двух заменах и сохранении P0299; предполагает проблему обучения актуатора | Пользовательский случай, диагноз владельца не подтверждён, OEM-номер не указан |
| Dieselirk, 2022 | Sorento XM FL 2012 D4HA 184 hp | 75 ответов, около 7.7 тыс. просмотров в индексируемых снимках; обсуждаются наддув, расход воздуха, DPF и впуск | Соседняя тема по двигателю/наддуву, не тема продажи/замены 2F700 |
| OEM-ZAP YouTube, 17.06.2021 | Tucson 2012 D4HA | 15 656 просмотров, 235 likes в индексируемом снимке; сервисный ролик о замене турбины, отказе актуатора и проверке маслоподающей трубки | Профессиональный сервисный контент, номер турбины не указан |

[SRC-015] [SRC-016] [SRC-017] [SRC-018]

### 8.2. Частотность и ограничения

- Прямых пользовательских упоминаний именно `28231-2F700`, `28231-2F701` или `282312F700N` в найденных обсуждениях не обнаружено.
- Нельзя считать четыре найденных материала четырьмя подтверждёнными случаями установки исследуемой турбины.
- CarMasters по Sportage 2011 и YouTube по Tucson 2012 могут относиться к более ранней 784114/2F000/2F001 ветке; точные номера в материалах отсутствуют.
- Autoprogs — один пользовательский кейс; версия о необходимости обучения актуатора является предположением автора сообщения, а не установленным диагнозом.
- Dieselirk — тема о расходе топлива, в которой затрагивается наддув; не следует считать её прямым спросом на турбину.
- Поисковые объёмы Wordstat/Google Trends не получены. Drive2 и внутренние результаты Avito не дали проверяемого корпуса.
- Каталог BTS T917217 включает 136 hp Tucson/Sportage, но отдельные каталоги связывают именно эти 136 hp Euro 6 версии с BV40 / 2F670. Поэтому 136 hp нельзя автоматически включать в применимость 2F700 только по BTS-листингу. [SRC-007] [SRC-014] [SRC-027] [SRC-028]

**Вывод Demand Intelligence:** общий интерес к проблемам турбины/актуатора D4HA заметен по Sportage, Sorento и Tucson. Но статистически обоснованный рейтинг спроса на точный номер 28231-2F700 построить нельзя. Наиболее безопасный модельный якорь для объявления остаётся Santa Fe DM 2.0 CRDi 150 hp с конфигурацией 2WD.

## 9. Пользовательские формулировки и SEO

### 9.1. Реальные формулировки из обсуждений

| Фраза | Источник | Тип |
|---|---|---|
| «Работа Турбины» | CarMasters title | Пользовательская формулировка темы |
| «Недостаток зарядки» | CarMasters post | Описание P0299 |
| «Турбина с электроактуатором» | CarMasters post | Конструктивный термин |
| «работа актуатора турбины» | CarMasters post | Пользовательская формулировка |
| «ошибка 0299» / `P0299` | Autoprogs, CarMasters | Диагностическая формулировка |
| «развалился турбокомпрессор» | Autoprogs post | Пользовательское описание отказа |
| «замена турбокомпрессора» | OEM-ZAP title | Сервисный поисковый термин |
| «трубка подачи масла» / «маслоподающая трубка» | OEM-ZAP description | Сервисный термин |
| «обучение через электронный актуатор» | Autoprogs post | Гипотеза владельца, не технический факт |

[SRC-015] [SRC-016] [SRC-018]

### 9.2. Каталожные и торговые термины

- турбокомпрессор / turbocharger;
- турбина D4HA R2.0;
- турбина 28231-2F700;
- NOMPARTS 282312F700N;
- Garrett 796017-5008S;
- GTB1752VKL;
- VGT / турбина с изменяемой геометрией;
- электронный актуатор турбины;
- 28231-2F701 — связанный OEM reference, не автоматическая замена.

Термины поставщиков «для Sorento / Sportage / Tucson / ix35» нельзя переносить в блок подтверждённой применимости без VIN/EPC.

### 9.3. Рекомендуемый заголовок

**Безопасный основной заголовок:**

`Турбина NOMPARTS 28231-2F700 D4HA 2.0 CRDi Garrett 796017-5008S`

**Короткий вариант для Avito:**

`Турбина 28231-2F700 D4HA 2.0 CRDi NOMPARTS`

**Модельное уточнение в описании:**

`Для Hyundai Santa Fe III DM 2.0 CRDi — подтверждённая конфигурация 2WD, 6-ступенчатый автомат, Euro 5. Другие модели и 2F701 проверяются по VIN и номеру на старой турбине. Не путать с Garrett 784114 / OEM 28231-2F000/2F001.`

## 10. Визуальные материалы

### 10.1. Точная фотография турбины

В карточке DVS присутствует изображение продукта NOMPARTS `282312F700N`. Прямая ссылка на изображение:

[Открыть изображение NOMPARTS 282312F700N](https://www.dvsavto.ru/upload/iblock/e7f/01lop18bycpoawgnuuyqp04pb0w5qzzd.jpeg)

Страница товара: [DVS — турбина NOMPARTS 28231-2F700](https://www.dvsavto.ru/catalog/turbiny_/turbiny_i_kartridzhi_nomparts/turbokompressory_nomparts/turbina_28231_2f700_sorento_santa_fe_tucson_ix35_sportage_d4ha_c_aktuatorom_nomparts_yu_koreya/).

Изображение найдено, но не удалось получить локальный файл в текущей среде сборки. Поэтому оно оставлено внешней ссылкой и не встроено в PDF/ZIP. Оно не должно автоматически считаться фотографией конкретного экземпляра, который будет выставлен на продажу.

### 10.2. Превью автомобилей

Найдены внешние изображения поколений:
- [Hyundai Santa Fe DM 2013](https://www.carsinvasion.com/hyundai/2013-santa-fe/) — SRC-021.
- [Hyundai ix35 LM 2013](https://www.larevueautomobile.com/fiche-technique-auto/Caracteristique-Hyundai_ix35_11218.2013) — SRC-022.
- [Hyundai Tucson TL 2016](https://www.automobilesreview.com/auto-news/hyundai-exclusively-reveals-tucson/101441/) — SRC-023.
- [Kia Sportage SL 2013](https://jejakjalanraya.blogspot.com/2013/06/kia-sportage-2013-berkonsep-crossover.html) — SRC-024.
- [Kia Sorento XM 2013](https://www.carsales.com.au/editorial/details/kia-lifts-lid-on-all-new-sorento-30856/) — SRC-025.

Превью автомобилей не встроены в архив: прямые файлы не были локально получены. Внешние изображения — только визуальная идентификация поколений, не доказательство применимости турбины.

### 10.3. Техническая схема

Точный OEM-чертёж, который однозначно связывает внутренние размеры и расположение всех штуцеров с конкретной поставкой NOMPARTS `282312F700N`, не получен. Генерированная или типовая схема в архив не добавлялась, чтобы не подменять физическую конструкцию иллюстрацией.

## 11. Что необходимо для окончательного закрытия применимости

Перед продажей/установкой запросить:
1. VIN автомобиля и дату производства.
2. Фото заводской таблички старой турбины с читаемыми OEM/Garrett номерами.
3. Фото турбины целиком с четырёх ракурсов, отдельно актуатор и его разъём.
4. Подтверждение двигателя D4HA, мощности, рынка, трансмиссии, привода и экологического исполнения.
5. Сравнение корпуса, фланцев, масляных и водяных соединений, впускных патрубков и EGR-порта.
6. Сверку OEM-номера в PartSouq/Hyundai-Kia EPC по VIN.
7. Уточнение, что покупается: полный турбокомпрессор с актуатором, восстановленный агрегат, картридж или отдельный актуатор.
8. Проверку причины отказа старой турбины и состояния маслоподающей трубки; сервисный материал OEM-ZAP отдельно обращает на неё внимание. [SRC-018]
9. Проверку необходимости процедуры адаптации/обучения актуатора по сервисной документации конкретного VIN. Форумные сообщения сами по себе такую процедуру не устанавливают. [SRC-015] [SRC-016]
10. Для Tucson/Sportage 2015+ отдельно проверить мощность: 100 кВт / 136 hp Euro 6 может означать BV40 / 2F670, а не 2F700; также не путать актуатор 28235-2F700 с турбиной 28231-2F700. [SRC-014] [SRC-027] [SRC-028] [SRC-030]

## 12. Итог

**Идентификация:** NOMPARTS `282312F700N`, aftermarket-турбокомпрессор с OEM reference `28231-2F700`.

**Основной Garrett reference:** `796017-5008S`, `GTB1752VKL` по официальному списку Garrett. `GTB1752VLK / 784114-5003S` — отдельное семейство; не смешивать. Для Tucson/Sportage 136 hp Euro 6 есть отдельная BV40 / `28231-2F670` ветка.

**Подтверждённая конфигурация:** Hyundai Santa Fe III DM/DMA 2.0 R, Auto 6, 2WD, DOM Euro 5 — `28231-2F700`. Для 4WD PartSouq указывает отдельный `28231-2F701`.

**Условные применения:** ix35 LM 184 hp; Tucson TL/TLE и Sportage QL 185 hp — по Garrett/BTS-кроссам, но требуют VIN и проверки ID-таблички. Tucson/Sportage 136 hp Euro 6 с BV40 / `28231-2F670` исключаются из 2F700.

**Не подтверждены как прямое применение 2F700:** Sorento XM и Sportage III SL. Общие карточки продавцов и обсуждения неисправностей D4HA не заменяют OEM/EPC-проверку.

**Технические разногласия:** GTB1752VKL/VLK; 796017/784114; 2F700/2F701; масляное против масляно-водяного охлаждения; исполнение актуатора/разъёма.

**Research status:** `complete_with_gaps`.  
**Operator approval:** `pending`.  
**Package status:** `draft`.

Пакет технически собран и проверен, но не является утверждённой карточкой до рецензии Оператора.

## 13. Ссылки на источники

- **SRC-001** — [PartSouq: Hyundai Santa Fe 2012–2015 genuine parts catalogue](https://partsouq.com/en/catalog/genuine/parts?c=HYUNDAI202404&gid=25&q=&ssd=%24%2AKwHV6NXEsdSClJ-mmsHdkpbFraWvqralro-CjsvEhMLdxKm66_7opq_T0NXS0decnI6UxNvCt8ScneHw6dS8sYSPqKSr7-mNmbm-oNHe09LA79yUkqG1qa2vrOn-0riWkpansai5_-Lo1dyygYmSgMP41QAAAABtfcuS%24&vid=496755400) — 2F700 2WD, 2F701 4WD, 2F750 2.2 R.
- **SRC-002** — [PartSouq: Hyundai Santa Fe 07.02.2013](https://partsouq.com/en/catalog/genuine/unit?c=Hyundai&cid=998532117&q=KMHSW81UBDU125141&ssd=%24%2AKwHnyuvyobGhhLS4oIe-wsWIqp2zo4Lhsvj63q72sPDv9pafrq68pvbp8Jv2rq_Z7PehguGxoayTqq7xvO_24ern7OaQvbO8qKqFt72C4bL4-t6u9rDw7_aYlcPPzpGZ4uD3-PG0rri8nY2GnJGVmuO8sKrl4PH-97nx667G04Lh4ZeW4ZXzoKDt9-7xlPf48aeuuLyemZuBguzihM7Gy-Tm5uPh5fGs8t3eoYPnsJ2Vn7nUyvH0qoyNleLr4738waWnp5KDkZuYz87bnJCWnIGHh4PFzNmri6Oho5SYnMTRye3lhpCRgeLjubOq5Kq6v7KBob3asN62taf95_ub_sfG0ZiEl5_k5vzjtK-s7eGS4-QAAAAAzPNTnw%3D%3D%24&uid=695907841&vid=1992256986) — exact vehicle record and associated water/oil lines.
- **SRC-003** — [PartSouq: Kia Sportage 2014, 2F701 2WD](https://partsouq.com/en/catalog/genuine/parts?c=Kia&gid=58&q=KNAPE813BEK651392&ssd=%24%2AKwGfop-O-57I3tXs0IuX2NyP5-_l4Pz45cXOxIGOzoiXjuDgtcjWn5ibno-AicTWwMT-4Pyfn-nonLLYyo_fiZCP6omF1ozEl47g5Oz87pHFyaTo552fnJ-Sm9aHmPLs5dPU_4bjoq2v9N-K1PLz65_MyNfT89vZ2ez97LyzpeHp4u7o4v_6oKiv4-vV9d3f3em_tKf96ZObnu7u4sLP156VmQAAAAC9bLED%24&vid=896647580) — vehicle-specific OEM record.
- **SRC-004** — [PartSouq: Kia Sportage 2014, 2F701 4WD](https://partsouq.com/en/catalog/genuine/unit?c=Kia&cid=1576672933&q=KNAPE813DEK596378&ssd=%24%2AKwELJgceTV1NaFhUTGtSLilkRnFfT24NXhQWMkIaXBwDGnpzQkJQShoFHHcaQkM1ABtNbg1dTUB_RkIdUAMaDQYLAAp_UVxQREZpW1FuDV4UFjJCGlwcAxp0eS8jImp0DgobFB1YQlRQcnF-DAkKCw1UTF4bWkw0GxQdSBsCHXYuLyJ8AA4NfX10CFlYQQ4AHUNHZ38IUwkTeHlqf0t6bhweMS15DgcMCEZgTRMaMm99d3d6dHp0JCs8bWtrbHB2eEM_HgFPeHRweGh6BVFdNnxzCgcPCwgFHgcfXm1NUm8Kf14BGl0LF3QRcnxwcDA9PggMEAwBFQ0FVSxDCwAAAAARGlPk%24&uid=273342888&vid=998799528) — vehicle-specific OEM record.
- **SRC-005** — [Garrett Motion passenger vehicle applications](https://mkto.garrettmotion.com/PV-NA-applications.html) — 796017/GTB1752VKL and 784114/GTB1752VLK.
- **SRC-006** — [K MOTORSHOP: BTS T917217](https://www.kmotorshop.com/en/article-detail/view/395888/turbocharger-t917217-bts-turbo-282312f700-28231-2f700-282312f701) — reman unit, OE references and application list.
- **SRC-007** — [AUTODOC: BTS Turbo T917217](https://www.auto-doc.ie/bts-turbo/12191297) — aftermarket catalogue summary.
- **SRC-008** — [DVS: NOMPARTS 282312F700N](https://www.dvsavto.ru/catalog/turbiny_/turbiny_i_kartridzhi_nomparts/turbokompressory_nomparts/turbina_28231_2f700_sorento_santa_fe_tucson_ix35_sportage_d4ha_c_aktuatorom_nomparts_yu_koreya/) — product listing and external image.
- **SRC-009** — [Diesel-OK: D4HA R2.0L 28231-2F700](https://diesel-ok.ru/turbina-d4ha-r2.0l-28231-2f700-santa-fe) — supplier technical data.
- **SRC-010** — [RIVTRON: 28231-2F700](https://www.rivtron.com/products/28231-2f700-turbocharger-d4ha-r2-0-hyundai-santa-fe-iii-dm/) — aftermarket page; spelling and cooling conflict.
- **SRC-011** — [RIVTRON: 28231-2F701](https://www.rivtron.com/products/28231-2f701-turbocharger-d4ha-r-engine-2-0-hyundai-ix35/) — aftermarket page; broad cross and cooling claim.
- **SRC-012** — [RIVTRON: 28231-2F001](https://www.rivtron.com/products/28231-2f001-turbocharger-d4ha-r-engine/) — separate 784114 family.
- **SRC-013** — [Turbo Pros: electronic actuator for D4HA ix35](https://turbopros.com.au/products/turbo-charger-electronic-actuator-for-hyundai-ix35-d4ha-2-0l-2009-2015) — actuator references.
- **SRC-014** — [HL Turbocharger: Electronic Actuator List (PDF)](https://www.hlturbocharger.com/Uploads/file/20240401/1711938475881679.pdf) — supplier actuator-family table.
- **SRC-015** — [CarMasters: KIA Sportage D4HA 2.0 CRDI 2011](https://carmasters.org/topic/42574-kia-sportage-d4ha-20-crdi-2011-%D1%80%D0%B0%D0%B1%D0%BE%D1%82%D0%B0-%D1%82%D1%83%D1%80%D0%B1%D0%B8%D0%BD%D1%8B/) — forum discussion, no exact 2F700.
- **SRC-016** — [Autoprogs: Hyundai & Kia GDS VCI, post #2147](https://autoprogs.ru/diagnostika-kia-hyundai-remont-elektroniki-266/hyundai-kia-gds-vci-1438/index215.html) — Sorento XM II D4HA/P0299 owner report.
- **SRC-017** — [Dieselirk: Sorento XM FL 2012 2.0 D4HA](https://forum.dieselirk.ru/index.php?topic=21182.30) — adjacent boost/DPF discussion.
- **SRC-018** — [OEM-ZAP: D4HA engine Hyundai Tucson — turbocharger replacement](https://www.youtube.com/watch?v=QsdzebR6XfA) — service video.
- **SRC-019** — [Drom: OEM 282312F700](https://baza.drom.ru/oem/282312F700/) — 63 mixed offers; supply only.
- **SRC-020** — [FarPost: OEM 282312F700](https://www.farpost.ru/oem/282312F700/) — 62 mixed offers; supply only.
- **SRC-021** — [2013 Hyundai Santa Fe](https://www.carsinvasion.com/hyundai/2013-santa-fe/) — body-generation visual only.
- **SRC-022** — [2013 Hyundai ix35](https://www.larevueautomobile.com/fiche-technique-auto/Caracteristique-Hyundai_ix35_11218.2013) — body-generation visual only.
- **SRC-023** — [2016 Hyundai Tucson](https://www.automobilesreview.com/auto-news/hyundai-exclusively-reveals-tucson/101441/) — body-generation visual only.
- **SRC-024** — [2013 Kia Sportage](https://jejakjalanraya.blogspot.com/2013/06/kia-sportage-2013-berkonsep-crossover.html) — body-generation visual only.
- **SRC-025** — [2013 Kia Sorento](https://www.carsales.com.au/editorial/details/kia-lifts-lid-on-all-new-sorento-30856/) — body-generation visual only.
- **SRC-026** — [RIVTRON: 28235-2F250C actuator compatibility](https://www.rivtron.com/products/28235-2f250c-actuator-compatibility/) — broad aftermarket actuator cross including 2F700/2F701; not VIN-specific.
- **SRC-027** — [Levego: BV40 actuator / 28231-2F670](https://www.levegoautoparts.com/products/new-bv40-turbo-electric-actuator-for-hyundai-tucson-20-54409700030-28231-2f670) — 136 hp Euro 6 Tucson/Sportage branch.
- **SRC-028** — [MaXpeedingRods: BV40 CHRA 28231-2F670](https://www.maxpeedingrods.nl/en/products/billet-turbo-cartridge-chra-bv40-compatible-with-hyundai-tucson-kia-sportage-iv-2-0-crdi-d4ha-2015) — 136 hp Euro 6 branch; CHRA, not full turbo.
- **SRC-029** — [AUTODOC: BTS T917217 for Tucson TL 185 hp](https://www.autodoc.co.uk/car-parts/turbocharger-10972/hyundai/tucson/tucson-2015/115220-2-0-crdi-all-wheel-drive) — reman product listing with OE 2F700/2F701.
- **SRC-030** — [Turbocentre: Hyundai 2.0 BV40-0030](https://www.turbocentre.ie/product/hyundai-2-0-bv40-0030/) — reman catalogue for 2F670 / 54409700030, D4HA Euro 6 136 hp.

<!-- PAGEBREAK -->

## Приложение A. Карта девяти блоков разведкарточки

| Блок разведкарточки | Где раскрыт в этом досье |
|---|---|
| 1. Идентификация детали | Разделы 1–2 |
| 2. OEM и кросс-номера | Разделы 3–4 |
| 3. Подтверждённая применимость | Раздел 6 |
| 4. Модели для Avito | Раздел 7 |
| 5. Проверки при подборе | Разделы 5 и 11 |
| 6. Разногласия и риски | Разделы 4–6 |
| 7. Demand Intelligence | Разделы 7–8 |
| 8. SEO-семантика | Раздел 9 |
| 9. Техническое/коммерческое заключение | Раздел 12 |
