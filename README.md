# DataStock

Единый портал каталожных номеров запчастей (PairParts).

## Структура (золотой стандарт)

```
DataStock/
├── index.html
├── styles.css
├── public/
│   ├── data/
│   │   └── parts.json          ← все позиции
│   └── photos/
│       └── {catalogNumber}/    ← фото по номерам
└── README.md
```

## Формат parts.json

```json
{
  "catalogNumber": "13270-6N201",
  "quantity": 1,
  "quantityNote": "1 шт.",
  "description": "Полное описание (будет загружено из ZIP)",
  "photos": ["/photos/13270-6N201/1.jpg"],
  "updatedAt": "2026-11-27"
}
```

- `catalogNumber` — уникальный ключ
- `quantity` + `quantityNote` — пометка количества
- `description` — большой текст
- `photos` — массив путей к фото (относительные)

## Как обновлять данные

1. Получаем ZIP с расшифровками и фото.
2. Раскладываем фото в `public/photos/{номер}/`
3. Обновляем `description` и `photos` в `parts.json`
4. Коммит → push → Vercel автоматически деплоит

Фото всегда доступны по прямой ссылке и легко выгружаются.

## Деплой

Репозиторий готов к импорту в Vercel:
https://vercel.com/new

Выбрать этот репозиторий → Deploy.

---

Всего позиций на старте: **180**
