# Контрольная точка восстановления DataStock

Это второй файл запасной версии. Первый — книга `docs/DataStock-book-1.2.md`. Вместе они перезаписываются на месте. Регламент, когда перезаписывать, сюда не входит.

Если до остальных файлов нет доступа, админ поднимает продукт по книге и подставляет байты отсюда.

Две разные вещи в этом файле:

1. Машина. Исходники стола, маски, поиска, трёх адресов, стилей и сборки. Они не зависят от того, сколько слотов в описи и что лежит внутри архива.
2. Наполнение этой копии. Файл `src/catalog/parts.json` целиком. Его можно заменить другим массивом. Пустой массив — законная опись. Длина и текст любой позиции не задают устройство.

Репозиторные `__root.tsx`, `router.tsx` и `vite.config.ts` ниже — слепок сайта этой копии. Они тянут заготовку с входом. Для новой копии книга даёт урезанные файлы. Слепок оставлен, чтобы было видно, чем живой сайт отличался от голой машины.

## Паспорт

| | |
|---|---|
| Продукт | опись слотов, одна на номер |
| Редакция в коде | 1.2 |
| Код машины | `d1656bddee5cdc3cc650e728de23e83ccc093861` |
| Репозиторий этой копии | https://github.com/Snapcorr/DataStock , ветка `main`, PRIVATE |
| Сайт этой копии | https://datastockbase4offers.vercel.app |
| Выкладка | push в `main`, проект Vercel `datastockbase4offers` |
| Эти два файла | `docs/`, на сайт не публикуются |

Код машины этим файлом не меняется. Меняется только текст в `docs/`.

## Наполнение этой копии

Не чертёж. После следующей укладки архива этот список устареет вместе с перезаписью точки. Полный массив — в блоке `src/catalog/parts.json` ниже, без сокращений.

- слотов: 180
- уникальных id: 180
- повторов id: нет
- dossier: 1
- skeleton: 179
- с непустым title: 6
- записей с ключом payload: 0
- updatedAt у всех: 2026-11-27

Досье:

- `28231-2F700` → `282312F700`, ключи: id, catalogNumber, quantity, quantityNote, status, title, summary, body, photos, links, updatedAt

Непустые названия:

- `3342810` → `3342810` · skeleton · Volvo 3342810
- `1-37518-971-1` → `1375189711` · skeleton · Карданный вал
- `44250-60050` → `4425060050` · skeleton · Рулевая рейка
- `88320-6A081` → `883206A081` · skeleton · Компрессор кондиционера
- `1-3751897-1` → `137518971` · skeleton · Карданный вал
- `28231-2F700` → `282312F700` · dossier · Турбокомпрессор в сборе с электронным актуатором

Количество не равное 1:

- 11044-AA482 / AA483 = 2 / 2 шт.
- 11927ED000 = 24 / 24 шт.
- SILZKFR8D7S = 4 / 4 шт.
- RG1333 = 5 / 5 шт.
- 13270-8H300 = 2 / 2 шт.
- 5Q0 129 620 B = 5 / 5 шт.
- W 719/45 = 2 / 2 шт.
- 09482-00494 = 4 / 4 шт.
- 26300-02503 = 39 / 39 шт.
- 504.483 = 2 / 2 шт.
- 32140029 = 5 / 5 шт.
- 22441-2X001 = 2 / 2 шт.
- 09G 301 189 = 3 / 3 шт.
- MZ690115 = 9 / 9 шт.
- 21443-2B000 = 2 / 2 шт.
- DR15YC-1 = 4 / 4 шт.
- NBV-1110 = 2 / 2 шт.
- 48510-60160 = 4 / 4 шт.
- 06E 103 483 G = 2 / 2 шт.
- 90430-12031 = None / 30–35 пак. (общ.)
- 90105-12345 = None / 30–35 пак. (общ.)

## Суммы

| Файл | Байт | sha256 |
|---|---:|---|
| `src/catalog/parts.json` | 56646 | `2ccd21ab73e4d5221415c20af9af3a7d06af7ac0e609e4399e0f90798b62ffe2` |
| `src/catalog/types.ts` | 689 | `e36ceb1be9e7bdb89a74365aa5fdc5205efdb4f39634d0c597ff3ecff932218e` |
| `src/catalog/normalize.ts` | 547 | `ea3c32e62d525209823186be8407cfc8e71931907daff936a2de2b25cb5554ae` |
| `src/catalog/edition.ts` | 205 | `ddd46b8e146725e9f2aaacfc3f154429235a2fc59208974835d4422f2d68f7c9` |
| `src/catalog/search.ts` | 766 | `0e768d384ed35079746e79e884a9ce0ab466e1ae48a957504137ccdf8356b035` |
| `src/catalog/index.ts` | 2069 | `5cb203dfb7ece2d2e52f6f0a6e36871b9fcfb7de6302ae7dbf98d0ac84b84dcb` |
| `src/catalog/machine.ts` | 1522 | `b949b7e31201f16fc1cd220f72b2f2feddc673003320cbde190e0e17cd7e13fc` |
| `src/catalog/arrange.ts` | 3804 | `680e9a8cee72060bce9166c6e74c27134003404845eea2351a274539f4696972` |
| `src/catalog/desk-log.ts` | 2630 | `5c8aa9abb341db64f8cc34a7827220927165845e2830aa256f294dd55669aaa1` |
| `src/components/catalog/desk.tsx` | 13308 | `016b12ec471b85f55fa9743a91388ff02333b8fd8d26b5fcfea21f9559157bd8` |
| `src/components/catalog/part-view.tsx` | 5896 | `d73dc1d903a006f60f1dc2c888ad2cf03a2d214111dee9dc1d972dc99bcb1b78` |
| `src/styles.css` | 1262 | `6efca4ff94e71b5b538370c65211245298347bb72f47ce3d5bf72d1be67cdae2` |
| `src/routes/index.tsx` | 462 | `aa19d5a05beed65633fd50877c280ad5bf518a5ce58a6a910596576cbf8ce337` |
| `src/routes/__root.tsx` | 1235 | `78a62b4c94e4a0732603beed281ef26f3cbe8c6cd94d277d9f513d6ffb311c14` |
| `src/router.tsx` | 382 | `0b72f2ad19d5a6e60d1e699d2fe0e4c0a2fa00d88881314e51a0e79fb1541611` |
| `src/routes/api/catalog[.]json.ts` | 278 | `334cea0e8eaa4791ae463bd175d6d543c8500df429a40d6d2d29a38da92459ce` |
| `src/routes/api/parts.$id.ts` | 408 | `f864d6edfc56112b7223b3dac1da2677e36a1b9eba85b8f166b685c0dbb81cb2` |
| `src/routes/api/search.ts` | 384 | `5744fb4320ebfe9be9c003a0db02722e9d8c5bae35d4aa58c6af37498662299a` |
| `vercel.json` | 105 | `a1a393adfd27d2bc0e1b449146fd592e300c9d306bb853159e8ed58d44961d92` |
| `package.json` | 3628 | `98d14cf3b80a8d01342f84b0fa3e2f5bc27f8b6febbedd4c57338da86092fcdb` |
| `tsconfig.json` | 753 | `c012eed772311bb5afef8019dca71856a7f42fc6171b957e6063ce1ecf2544ff` |
| `vite.config.ts` | 6750 | `5451c22b17e7d8408674909b3d231f0ae4a4d017b740491ce7df008d961a7eee` |

## Исходники

### `src/catalog/parts.json`

sha256 `2ccd21ab73e4d5221415c20af9af3a7d06af7ac0e609e4399e0f90798b62ffe2` · 56646 байт

```json
[
  {
    "id": "1313540",
    "catalogNumber": "1 313 540",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "11044AA482AA483",
    "catalogNumber": "11044-AA482 / AA483",
    "quantity": 2,
    "quantityNote": "2 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1316341",
    "catalogNumber": "1 316 341",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "11927ED000",
    "catalogNumber": "11927ED000",
    "quantity": 24,
    "quantityNote": "24 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1121397202",
    "catalogNumber": "11213-97202",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "06H109158N",
    "catalogNumber": "06H 109 158 N",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "12028AD212",
    "catalogNumber": "12028-AD212",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "12341PR3000",
    "catalogNumber": "12341-PR3-000",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "TSZ1018RL",
    "catalogNumber": "TSZ1018RL",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "12341P08000",
    "catalogNumber": "12341-P08-000",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "MPU701",
    "catalogNumber": "MPU701",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "132706N201",
    "catalogNumber": "13270-6N201",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "01989",
    "catalogNumber": "01989",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "4663678AB",
    "catalogNumber": "4663678AB",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "2750123B70",
    "catalogNumber": "27501 23B70",
    "quantity": 1,
    "quantityNote": "1 к-т",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1121397204",
    "catalogNumber": "11213-97204",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "4322222640",
    "catalogNumber": "43222-22640",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "SILZKFR8D7S",
    "catalogNumber": "SILZKFR8D7S",
    "quantity": 4,
    "quantityNote": "4 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "05113145AA",
    "catalogNumber": "05113145AA",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "BAN2075EE",
    "catalogNumber": "BAN2075EE",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "A1668300318",
    "catalogNumber": "A 166 830 03 18",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "A1668307201",
    "catalogNumber": "A 166 830 72 01",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1327043G00",
    "catalogNumber": "13270-43G00",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "132706N200",
    "catalogNumber": "13270-6N200",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "DM3566",
    "catalogNumber": "DM-3566",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "RG1333",
    "catalogNumber": "RG1333",
    "quantity": 5,
    "quantityNote": "5 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "132708H300",
    "catalogNumber": "13270-8H300",
    "quantity": 2,
    "quantityNote": "2 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "0928340021",
    "catalogNumber": "09283-40021",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "0447960030",
    "catalogNumber": "04479-60030",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1118960G00",
    "catalogNumber": "11189-60G00",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "40227C8200",
    "catalogNumber": "40227-C8200",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1127553",
    "catalogNumber": "1 127 553",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "28113A9200",
    "catalogNumber": "28113 A9200",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "5170345210",
    "catalogNumber": "51703-45210",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "OC223",
    "catalogNumber": "OC 223",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "13270V7203",
    "catalogNumber": "13270-V7203",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "TH23389G1",
    "catalogNumber": "TH23389G1",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1319178",
    "catalogNumber": "1 319 178",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1202232",
    "catalogNumber": "1 202 232",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "5Q0129620B",
    "catalogNumber": "5Q0 129 620 B",
    "quantity": 5,
    "quantityNote": "5 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1118971C00",
    "catalogNumber": "11189-71C00",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "L31540581",
    "catalogNumber": "L315-40-581",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1327031U02",
    "catalogNumber": "13270-31U02",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1473807",
    "catalogNumber": "1 473 807",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1121322050",
    "catalogNumber": "11213-22050",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1127554",
    "catalogNumber": "1 127 554",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "28113F2000",
    "catalogNumber": "28113 F2000",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "150665L300",
    "catalogNumber": "15066-5L300",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1121321011",
    "catalogNumber": "11213-21011",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "W71945",
    "catalogNumber": "W 719/45",
    "quantity": 2,
    "quantityNote": "2 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "0948200494",
    "catalogNumber": "09482-00494",
    "quantity": 4,
    "quantityNote": "4 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "W6101",
    "catalogNumber": "W 610/1",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "C1403",
    "catalogNumber": "C-1403",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "130423HD0A",
    "catalogNumber": "13042-3HD0A",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "2630002503",
    "catalogNumber": "26300-02503",
    "quantity": 39,
    "quantityNote": "39 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1432205",
    "catalogNumber": "1 432 205",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "504483",
    "catalogNumber": "504.483",
    "quantity": 2,
    "quantityNote": "2 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "32140029",
    "catalogNumber": "32140029",
    "quantity": 5,
    "quantityNote": "5 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "224412X001",
    "catalogNumber": "22441-2X001",
    "quantity": 2,
    "quantityNote": "2 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "2142123000",
    "catalogNumber": "21421-23000",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "4311939030",
    "catalogNumber": "43119-39030",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "09G301189",
    "catalogNumber": "09G 301 189",
    "quantity": 3,
    "quantityNote": "3 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "MZ690115",
    "catalogNumber": "MZ690115",
    "quantity": 9,
    "quantityNote": "9 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "214432B000",
    "catalogNumber": "21443-2B000",
    "quantity": 2,
    "quantityNote": "2 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "DR15YC1",
    "catalogNumber": "DR15YC-1",
    "quantity": 4,
    "quantityNote": "4 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "NBV1110",
    "catalogNumber": "NBV-1110",
    "quantity": 2,
    "quantityNote": "2 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "001HL00384000",
    "catalogNumber": "001 HL 00384 000",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1248260943",
    "catalogNumber": "124 826 0943",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "30678220",
    "catalogNumber": "30678220",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "2161970LUEVCR",
    "catalogNumber": "216-1970L-UEVCR",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "2161970RUEVCR",
    "catalogNumber": "216-1970R-UEVCR",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "2181114RLDEM",
    "catalogNumber": "218-1114R-LD-EM",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "203137016B",
    "catalogNumber": "20-3137-01-6B",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "4411111LLDEN",
    "catalogNumber": "441-1111L-LD-EN",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "4411111RLDEN",
    "catalogNumber": "441-1111R-LD-EN",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "20B848001A",
    "catalogNumber": "20-B848-00-1A",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "20B847001A",
    "catalogNumber": "20-B847-00-1A",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "2161941LLDAE",
    "catalogNumber": "216-1941L-LD-AE",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "2121616LAEY",
    "catalogNumber": "212-1616L-AE-Y",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "185085012",
    "catalogNumber": "18-5085-01-2",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "2121408PLDE",
    "catalogNumber": "212-1408P-LD-E",
    "quantity": 1,
    "quantityNote": "1 к-т (2 шт.)",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "4411509U",
    "catalogNumber": "441-1509-U",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "2141533LA",
    "catalogNumber": "214-1533L-A",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "2171517LA",
    "catalogNumber": "217-1517L-A",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "4401503LCA",
    "catalogNumber": "440-1503L-CA",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "4401503RCA",
    "catalogNumber": "440-1503R-CA",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "4411510LCU",
    "catalogNumber": "441-1510L-CU",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "4411510RCU",
    "catalogNumber": "441-1510R-CU",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "VUB000800",
    "catalogNumber": "VUB000800",
    "quantity": 1,
    "quantityNote": "1 к-т (2 шт.)",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "51436955358",
    "catalogNumber": "51 43 6 955 358",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "001HL10220075",
    "catalogNumber": "001 HL 10220 075",
    "quantity": 1,
    "quantityNote": "1 к-т",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "17100P2A000",
    "catalogNumber": "17100-P2A-000",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "714081050801",
    "catalogNumber": "714081050801",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "AC1221",
    "catalogNumber": "AC1221",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "34216776789",
    "catalogNumber": "34 21 6 776 789",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "LLH991",
    "catalogNumber": "LLH 991",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "115995019B",
    "catalogNumber": "115995019B",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "531050020",
    "catalogNumber": "531050020",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "928016A000",
    "catalogNumber": "928016A000",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "538002110",
    "catalogNumber": "538002110",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "PMK491",
    "catalogNumber": "PMK491",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "A2782001201",
    "catalogNumber": "A 278 200 12 01",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "62030002",
    "catalogNumber": "62030002",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "KP25535XS",
    "catalogNumber": "KP25535XS",
    "quantity": 1,
    "quantityNote": "1 к-т",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "BDA1000",
    "catalogNumber": "BDA 1000",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "PT3010",
    "catalogNumber": "PT3010",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "83455SWAU01ZB",
    "catalogNumber": "83455-SWA-U01ZB",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "976063K160",
    "catalogNumber": "97606-3K160",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "55115918AB",
    "catalogNumber": "55115918AB",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "LRT636",
    "catalogNumber": "LRT636",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "7122008012",
    "catalogNumber": "7122008012",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "4328993SX",
    "catalogNumber": "4328993SX",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "ADS71801",
    "catalogNumber": "ADS71801",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "24436052",
    "catalogNumber": "24436052",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "2161964LUER",
    "catalogNumber": "2161-96-4LUER",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "13578468",
    "catalogNumber": "13578468",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "317261XF00",
    "catalogNumber": "317261XF00",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "4411507LUE",
    "catalogNumber": "4411507LUE",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "A2769060260",
    "catalogNumber": "A2769060260",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "13718577170",
    "catalogNumber": "13 71 8 577 170",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "64116996208",
    "catalogNumber": "64 11 6 996 208",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "3342810",
    "catalogNumber": "3342810",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "Volvo 3342810",
    "summary": "Позиция отмечена вручную: Volvo, 1 шт.",
    "body": "Позиция отмечена вручную: Volvo, 1 шт. Полное досье ещё не загружено — слот карточки уже зарезервирован.",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "NSLNS72222",
    "catalogNumber": "NSLNS72222",
    "quantity": 1,
    "quantityNote": "1 к-т",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "VKPC81310",
    "catalogNumber": "VKPC81310",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "3765511106L",
    "catalogNumber": "3765511106L",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "M761A34",
    "catalogNumber": "M761A34",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1792265",
    "catalogNumber": "1 792 265",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "HR650820",
    "catalogNumber": "HR650820",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1375189711",
    "catalogNumber": "1-37518-971-1",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "Карданный вал",
    "summary": "Позиция отмечена вручную: карданный вал, 1 шт.",
    "body": "Позиция отмечена вручную: карданный вал, 1 шт. Полное досье ещё не загружено — слот карточки уже зарезервирован.",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "4425060050",
    "catalogNumber": "44250-60050",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "Рулевая рейка",
    "summary": "Позиция отмечена вручную: рулевая рейка, 1 шт.",
    "body": "Позиция отмечена вручную: рулевая рейка, 1 шт. Полное досье ещё не загружено — слот карточки уже зарезервирован.",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "883206A081",
    "catalogNumber": "88320-6A081",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "Компрессор кондиционера",
    "summary": "Позиция отмечена вручную: компрессор кондиционера, 1 шт.",
    "body": "Позиция отмечена вручную: компрессор кондиционера, 1 шт. Полное досье ещё не загружено — слот карточки уже зарезервирован.",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "8113060D11",
    "catalogNumber": "81130-60D11",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "8117060D11",
    "catalogNumber": "81170-60D11",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "4343060061",
    "catalogNumber": "43430-60061",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "4343060071",
    "catalogNumber": "43430-60071",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1640050380",
    "catalogNumber": "16400-50380",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "4773060130",
    "catalogNumber": "47730-60130",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "4775060130",
    "catalogNumber": "47750-60130",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "4851060160",
    "catalogNumber": "48510-60160",
    "quantity": 4,
    "quantityNote": "4 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1610059275",
    "catalogNumber": "16100-59275",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1356859095",
    "catalogNumber": "13568-59095",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "0446560320",
    "catalogNumber": "04465-60320",
    "quantity": 1,
    "quantityNote": "1 к-т",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "A4517200246",
    "catalogNumber": "A 451 720 02 46",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "06E103483G",
    "catalogNumber": "06E 103 483 G",
    "quantity": 2,
    "quantityNote": "2 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "13070BN700",
    "catalogNumber": "13070-BN700",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "31256002",
    "catalogNumber": "31256002",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "2201010P00",
    "catalogNumber": "2201010-P00",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "9043012031",
    "catalogNumber": "90430-12031",
    "quantity": null,
    "quantityNote": "30–35 пак. (общ.)",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "9010512345",
    "catalogNumber": "90105-12345",
    "quantity": null,
    "quantityNote": "30–35 пак. (общ.)",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "MB860861",
    "catalogNumber": "MB860861",
    "quantity": 1,
    "quantityNote": "1 к-т",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "K036PK1873",
    "catalogNumber": "K036PK1873",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "0400651248",
    "catalogNumber": "04006-51248",
    "quantity": 1,
    "quantityNote": "1 к-т",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "06A109479E",
    "catalogNumber": "06A109479E",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "13296220",
    "catalogNumber": "13296220",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "95416754",
    "catalogNumber": "95416754",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1356839016",
    "catalogNumber": "13568-39016",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1350350011",
    "catalogNumber": "13503-50011",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1350550030",
    "catalogNumber": "13505-50030",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1354050030",
    "catalogNumber": "13540-50030",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "9091902230",
    "catalogNumber": "90919-02230",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1236130141",
    "catalogNumber": "12361-30141",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "1237130061",
    "catalogNumber": "12371-30061",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "06E103483P",
    "catalogNumber": "06E103483P",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "06E103483Q",
    "catalogNumber": "06E103483Q",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "4775060261",
    "catalogNumber": "47750-60261",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "4773060261",
    "catalogNumber": "47730-60261",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "0446560280",
    "catalogNumber": "04465-60280",
    "quantity": 1,
    "quantityNote": "1 к-т",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "0446560120",
    "catalogNumber": "04465-60120",
    "quantity": 1,
    "quantityNote": "1 к-т",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "0446660120",
    "catalogNumber": "04466-60120",
    "quantity": 1,
    "quantityNote": "1 к-т",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "0446660090",
    "catalogNumber": "04466-60090",
    "quantity": 1,
    "quantityNote": "1 к-т",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "0446660030",
    "catalogNumber": "04466-60030",
    "quantity": 1,
    "quantityNote": "1 к-т",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "4351260151",
    "catalogNumber": "43512-60151",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "4351260191",
    "catalogNumber": "43512-60191",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "4243160201",
    "catalogNumber": "42431-60201",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "4243160290",
    "catalogNumber": "42431-60290",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "4777550010",
    "catalogNumber": "47775-50010",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "MN176844",
    "catalogNumber": "MN176844",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "51320STKA01",
    "catalogNumber": "51320-STK-A01",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "",
    "summary": "",
    "body": "",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "137518971",
    "catalogNumber": "1-3751897-1",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "skeleton",
    "title": "Карданный вал",
    "summary": "Добавлено вручную: карданный вал, 1 шт.",
    "body": "Добавлено вручную как отдельный каталожный номер. Полное досье ещё не загружено.",
    "photos": [],
    "links": [],
    "updatedAt": "2026-11-27"
  },
  {
    "id": "282312F700",
    "catalogNumber": "28231-2F700",
    "quantity": 1,
    "quantityNote": "1 шт.",
    "status": "dossier",
    "title": "Турбокомпрессор в сборе с электронным актуатором",
    "summary": "NOMPARTS 282312F700N · OEM 28231-2F700 · Garrett 796017-5008S / GTB1752VKL · D4HA 2.0 CRDi.",
    "body": "Разведкарточка № 001 от 27.11.2026. NOMPARTS / NOM PARTS, артикул продавца 282312F700N, страна по карточке DVS — Южная Корея. Это выхлопной турбокомпрессор с электронным актуатором для Hyundai/Kia D4HA 2.0 CRDi / R-engine, 1995 см³, дизель. Геометрия VGT / VNT / VTG. Управление электрическое. Комплектность по карточке продавца: турбина с актуатором. Прокладки и крепёж одной карточкой NOMPARTS не подтверждены. Цены не анализировались.\nНомерная связка. Основной OEM 28231-2F700 (запись без дефисов 282312F700). Связанный OEM-вариант 28231-2F701 — отдельное исполнение, не безусловная замена 2F700. В примере PartSouq для Santa Fe DM 2.0 R Euro 5: 2F700 — АКПП 6-speed, 2WD; 2F701 — АКПП 6-speed, 4WD. Основной Garrett 796017-5008S, модель GTB1752VKL. В каталогах семейства 796017 встречаются суффиксы 0002, 0003, 0007, 0008, 5002S, 5003S, 5007S, 5008S, 9008S. Это набор обозначений семейства, не заявление, что любые два суффикса взаимозаменяемы.\nAftermarket полных и восстановленных турбин, собранный из карточек K-Motorshop, Spareto и AUTODOC: BTS T917217 и T917217BL, BE TURBO 131308, SCHLÜTTER 172-03617 и 172-03617EOL, FEBI 186923, MOTAIR 337197, BMTS 40009631, TURBO-MOT 680313, JRONE 8G17-300-N56, NRF 90010348. Внутри группы есть новые, восстановленные и обменные позиции. Состояние и монтажный комплект проверять по конкретному артикулу.\nКомпоненты, не кроссы полной турбины: актуатор 28235-2F250, тяга 28213-2F700, стопорное кольцо 28216-2F700, маслоподающая трубка 28240-2F700, масляная трубка 28246-2F700, патрубки воды 25660-2F000 и 25670-2F700. Diesel-OK для описанной конфигурации указывает актуатор на 4 контакта, выпускной фланец 3+3, вход EGR с двухболтовым фланцем, масло и воду. Это описание той карточки, не осмотр данного экземпляра NOMPARTS. Суффикс актуатора 28235-2F250C на эту позицию автоматически не переносить.\nПодтверждённая применимость. Hyundai Santa Fe III DM/DMA 2.0 CRDi D4HA — OEM-каталог, Euro 5; у BTS для отдельных строк ограничение года постройки до 2015/04, его сохранять. Kia Sorento II XM 2.0 CRDi D4HA — OEM-запись 2013 и каталоги 2009–2015, 184 л.с. Hyundai Tucson III TL/TLE 2.0 CRDi D4HA — aftermarket-каталоги, 2015–2020, 136 и 185 л.с. Kia Sportage IV QL/QLE 2.0 CRDi D4HA — aftermarket-каталоги, 2015–2022, 136 и 185 л.с. Для всех четырёх обязательны VIN, дата, привод, коробка, рынок и номер старой турбины.\nНе заявлять без сверки старого номера. Hyundai ix35 LM: aftermarket включает модель, но отдельные EPC-записи PartSouq показывают 28231-2F001, а не 2F700. Kia Sportage III SL: PartSouq и JRONE связывают D4HA Euro 5 с 28231-2F001 и Garrett 784114, это другая семья. Сам двигатель D4HA недостаточен.\nНе включать в прямые кроссы: 28231-2F000 и 28231-2F001 (Garrett 784114, GTB1752VK, BTS T916582); 28231-2F770 (VGT Low Power Euro 6); 28231-2F750 (2.2 R / D4HB); 796027-5002 (у DVS как аналог, независимого подтверждения нет); GT17-095 — картридж CHRA, не турбина в сборе. Не смешивать с D4HB 2.2 CRDi и с бензиновыми моторами.\nЗаголовок для объявления: «Турбина NOMPARTS 28231-2F700 D4HA 2.0 CRDi Hyundai Santa Fe Kia Sorento». Tucson TL и Sportage QL — в тексте, не как безусловная шапка. ix35 и Sportage III в шапку не ставить.\nФото в архиве — прямые ссылки, файлов внутри ZIP нет. Снимки GEERIN, Garrett и EXIST — сравнительные референсы других брендов, не фотография этого экземпляра NOMPARTS. Превью автомобилей в карточку не клались: это кузов, не доказательство мотора.",
    "photos": [
      {
        "src": "https://img.waimaoniu.net/2446/2446-202403250802444578.jpg?x-oss-process=image%2Fformat%2Cwebp",
        "alt": "GEERIN GTB1752V, референс к 28231-2F700, не экземпляр NOMPARTS",
        "role": "reference"
      },
      {
        "src": "https://img.waimaoniu.net/2446/2446-202403250802433185.jpg?x-oss-process=image%2Fformat%2Cwebp",
        "alt": "GEERIN GTB1752V, второй ракурс",
        "role": "reference"
      },
      {
        "src": "https://img.waimaoniu.net/2446/2446-202403250802431960.jpg?x-oss-process=image%2Fformat%2Cwebp",
        "alt": "GEERIN GTB1752V, третий ракурс",
        "role": "reference"
      },
      {
        "src": "https://www.fgautomocion.com/images/productos/796017X5008SX12X.jpg",
        "alt": "Garrett 796017, восстановленная турбина FG Automoción",
        "role": "reference"
      },
      {
        "src": "https://images2.exist.ua/media/images/products/2022/02/2022-01-02_20-33-07_11437061.jpg",
        "alt": "Garrett 796017-5008S, карточка EXIST.UA",
        "role": "reference"
      }
    ],
    "links": [
      {
        "label": "DVS — NOMPARTS 282312F700N",
        "href": "https://www.dvsavto.ru/catalog/turbiny_/turbiny_i_kartridzhi_nomparts/turbokompressory_nomparts/turbina_28231_2f700_sorento_santa_fe_tucson_ix35_sportage_d4ha_c_aktuatorom_nomparts_yu_koreya/"
      },
      {
        "label": "Diesel-OK — D4HA 28231-2F700",
        "href": "https://diesel-ok.ru/turbina-d4ha-r2.0l-28231-2f700-santa-fe"
      },
      {
        "label": "K-Motorshop — BTS T917217",
        "href": "https://www.kmotorshop.com/en/article-detail/view/395888/turbocharger-t917217-bts-turbo-282312f700-28231-2f700-282312f701"
      },
      {
        "label": "PartSouq — Santa Fe 2013, VIN KMHSU81UBDU107549",
        "href": "https://partsouq.com/en/catalog/genuine/unit?c=Hyundai&cid=895585271&q=KMHSU81UBDU107549&uid=2065971416&vid=1554041944"
      },
      {
        "label": "K-Spare — 282312F700",
        "href": "https://k-spare.com/hyundai-kia-turbocharger-282312f700.html"
      },
      {
        "label": "AUTODOC — Garrett 796017-5008S",
        "href": "https://www.autodoc.parts/garrett/13268725"
      },
      {
        "label": "Geerin — GTB1752V / 2F700",
        "href": "https://www.geerinturbo.com/product-gtb1752v-28231-2f700-28231-2f701-796017-5008s-796017-5003s-796017-5002s-electric-turbocharger-kit-for-kia-sorento-r.html"
      },
      {
        "label": "Drom — выдача OEM 282312F700",
        "href": "https://baza.drom.ru/oem/282312F700/"
      },
      {
        "label": "FarPost — выдача OEM 282312F700",
        "href": "https://www.farpost.ru/oem/282312F700/"
      }
    ],
    "updatedAt": "2026-11-27"
  }
]
```

### `src/catalog/types.ts`

sha256 `e36ceb1be9e7bdb89a74365aa5fdc5205efdb4f39634d0c597ff3ecff932218e` · 689 байт

```ts
export type PhotoRole = "part" | "reference";

export type CatalogStatus = "skeleton" | "dossier";

export type PartPhoto = {
  src: string;
  alt: string;
  role: PhotoRole;
};

export type PartLink = {
  label: string;
  href: string;
};

/** Identity of a slot. The rest of the record is whatever the archive brought. */
export type PartRecord = {
  id: string;
  catalogNumber: string;
  quantity: number | null;
  quantityNote: string;
  status: CatalogStatus;
  updatedAt: string;
  title: string;
  summary: string;
  body: string;
  photos: PartPhoto[];
  links: PartLink[];
  /** Untyped archive body. Absent until a dossier puts its own structure here. */
  payload?: unknown;
};
```

### `src/catalog/normalize.ts`

sha256 `ea3c32e62d525209823186be8407cfc8e71931907daff936a2de2b25cb5554ae` · 547 байт

```ts
const CYRILLIC: Record<string, string> = {
  А: "A",
  В: "B",
  Е: "E",
  К: "K",
  М: "M",
  Н: "H",
  О: "O",
  Р: "P",
  С: "C",
  Т: "T",
  Х: "X",
  У: "Y",
};

/** Same number with or without dashes, spaces, dots, slashes, or case. */
export function normalizeCatalog(input: string): string {
  const upper = input.toUpperCase();
  let out = "";
  for (const ch of upper) {
    const mapped = CYRILLIC[ch];
    if (mapped) {
      out += mapped;
      continue;
    }
    if (/[A-Z0-9]/.test(ch)) out += ch;
  }
  return out;
}
```

### `src/catalog/edition.ts`

sha256 `ddd46b8e146725e9f2aaacfc3f154429235a2fc59208974835d4422f2d68f7c9` · 205 байт

```ts
export const catalogEdition = {
  version: "1.2",
  note: "Чтение для ассистента: /api/catalog.json, /api/parts/$id, /api/search. Слот отдаётся как хранится.",
};
```

### `src/catalog/search.ts`

sha256 `0e768d384ed35079746e79e884a9ce0ab466e1ae48a957504137ccdf8356b035` · 766 байт

```ts
export const sortKeys = ["number", "title", "fresh"] as const;

export type SortKey = (typeof sortKeys)[number];

export type StatusFilter = "all" | "dossier" | "skeleton";

export type CatalogSearch = {
  q: string;
  f: StatusFilter;
  id: string;
  s: SortKey;
  k: string;
};

export function parseCatalogSearch(search: Record<string, unknown>): CatalogSearch {
  const f = search.f;
  const s = search.s;
  const kRaw = typeof search.k === "string" ? search.k.toUpperCase() : "";
  return {
    q: typeof search.q === "string" ? search.q : "",
    f: f === "dossier" || f === "skeleton" ? f : "all",
    id: typeof search.id === "string" ? search.id : "",
    s: s === "title" || s === "fresh" ? s : "number",
    k: /^[0-9A-Z]$/.test(kRaw) ? kRaw : "",
  };
}
```

### `src/catalog/index.ts`

sha256 `5cb203dfb7ece2d2e52f6f0a6e36871b9fcfb7de6302ae7dbf98d0ac84b84dcb` · 2069 байт

```ts
import raw from "./parts.json";
import type { PartRecord } from "./types";
import { normalizeCatalog } from "./normalize";

export const parts = raw as PartRecord[];

const byId = new Map(parts.map((part) => [part.id, part]));

function foldText(input: string): string {
  return input.toLowerCase().replaceAll("ё", "е").replace(/\s+/g, " ").trim();
}

function collectValues(value: unknown, out: string[]): void {
  if (typeof value === "string") {
    out.push(value);
    return;
  }
  if (typeof value === "number") {
    out.push(String(value));
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) collectValues(item, out);
    return;
  }
  if (value && typeof value === "object") {
    for (const nested of Object.values(value)) collectValues(nested, out);
  }
}

function valuesOf(part: PartRecord): string[] {
  const out: string[] = [];
  collectValues(part, out);
  return out;
}

const textOf = new Map(parts.map((part) => [part.id, foldText(valuesOf(part).join("\n"))]));
const numbersOf = new Map(parts.map((part) => [part.id, normalizeCatalog(valuesOf(part).join(" "))]));

export function findPart(id: string): PartRecord | undefined {
  return byId.get(normalizeCatalog(id));
}

export function searchParts(query: string): PartRecord[] {
  const textQuery = foldText(query);
  if (!textQuery) return parts;
  const needle = normalizeCatalog(query);
  const words = textQuery.split(" ").filter((word) => word.length >= 2);
  return parts.filter((part) => {
    const text = textOf.get(part.id) ?? "";
    const numbers = numbersOf.get(part.id) ?? "";
    if (needle.length >= 3 && numbers.includes(needle)) return true;
    if (textQuery.length >= 2 && text.includes(textQuery)) return true;
    return words.length > 1 && words.every((word) => text.includes(word));
  });
}

export { catalogEdition } from "./edition";
export { parseCatalogSearch } from "./search";
export type { CatalogSearch, SortKey, StatusFilter } from "./search";
export { arrangeParts, catalogFacts, groupParts, shelfKeys, stampDate } from "./arrange";
```

### `src/catalog/machine.ts`

sha256 `b949b7e31201f16fc1cd220f72b2f2feddc673003320cbde190e0e17cd7e13fc` · 1522 байт

```ts
import { catalogFacts } from "./arrange";
import { catalogEdition } from "./edition";
import { findPart, parts, searchParts } from "./index";
import { normalizeCatalog } from "./normalize";
import type { PartRecord } from "./types";

const headers = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "public, max-age=60",
  "access-control-allow-origin": "*",
};

export function machineJson(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), { status, headers });
}

function slotHead(part: PartRecord) {
  return {
    id: part.id,
    catalogNumber: part.catalogNumber,
    status: part.status,
    quantity: part.quantity,
    updatedAt: part.updatedAt,
    title: part.title,
  };
}

function stamp() {
  const facts = catalogFacts(parts);
  return {
    edition: catalogEdition.version,
    updatedAt: facts.lastChange,
    counts: {
      total: facts.total,
      dossiers: facts.dossiers,
      skeletons: facts.skeletons,
    },
  };
}

export function catalogDocument() {
  return { ...stamp(), slots: parts.map(slotHead) };
}

export function searchDocument(query: string) {
  const slots = searchParts(query).map(slotHead);
  return { ...stamp(), query, count: slots.length, slots };
}

export function slotDocument(rawId: string) {
  const part = findPart(rawId);
  if (!part) {
    return { status: 404 as const, body: { error: "not_found", id: normalizeCatalog(rawId) } };
  }
  return { status: 200 as const, body: { ...stamp(), slot: part } };
}
```

### `src/catalog/arrange.ts`

sha256 `680e9a8cee72060bce9166c6e74c27134003404845eea2351a274539f4696972` · 3804 байт

```ts
import type { PartRecord } from "./types";
import type { SortKey } from "./search";

export type PartGroup = {
  key: string;
  label: string;
  items: PartRecord[];
};

export function stampDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) return isoDate;
  return `${day}.${month}.${year}`;
}

export function catalogFacts(list: PartRecord[]) {
  const dates = list.map((part) => part.updatedAt).filter(Boolean).sort();
  const dossiers = list.filter((part) => part.status === "dossier");
  const titled = list.filter((part) => part.title.trim().length > 0);
  const newestDossier = [...dossiers].sort((a, b) => {
    if (a.updatedAt !== b.updatedAt) return b.updatedAt.localeCompare(a.updatedAt);
    return a.id.localeCompare(b.id);
  })[0];
  return {
    total: list.length,
    dossiers: dossiers.length,
    skeletons: list.length - dossiers.length,
    titled: titled.length,
    unnamed: list.length - titled.length,
    openedAt: dates[0] ?? "",
    lastChange: dates[dates.length - 1] ?? "",
    lastDossierAt: newestDossier?.updatedAt ?? "",
    lastDossierNumber: newestDossier?.catalogNumber ?? "",
  };
}

export function arrangeParts(list: PartRecord[], sort: SortKey): PartRecord[] {
  const copy = [...list];
  if (sort === "title") {
    copy.sort((a, b) => {
      const aTitle = a.title.trim();
      const bTitle = b.title.trim();
      if (!aTitle && bTitle) return 1;
      if (aTitle && !bTitle) return -1;
      if (aTitle && bTitle) {
        const byTitle = aTitle.localeCompare(bTitle, "ru");
        if (byTitle !== 0) return byTitle;
      }
      return a.id.localeCompare(b.id);
    });
    return copy;
  }
  if (sort === "fresh") {
    copy.sort((a, b) => {
      if (a.status !== b.status) return a.status === "dossier" ? -1 : 1;
      if (a.updatedAt !== b.updatedAt) return b.updatedAt.localeCompare(a.updatedAt);
      return a.id.localeCompare(b.id);
    });
    return copy;
  }
  copy.sort((a, b) => a.id.localeCompare(b.id));
  return copy;
}

export function shelfKey(part: PartRecord): string {
  return part.id[0] ?? "·";
}

export function shelfKeys(list: PartRecord[]): { key: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const part of list) {
    const key = shelfKey(part);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort(([a], [b]) => a.localeCompare(b, "en"))
    .map(([key, count]) => ({ key, count }));
}

export function groupParts(list: PartRecord[], sort: SortKey): PartGroup[] {
  if (sort === "title") {
    const named = list.filter((part) => part.title.trim());
    const bare = list.filter((part) => !part.title.trim());
    const groups: PartGroup[] = [];
    if (named.length) groups.push({ key: "named", label: "С названием", items: named });
    if (bare.length) groups.push({ key: "bare", label: "Ещё без названия", items: bare });
    return groups;
  }
  if (sort === "fresh") {
    const ready = list.filter((part) => part.status === "dossier");
    const waiting = list.filter((part) => part.status === "skeleton");
    const groups: PartGroup[] = [];
    if (ready.length) groups.push({ key: "dossier", label: "Досье уже лежит", items: ready });
    if (waiting.length) groups.push({ key: "skeleton", label: "Ждёт архив", items: waiting });
    return groups;
  }
  const buckets = new Map<string, PartRecord[]>();
  for (const part of list) {
    const key = shelfKey(part);
    const bucket = buckets.get(key);
    if (bucket) bucket.push(part);
    else buckets.set(key, [part]);
  }
  return [...buckets.entries()]
    .sort(([a], [b]) => a.localeCompare(b, "en"))
    .map(([key, items]) => ({ key, label: `Лот ${key}`, items }));
}
```

### `src/catalog/desk-log.ts`

sha256 `5c8aa9abb341db64f8cc34a7827220927165845e2830aa256f294dd55669aaa1` · 2630 байт

```ts
export type DeskAction = "open-opis" | "open-card" | "copy" | "export" | "export-card";

export type DeskEvent = {
  at: string;
  action: DeskAction;
  catalogNumber?: string;
};

const KEY = "datastock-desk-log-v1";
const LIMIT = 30;

let lastKey = "";

function isEvent(value: unknown): value is DeskEvent {
  if (!value || typeof value !== "object") return false;
  const event = value as DeskEvent;
  return typeof event.at === "string" && typeof event.action === "string";
}

export function readLog(): DeskEvent[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isEvent).slice(0, LIMIT);
  } catch {
    return [];
  }
}

export function pushLog(event: Omit<DeskEvent, "at">): DeskEvent[] {
  const next = [{ ...event, at: new Date().toISOString() }, ...readLog()].slice(0, LIMIT);
  window.localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

/** Skips a repeat of the same key so a remounted screen does not invent a second visit. */
export function noteOncePerKey(key: string, event: Omit<DeskEvent, "at">): DeskEvent[] {
  if (lastKey === key) return readLog();
  lastKey = key;
  return pushLog(event);
}

export function logSummary(log: DeskEvent[]) {
  let opens = 0;
  let cards = 0;
  let copies = 0;
  let exports = 0;
  let lastExport = "";
  for (const event of log) {
    if (event.action === "open-opis") opens += 1;
    else if (event.action === "open-card") cards += 1;
    else if (event.action === "copy") copies += 1;
    else if (event.action === "export" || event.action === "export-card") {
      exports += 1;
      if (!lastExport) lastExport = event.at;
    }
  }
  return { opens, cards, copies, exports, lastExport };
}

export function formatWhen(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function actionLabel(event: DeskEvent): string {
  if (event.action === "open-opis") return "Открыл опись";
  if (event.action === "open-card") return `Открыл карточку ${event.catalogNumber ?? ""}`.trim();
  if (event.action === "copy") return `Скопировал номер ${event.catalogNumber ?? ""}`.trim();
  if (event.action === "export-card") return `Выгрузил карточку ${event.catalogNumber ?? ""}`.trim();
  return "Выгрузил всю опись";
}
```

### `src/components/catalog/desk.tsx`

sha256 `016b12ec471b85f55fa9743a91388ff02333b8fd8d26b5fcfea21f9559157bd8` · 13308 байт

```tsx
import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Download, Search } from "lucide-react";
import {
  arrangeParts,
  catalogEdition,
  catalogFacts,
  groupParts,
  parts,
  searchParts,
  shelfKeys,
  stampDate,
} from "@/catalog";
import type { CatalogSearch, SortKey, StatusFilter } from "@/catalog";
import type { PartRecord } from "@/catalog/types";
import {
  actionLabel,
  formatWhen,
  logSummary,
  noteOncePerKey,
  pushLog,
  readLog,
  type DeskEvent,
} from "@/catalog/desk-log";
import { PartView } from "./part-view";

const facts = catalogFacts(parts);

export function CatalogDesk({
  search,
  selected,
}: {
  search: CatalogSearch;
  selected: PartRecord | undefined;
}) {
  const navigate = useNavigate();
  const [log, setLog] = useState<DeskEvent[]>([]);

  useEffect(() => {
    setLog(noteOncePerKey("opis", { action: "open-opis" }));
  }, []);

  useEffect(() => {
    if (!selected) return;
    setLog(noteOncePerKey(`card:${selected.id}`, { action: "open-card", catalogNumber: selected.catalogNumber }));
  }, [selected]);

  const matched = searchParts(search.q).filter((part) =>
    search.f === "all" ? true : part.status === search.f,
  );
  const shelves = shelfKeys(matched);
  const visible = search.k ? matched.filter((part) => part.id.startsWith(search.k)) : matched;
  const ordered = arrangeParts(visible, search.s);
  const groups = groupParts(ordered, search.s);
  const flatNumberShelf = search.s === "number" && Boolean(search.k);
  const summary = logSummary(log);

  function go(next: Partial<CatalogSearch>) {
    void navigate({
      to: "/",
      search: { ...search, ...next },
      replace: true,
    });
  }

  function exportOpis() {
    downloadJson(parts, `datastock-opis-${catalogEdition.version}.json`);
    setLog(pushLog({ action: "export" }));
  }

  function onCopied(part: PartRecord) {
    setLog(pushLog({ action: "copy", catalogNumber: part.catalogNumber }));
  }

  function onExportedCard(part: PartRecord) {
    downloadJson(part, `datastock-${part.id}.json`);
    setLog(pushLog({ action: "export-card", catalogNumber: part.catalogNumber }));
  }

  return (
    <div className="min-h-screen bg-bg text-fg lg:flex lg:h-screen lg:flex-col lg:overflow-hidden">
      <header className="min-w-0 shrink-0 border-b border-line bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs tracking-widest text-ok uppercase">PairParts</p>
              <h1 className="text-2xl font-semibold text-balance">DataStock</h1>
            </div>
            <p className="font-mono text-sm text-ok">редакция {catalogEdition.version}</p>
          </div>

          <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Fact label="Опись заведена" value={stampDate(facts.openedAt)} />
            <Fact label="Последняя правка" value={stampDate(facts.lastChange)} />
            <Fact
              label="Последнее досье"
              value={facts.lastDossierNumber ? `${facts.lastDossierNumber}` : "ещё нет"}
              hint={facts.lastDossierAt ? stampDate(facts.lastDossierAt) : undefined}
            />
            <Fact label="Покрытие" value={`${facts.dossiers} из ${facts.total}`} hint={`${facts.titled} с названием`} />
          </dl>

          <form className="flex flex-col gap-3" onSubmit={(event) => event.preventDefault()}>
            <label className="relative block">
              <span className="sr-only">Поиск по номеру, названию или описанию</span>
              <Search className="pointer-events-none absolute top-3.5 left-3 size-4 text-muted" aria-hidden="true" />
              <input
                value={search.q}
                onChange={(event) => go({ q: event.target.value })}
                placeholder="Введите номер или описание, или название"
                className="min-h-12 w-full rounded-card border border-line bg-bg py-3 pr-4 pl-10 font-mono text-sm text-fg outline-none placeholder:text-muted focus:border-terra"
              />
            </label>
            <div className="flex flex-wrap gap-2">
              <FilterChip search={search} value="all" label="Все" />
              <FilterChip search={search} value="dossier" label="С досье" />
              <FilterChip search={search} value="skeleton" label="Только каркас" />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <SortChip search={search} value="number" label="По номеру" />
              <SortChip search={search} value="title" label="По названию" />
              <SortChip search={search} value="fresh" label="Сначала досье" />
              <button
                type="button"
                onClick={exportOpis}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm text-fg"
              >
                <Download className="size-4 text-ok" aria-hidden="true" />
                Выгрузить опись
              </button>
            </div>
          </form>
        </div>
        <div className="flex max-w-full gap-1 overflow-x-auto border-t border-line px-4 py-2">
          <ShelfButton active={search.k === ""} count={matched.length} label="Все" onClick={() => go({ k: "" })} />
          {shelves.map((shelf) => (
            <ShelfButton
              key={shelf.key}
              active={search.k === shelf.key}
              count={shelf.count}
              label={shelf.key}
              onClick={() => go({ k: shelf.key })}
            />
          ))}
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-6xl lg:min-h-0 lg:flex-1 lg:grid-cols-[22rem_1fr]">
        <div className="border-line lg:overflow-y-auto lg:border-r">
          <details className="border-b border-line bg-bg px-4 py-3">
            <summary className="min-h-11 text-sm text-fg">
              Журнал этого браузера
              <span className="mt-1 block text-xs text-muted">
                открытий описи {summary.opens} · карточек {summary.cards} · копий {summary.copies} · выгрузок{" "}
                {summary.exports}
                {summary.lastExport ? ` · последняя ${formatWhen(summary.lastExport)}` : " · выгрузки ещё не было"}
              </span>
            </summary>
            {log.length === 0 ? (
              <p className="pt-3 text-sm text-muted">Пока пусто. Открытие описи запишется на этом компьютере.</p>
            ) : (
              <ul className="flex flex-col gap-2 pt-3">
                {log.slice(0, 8).map((event) => (
                  <li key={`${event.at}-${event.action}-${event.catalogNumber ?? ""}`} className="text-sm">
                    <span className="font-mono text-xs text-muted">{formatWhen(event.at)}</span>
                    <span className="mt-0.5 block text-fg">{actionLabel(event)}</span>
                  </li>
                ))}
              </ul>
            )}
            <p className="pt-3 text-xs text-pretty text-muted">
              Это не статистика всех ассистентов. Входа нет, поэтому чужие открытия сюда не попадают и не выдумываются.
              Журнал хранится только в этом браузере.
            </p>
          </details>

          {ordered.length === 0 ? (
            <p className="px-4 py-10 text-sm text-muted">В этом лоте ничего нет.</p>
          ) : (
            <ul>
              {(flatNumberShelf ? [{ key: search.k, label: "", items: ordered }] : groups).map((group) => (
                <li key={group.key}>
                  {group.label ? (
                    <h2 className="sticky top-0 border-b border-line bg-raised px-4 py-2 font-mono text-xs tracking-wide text-ok uppercase">
                      {group.label}
                      <span className="ml-2 text-muted">{group.items.length}</span>
                    </h2>
                  ) : null}
                  <ul>
                    {group.items.map((part) => {
                      const active = selected?.id === part.id;
                      return (
                        <li key={part.id} className="border-b border-line">
                          <Link
                            to="/"
                            search={{ ...search, id: part.id }}
                            className={
                              active
                                ? "flex min-h-14 flex-col gap-1 bg-raised px-4 py-3"
                                : "flex min-h-14 flex-col gap-1 px-4 py-3 hover:bg-raised"
                            }
                          >
                            <span className="flex items-center justify-between gap-3">
                              <span className="flex min-w-0 items-center gap-2">
                                <StatusDot status={part.status} titled={Boolean(part.title.trim())} />
                                <span className="truncate font-mono text-sm text-terra">{part.catalogNumber}</span>
                              </span>
                              <span className="shrink-0 text-xs text-muted">{part.quantityNote}</span>
                            </span>
                            <span className={part.title ? "truncate text-sm text-fg" : "truncate text-sm text-muted"}>
                              {part.title || "Слот пустой — ждёт досье"}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))}
            </ul>
          )}
        </div>

        <section className={selected ? "px-4 py-6 lg:overflow-y-auto lg:px-8" : "hidden"}>
          {selected ? (
            <PartView part={selected} onCopied={() => onCopied(selected)} onExported={() => onExportedCard(selected)} />
          ) : null}
        </section>
      </div>
    </div>
  );
}

function Fact({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="rounded-card border border-line bg-bg px-3 py-2">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-1 font-mono text-sm text-fg">{value}</dd>
      {hint ? <p className="mt-1 text-xs text-muted">{hint}</p> : null}
    </div>
  );
}

function FilterChip({
  search,
  value,
  label,
}: {
  search: CatalogSearch;
  value: StatusFilter;
  label: string;
}) {
  const on = search.f === value;
  return (
    <Link
      to="/"
      search={{ ...search, f: value, id: search.id }}
      className={
        on
          ? "inline-flex min-h-11 items-center rounded-full bg-terra px-4 text-sm font-medium text-ink"
          : "inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm text-fg"
      }
    >
      {label}
    </Link>
  );
}

function SortChip({
  search,
  value,
  label,
}: {
  search: CatalogSearch;
  value: SortKey;
  label: string;
}) {
  const on = search.s === value;
  return (
    <Link
      to="/"
      search={{ ...search, s: value }}
      className={
        on
          ? "inline-flex min-h-11 items-center rounded-full bg-terra px-4 text-sm font-medium text-ink"
          : "inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm text-fg"
      }
    >
      {label}
    </Link>
  );
}

function ShelfButton({
  active,
  label,
  count,
  onClick,
}: {
  active: boolean;
  label: string;
  count: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={
        active
          ? "inline-flex min-h-11 shrink-0 items-center gap-1 rounded-card bg-terra px-3 font-mono text-sm font-medium text-ink"
          : "inline-flex min-h-11 shrink-0 items-center gap-1 rounded-card border border-line px-3 font-mono text-sm text-fg"
      }
    >
      {label}
      <span className={active ? "text-ink/70" : "text-muted"}>{count}</span>
    </button>
  );
}

function StatusDot({ status, titled }: { status: PartRecord["status"]; titled: boolean }) {
  const tone = status === "dossier" ? "bg-ok" : titled ? "bg-terra" : "bg-line";
  const label = status === "dossier" ? "досье" : titled ? "есть название" : "пустой слот";
  return <span className={`size-2 shrink-0 rounded-full ${tone}`} title={label} aria-hidden="true" />;
}

function downloadJson(payload: unknown, filename: string) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
```

### `src/components/catalog/part-view.tsx`

sha256 `d73dc1d903a006f60f1dc2c888ad2cf03a2d214111dee9dc1d972dc99bcb1b78` · 5896 байт

```tsx
import { useState } from "react";
import { Check, Copy, Download, ExternalLink, ImageOff } from "lucide-react";
import type { PartRecord } from "@/catalog/types";

function PhotoFrame({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="flex aspect-video items-center justify-center gap-2 rounded-card border border-line bg-raised px-4 text-center text-sm text-muted">
        <ImageOff className="size-4 shrink-0" aria-hidden="true" />
        Источник фото не отдал файл
      </div>
    );
  }
  return (
    <a href={src} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-card border border-line bg-raised">
      <img
        src={src}
        alt={alt}
        className="aspect-video w-full object-cover"
        onError={() => setFailed(true)}
      />
    </a>
  );
}

export function PartView({
  part,
  onCopied,
  onExported,
}: {
  part: PartRecord;
  onCopied: () => void;
  onExported: () => void;
}) {
  const [copied, setCopied] = useState(false);

  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(part.catalogNumber);
      setCopied(true);
      onCopied();
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <article className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={
              part.status === "dossier"
                ? "rounded-full bg-ok/15 px-3 py-1 text-xs font-medium text-ok"
                : "rounded-full bg-raised px-3 py-1 text-xs font-medium text-muted"
            }
          >
            {part.status === "dossier" ? "Досье загружено" : "Каркас, ждёт ZIP"}
          </span>
          <span className="font-mono text-xs text-muted">{part.updatedAt}</span>
        </div>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="font-mono text-2xl font-medium tracking-tight text-balance text-terra">
            {part.catalogNumber}
          </h1>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={copyNumber}
              className="inline-flex min-h-11 items-center gap-2 rounded-card border border-line bg-raised px-3 text-sm text-fg"
            >
              {copied ? <Check className="size-4 text-ok" /> : <Copy className="size-4 text-terra" />}
              {copied ? "Скопирован" : "Номер"}
            </button>
            <button
              type="button"
              onClick={onExported}
              className="inline-flex min-h-11 items-center gap-2 rounded-card border border-line bg-raised px-3 text-sm text-fg"
            >
              <Download className="size-4 text-terra" aria-hidden="true" />
              Карточка
            </button>
          </div>
        </div>
        <p className="text-lg font-medium text-balance">
          {part.title || "Название появится из досье"}
        </p>
        <p className="text-sm text-muted">
          Количество: <span className="text-fg">{part.quantityNote}</span>
          {part.quantity != null ? ` · ${part.quantity}` : ""}
        </p>
      </header>

      <section className="flex flex-col gap-2">
        <h2 className="text-xs font-medium tracking-wide text-muted uppercase">Описание</h2>
        {part.body ? (
          <div className="flex flex-col gap-3 text-pretty text-sm leading-6">
            {part.body.split("\n").map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
        ) : (
          <p className="text-pretty text-sm leading-6 text-muted">
            Текстового описания ещё нет. Содержимое приедет архивом в этот же слот.
          </p>
        )}
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xs font-medium tracking-wide text-muted uppercase">Фото</h2>
        {part.photos.length > 0 ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {part.photos.map((photo) => (
              <figure key={photo.src} className="flex flex-col gap-2">
                <PhotoFrame src={photo.src} alt={photo.alt} />
                <figcaption className="text-xs text-muted">
                  {photo.role === "part" ? "Фото позиции" : "Референс"} · {photo.alt}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <p className="rounded-card border border-dashed border-line px-4 py-6 text-sm text-muted">
            Фото ещё не приложены.
          </p>
        )}
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-xs font-medium tracking-wide text-muted uppercase">Ссылки</h2>
        {part.links.length > 0 ? (
          <ul className="flex flex-col gap-2">
            {part.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-sm text-terra underline-offset-4 hover:underline"
                >
                  <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted">Ссылок в карточке нет.</p>
        )}
      </section>
    </article>
  );
}
```

### `src/styles.css`

sha256 `6efca4ff94e71b5b538370c65211245298347bb72f47ce3d5bf72d1be67cdae2` · 1262 байт

```css
@import "tailwindcss";
@import "@fontsource/ibm-plex-sans/400.css";
@import "@fontsource/ibm-plex-sans/500.css";
@import "@fontsource/ibm-plex-sans/600.css";
@import "@fontsource/ibm-plex-sans/cyrillic-400.css";
@import "@fontsource/ibm-plex-sans/cyrillic-500.css";
@import "@fontsource/ibm-plex-sans/cyrillic-600.css";
@import "@fontsource/ibm-plex-mono/500.css";

@theme {
  --font-sans: "IBM Plex Sans", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;
  --color-bg: #1e2124;
  --color-surface: #272b2f;
  --color-raised: #31363b;
  --color-fg: #d5d8d2;
  --color-muted: #8e948c;
  --color-line: #3d444a;
  --color-terra: #c46b4e;
  --color-ink: #1e2124;
  --color-ok: #87a37f;
  --radius-card: 0.75rem;
}

@layer base {
  html {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body {
    background: var(--color-bg);
    color: var(--color-fg);
    font-family: var(--font-sans);
    line-height: 1.5;
  }

  button:not(:disabled),
  [role="button"]:not(:disabled),
  summary {
    cursor: pointer;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

### `src/routes/index.tsx`

sha256 `aa19d5a05beed65633fd50877c280ad5bf518a5ce58a6a910596576cbf8ce337` · 462 байт

```tsx
import { createFileRoute } from "@tanstack/react-router";
import { CatalogDesk } from "@/components/catalog/desk";
import { findPart, parseCatalogSearch } from "@/catalog";

export const Route = createFileRoute("/")({
  validateSearch: parseCatalogSearch,
  component: Home,
});

function Home() {
  const search = Route.useSearch();
  const selected = search.id ? findPart(search.id) : undefined;
  return <CatalogDesk search={search} selected={selected} />;
}
```

### `src/routes/__root.tsx`

sha256 `78a62b4c94e4a0732603beed281ef26f3cbe8c6cd94d277d9f513d6ffb311c14` · 1235 байт

```tsx
import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";

const APP_NAME = "DataStock";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      { name: "description", content: "Открытый каталог карточек запчастей DataStock" },
      { name: "theme-color", content: "#1e2124" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: () => (
    <html lang="ru" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
```

### `src/router.tsx`

sha256 `0b72f2ad19d5a6e60d1e699d2fe0e4c0a2fa00d88881314e51a0e79fb1541611` · 382 байт

```tsx
import { createRouter } from "@tanstack/react-router";
import { AppErrorComponent } from "@/lib/error-component";
import { previewPathRewrite } from "@/lib/preview-path-prefix";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
  return createRouter({
    routeTree,
    rewrite: previewPathRewrite(),
    defaultErrorComponent: AppErrorComponent,
  });
}
```

### `src/routes/api/catalog[.]json.ts`

sha256 `334cea0e8eaa4791ae463bd175d6d543c8500df429a40d6d2d29a38da92459ce` · 278 байт

```ts
import { createFileRoute } from "@tanstack/react-router";
import { catalogDocument, machineJson } from "@/catalog/machine";

export const Route = createFileRoute("/api/catalog.json")({
  server: {
    handlers: {
      GET: () => machineJson(catalogDocument()),
    },
  },
});
```

### `src/routes/api/parts.$id.ts`

sha256 `f864d6edfc56112b7223b3dac1da2677e36a1b9eba85b8f166b685c0dbb81cb2` · 408 байт

```ts
import { createFileRoute } from "@tanstack/react-router";
import { machineJson, slotDocument } from "@/catalog/machine";

export const Route = createFileRoute("/api/parts/$id")({
  server: {
    handlers: {
      GET: ({ params }) => {
        const id = decodeURIComponent(params.id);
        const result = slotDocument(id);
        return machineJson(result.body, result.status);
      },
    },
  },
});
```

### `src/routes/api/search.ts`

sha256 `5744fb4320ebfe9be9c003a0db02722e9d8c5bae35d4aa58c6af37498662299a` · 384 байт

```ts
import { createFileRoute } from "@tanstack/react-router";
import { machineJson, searchDocument } from "@/catalog/machine";

export const Route = createFileRoute("/api/search")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const query = new URL(request.url).searchParams.get("q") ?? "";
        return machineJson(searchDocument(query));
      },
    },
  },
});
```

### `vercel.json`

sha256 `a1a393adfd27d2bc0e1b449146fd592e300c9d306bb853159e8ed58d44961d92` · 105 байт

```json
{
  "installCommand": "npm install --omit=dev --no-audit --no-fund",
  "buildCommand": "npm run build"
}
```

### `package.json`

sha256 `98d14cf3b80a8d01342f84b0fa3e2f5bc27f8b6febbedd4c57338da86092fcdb` · 3628 байт

```json
{
  "name": "app-builder-workspace",
  "private": true,
  "sideEffects": false,
  "type": "module",
  "overrides": {
    "nf3": "0.3.17"
  },
  "scripts": {
    "dev": "node scripts/with-app-env.mjs vite dev --host 0.0.0.0 --port 8080",
    "build": "node scripts/with-app-env.mjs vite build && npm run db:migrate",
    "db:migrate": "node scripts/migrate.mjs",
    "build:dev": "node scripts/with-app-env.mjs vite build --mode development",
    "preview": "node scripts/with-app-env.mjs vite preview",
    "preview:restart": "node scripts/preview.mjs restart",
    "preview:stop": "node scripts/preview.mjs stop",
    "typecheck": "tsc --noEmit",
    "check:auth": "node scripts/check-auth-invariant.mjs",
    "test": "node --test 'scripts/**/*.test.mjs' && node --experimental-strip-types --test src/lib/app-data/app-data.test.ts src/lib/app-data/readiness-schedule.test.ts src/lib/auth/gate-identity.test.ts src/lib/auth/sign-in-gate.test.ts src/lib/preview-path-prefix.test.ts",
    "lint": "eslint .",
    "format": "prettier --write ."
  },
  "dependencies": {
    "@electric-sql/pglite": "^0.5.4",
    "@fontsource/ibm-plex-mono": "^5.3.0",
    "@fontsource/ibm-plex-sans": "^5.3.0",
    "@hookform/resolvers": "^5.7.0",
    "@radix-ui/react-accordion": "^1.2.12",
    "@radix-ui/react-alert-dialog": "^1.1.15",
    "@radix-ui/react-avatar": "^1.1.11",
    "@radix-ui/react-checkbox": "^1.3.3",
    "@radix-ui/react-collapsible": "^1.1.12",
    "@radix-ui/react-dialog": "^1.1.15",
    "@radix-ui/react-dropdown-menu": "^2.1.16",
    "@radix-ui/react-label": "^2.1.8",
    "@radix-ui/react-popover": "^1.1.15",
    "@radix-ui/react-progress": "^1.1.8",
    "@radix-ui/react-radio-group": "^1.3.8",
    "@radix-ui/react-scroll-area": "^1.2.10",
    "@radix-ui/react-select": "^2.2.6",
    "@radix-ui/react-separator": "^1.1.8",
    "@radix-ui/react-slider": "^1.3.6",
    "@radix-ui/react-slot": "^1.2.4",
    "@radix-ui/react-switch": "^1.2.6",
    "@radix-ui/react-tabs": "^1.1.13",
    "@radix-ui/react-toggle": "^1.1.10",
    "@radix-ui/react-toggle-group": "^1.1.11",
    "@radix-ui/react-tooltip": "^1.2.8",
    "@tailwindcss/vite": "^4.3.0",
    "@tanstack/react-query": "^5.101.0",
    "@tanstack/react-router": "^1.170.0",
    "@tanstack/react-start": "^1.168.60",
    "@tanstack/react-table": "^8.21.0",
    "@tanstack/router-plugin": "^1.168.0",
    "@vitejs/plugin-react": "^5.2.0",
    "better-auth": "~1.6.30",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "cmdk": "^1.1.1",
    "date-fns": "^4.0.0",
    "jose": "6.2.9",
    "kysely": "^0.28.5",
    "lightningcss": "^1.28.0",
    "lucide-react": "^0.510.0",
    "nitro": "3.0.260610-beta",
    "pg": "^8.16.3",
    "react": "^19.2.0",
    "react-day-picker": "^9.14.0",
    "react-dom": "^19.2.0",
    "react-hook-form": "^7.54.0",
    "react-resizable-panels": "^4.6.5",
    "recharts": "^2.13.0",
    "sonner": "^2.0.7",
    "tailwind-merge": "^3.5.0",
    "tailwindcss": "^4.3.0",
    "tw-animate-css": "^1.3.4",
    "typescript": "^5.7.0",
    "vaul": "^1.1.2",
    "vite": "^8.2.0",
    "zod": "^4.4.0",
    "zustand": "^5.0.0"
  },
  "devDependencies": {
    "@eslint/js": "^9.20.0",
    "@types/node": "^22.16.5",
    "@types/pg": "^8.11.10",
    "@types/react": "^19.2.0",
    "@types/react-dom": "^19.2.0",
    "eslint": "^9.20.0",
    "eslint-config-prettier": "^10.1.1",
    "eslint-plugin-prettier": "^5.2.6",
    "eslint-plugin-react-hooks": "^5.2.0",
    "eslint-plugin-react-refresh": "^0.4.20",
    "globals": "^15.15.0",
    "playwright": "^1.62.0",
    "prettier": "^3.4.0",
    "typescript-eslint": "^8.56.1"
  }
}
```

### `tsconfig.json`

sha256 `c012eed772311bb5afef8019dca71856a7f42fc6171b957e6063ce1ecf2544ff` · 753 байт

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": [
      "ES2022",
      "DOM",
      "DOM.Iterable"
    ],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "isolatedModules": true,
    "skipLibCheck": true,
    // `src/lib/db.ts` imports scripts/migration-plan.mjs; checkJs types the
    // implementation itself instead of a hand-written declaration beside it.
    "allowJs": true,
    "checkJs": true,
    "noEmit": true,
    "resolveJsonModule": true,
    "types": [
      "vite/client",
      "node"
    ],
    "baseUrl": ".",
    "paths": {
      "@/*": [
        "./src/*"
      ]
    },
    "allowImportingTsExtensions": true
  },
  "include": [
    "src",
    "server"
  ]
}
```

### `vite.config.ts`

sha256 `5451c22b17e7d8408674909b3d231f0ae4a4d017b740491ce7df008d961a7eee` · 6750 байт

```ts
import { readdirSync } from "node:fs";
import { join } from "node:path";
import type { Plugin } from "vite";
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { nitro } from "nitro/vite";
// @ts-expect-error JS plugin alongside the TS vite config
import { grokPwaPlugin } from "./scripts/grok-pwa-plugin.mjs";
// @ts-expect-error JS plugin alongside the TS vite config
import { appEnvPlugin } from "./scripts/app-env-plugin.mjs";
import { isMigrationFile } from "./scripts/migration-plan.mjs";

/** The files `src/lib/db.ts` globs — same directory, same non-recursive scope. */
function hasGlobbedMigrations(root: string): boolean {
  try {
    return readdirSync(join(root, "migrations")).some(isMigrationFile);
  } catch {
    return false;
  }
}

/**
 * Finish PGLite bootstrap during dev-server setup (before traffic). Vite awaits
 * async `configureServer` hooks. Production: `src/lib/db` kicks `ensureDbReady`
 * on import.
 *
 * Vite awaiting the hook puts this on time-to-first-render, so an app with no
 * migrations — no schema to apply — skips it entirely rather than paying for a
 * PGLite instance it never queries.
 */
function pgliteBootstrapPlugin(): Plugin {
  return {
    name: "app-builder:pglite-bootstrap",
    apply: "serve",
    async configureServer(server) {
      if (!hasGlobbedMigrations(server.config.root)) return;
      try {
        const mod = (await server.ssrLoadModule("/src/lib/db.ts")) as {
          ensureDbReady?: () => Promise<void>;
        };
        if (typeof mod.ensureDbReady === "function") {
          await mod.ensureDbReady();
        }
      } catch (err) {
        console.error("[app-builder] DB bootstrap failed:", err);
        throw err;
      }
    },
  };
}

/**
 * Live-preview OAuth popup — handled HERE so the agent never has to create a
 * `/auth/popup` route (and cannot break it by scaffolding a React page that
 * paints the full app shell in the popup).
 *
 * `signIn` (client.ts) opens `/auth/popup?providerId=…` in a top-level window.
 * This middleware runs before TanStack Start, calls `handleAuthPopupRequest`,
 * and returns the 302 / completion HTML. Deployed apps do not use the popup
 * (full-page OAuth redirect), so `apply: "serve"` is enough.
 */
function authPopupPlugin(): Plugin {
  return {
    name: "app-builder:auth-popup",
    apply: "serve",
    configureServer(server) {
      // Register immediately (not in a returned post-hook) so we run BEFORE
      // TanStack Start / the SPA HTML fallback. A model-authored
      // `src/routes/auth/popup.tsx` React page must never win this path.
      server.middlewares.use(async (req, res, next) => {
        try {
          const rawUrl = req.url ?? "";
          const pathOnly = rawUrl.split("?", 1)[0] ?? "";
          if (pathOnly !== "/auth/popup") {
            next();
            return;
          }
          if ((req.method ?? "GET").toUpperCase() !== "GET") {
            res.statusCode = 405;
            res.setHeader("content-type", "text/plain; charset=utf-8");
            res.end("Method Not Allowed");
            return;
          }

          const host = String(
            req.headers["x-forwarded-host"] ?? req.headers.host ?? "localhost:8080",
          );
          const proto = String(
            req.headers["x-forwarded-proto"] ??
              ((req.socket as { encrypted?: boolean } | undefined)?.encrypted ? "https" : "http"),
          );
          const requestHeaders = new Headers();
          for (const [key, value] of Object.entries(req.headers)) {
            if (value === undefined) continue;
            if (Array.isArray(value)) {
              for (const v of value) requestHeaders.append(key, v);
            } else {
              requestHeaders.set(key, value);
            }
          }
          // Ensure Host is the public preview host so Better Auth's dynamic
          // baseURL / redirect_uri match the popup origin.
          if (!requestHeaders.has("host")) requestHeaders.set("host", host);

          const request = new Request(`${proto}://${host}${rawUrl}`, {
            method: "GET",
            headers: requestHeaders,
          });

          const mod = (await server.ssrLoadModule("/src/lib/auth/popup.server.ts")) as {
            handleAuthPopupRequest: (req: Request) => Promise<Response>;
          };
          const response = await mod.handleAuthPopupRequest(request);

          res.statusCode = response.status;
          // Preserve multiple Set-Cookie headers (OAuth state + session).
          const setCookies =
            typeof response.headers.getSetCookie === "function"
              ? response.headers.getSetCookie()
              : [];
          response.headers.forEach((value, key) => {
            if (key.toLowerCase() === "set-cookie") return;
            res.setHeader(key, value);
          });
          for (const cookie of setCookies) {
            res.appendHeader("set-cookie", cookie);
          }
          const body = Buffer.from(await response.arrayBuffer());
          res.end(body);
        } catch (err) {
          console.error("[app-builder] /auth/popup handler failed:", err);
          if (!res.headersSent) {
            res.statusCode = 500;
            res.setHeader("content-type", "text/plain; charset=utf-8");
            res.end("auth popup failed");
          }
        }
      });
    },
  };
}

// `0.0.0.0:8080` is the live-preview contract — don't change host/port.
// The dev server starts once `src/router.tsx` and `src/routes/` exist — see
// AGENTS.md § "First scaffold".
export default defineConfig(({ command, isPreview }) => ({
  server: {
    host: "0.0.0.0",
    port: 8080,
    strictPort: true,
  },
  preview: {
    host: "127.0.0.1",
    port: 8081,
    strictPort: true,
  },
  resolve: { tsconfigPaths: true },
  plugins: [
    pgliteBootstrapPlugin(),
    // Before tanstackStart so /auth/popup never falls through to the SPA.
    authPopupPlugin(),
    // Dev-only /__app-env, read by scripts/check-auth-invariant.mjs.
    appEnvPlugin(),
    // PWA head + ?install=1 tutorial page; runs before Start/Nitro.
    grokPwaPlugin(),
    tailwindcss(),
    tanstackStart(),
    ...(command === "build" || isPreview
      ? [
          nitro({
            preset: "vercel",
            // Auto-registers server/middleware/* (the PWA install page +
            // manifest + head-tag middleware). Nitro v3 defaults serverDir to
            // false, so removing this silently unwires /?install=1 on deploys.
            serverDir: "./server",
          }),
        ]
      : []),
    viteReact(),
  ],
}));
```

