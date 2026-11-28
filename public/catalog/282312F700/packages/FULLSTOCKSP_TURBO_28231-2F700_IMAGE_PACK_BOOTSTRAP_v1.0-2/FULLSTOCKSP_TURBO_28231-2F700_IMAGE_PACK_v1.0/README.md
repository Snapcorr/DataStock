# FULLSTOCKSP — Turbo 28231-2F700 image pack (bootstrap)

## Что это

Это загрузочный пакет для формирования отдельного ZIP с фотографиями турбокомпрессора NOMPARTS 282312F700N и превью пяти модельных направлений.

**Важно:** в текущем bootstrap ZIP нет бинарных файлов фотографий. Среда, в которой пакет был собран, не имеет прямого доступа к внешним сайтам. Поэтому ZIP содержит проверенные прямые URL, источники, лицензии/статусы прав и скрипт загрузки. Не выдаём ссылки за уже сохранённые фото.

## Как получить настоящий фотоархив (Windows)

1. Распаковать этот ZIP в любую папку.
2. Дважды щёлкнуть `download_assets.bat`.
3. Скрипт скачает фотографии в `assets/images/part/` и `assets/images/vehicles/`.
4. Скрипт проверит, что файлы не пустые и похожи на JPEG.
5. Скрипт сформирует `FULLSTOCKSP_TURBO_28231-2F700_IMAGES_v1.0.zip` и файл SHA-256 рядом с собой.
6. Из итогового ZIP взять папку `assets/` и вложить её в основной пакет по пути `parts/nomparts-28231-2f700/assets/`.

Если Windows блокирует запуск, открыть PowerShell в папке пакета и выполнить:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\download_assets.ps1
```

## Структура итогового фотоархива

```text
assets/
  images/
    part/
      turbo_28231-2f700_neutral_reference_dieselok.jpg
      turbo_nomparts_282312f700n_dvs_packaging_reference.jpg
    vehicles/
      hyundai_santa_fe_dm.jpg
      hyundai_ix35_lm.jpg
      hyundai_tucson_tl_conditional.jpg
      kia_sportage_sl.jpg
      kia_sorento_xm.jpg
    images_manifest.json
```

## Визуальные статусы

- `turbo_..._neutral_reference_dieselok.jpg` — нейтральный референс турбины 28231-2F700; бренд NOMPARTS именно этого экземпляра не подтверждён.
- `turbo_nomparts_..._dvs_packaging_reference.jpg` — фотография позиции NOMPARTS, но в кадре есть фирменная упаковка; это не чистый баннерный исходник.
- Превью автомобилей показывают кузов/поколение, а не двигатель и не техническую применимость.
- Tucson TL оставлен условным: применимость конкретной турбины требует VIN/OEM-сверки.

## Права

Условия использования каждого изображения записаны в `assets_manifest.json`. Изображения Wikimedia Commons имеют указанные лицензии и требуют соблюдения условий лицензии. У фотографий продавцов DVS и Diesel-OK лицензия на повторное использование не установлена: хранить как внутренние исследовательские референсы; для рекламы и публичного распространения предварительно получить разрешение.
