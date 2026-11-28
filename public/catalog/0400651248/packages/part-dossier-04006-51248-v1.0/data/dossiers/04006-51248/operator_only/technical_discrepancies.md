# OPERATOR-ONLY — TECHNICAL DISCREPANCIES LOG

**Досье:** FS-04006-51248 | **Версия:** 1.0  
Назначение: внутренний аудит расхождений и ограничений. Не является текстом коммерческого объявления.

## TC-001 — Различие национальных списков моделей
- Vietnam MOIT: RX200t AGL25L-AWTGZ и RX350 GGL25L-AWZGB; здесь 04006-51248 прямо указан как replacement part.
- Lexus Japan Recall 3892: RX200t AGL20W/AGL25W и RX450h GYL20W/GYL25W.
- China: RX200t и RX450h, без полных модельных кодов в краткой таблице.
- Australia: RX family, около 113 автомобилей, без полного разреза по кодам.
Национальные записи сохранены раздельными строками application-matrix.csv.

## TC-002 — Опечатка в дате RX350 во вьетнамской публикации
- MOIT (S01) содержит 28.11.2016–16.02.2016.
- Vĩnh Long Online / TTXVN (S02) указывает 28.11.2015–16.02.2016.
- В основной матрице использована дата S02; исходное расхождение сохранено здесь.

## TC-003 — Различие формулировок дефекта
- Lexus Japan: improperly welded high-pressure gas sealing valve; reduced opening pressure; unintended gas release.
- MOIT Vietnam: retaining disc in hybrid inflator may not be correctly welded/assembled; disc membrane may rupture and gas may escape.
- Lexus Australia: improper welding and/or misassembly of hybrid inflator; partial inflation.
- China: improper welding of high-pressure gas sealing valve.
Общая формулировка использована в чистовом досье; национальные формулировки остаются в источниках.

## TC-004 — Торговая маркировка RX3
Allegro (S16) и Autodil (S17) используют Lexus RX 3 / RX3 рядом с номером. Официальные кампании и коды относятся к RX четвёртого поколения AL20. RX3 сохранён в user-language/SEO bank только как реально встречающийся торговый запрос, не как техническая применимость.

## TC-005 — Штатные номера passenger airbag module не равны service kit
LexusPartsNow (S19/S20) показывает 73960-0E090/091 и 73960-0E100/101 как штатные passenger airbag module references. В доступных источниках нет прямой связи этих номеров с 04006-51248. Поэтому они оставлены как related catalog references, не как кроссы.

## TC-006 — Различие торговых описаний комплекта
- ToyotaDXB: KIT AIR BAG ASSY.
- Japan Spare Parts: Kit, airbag assy.
- Stokavto: Ремкомплект подушки безопасности.
- APEX: Подушка.
- Volza: airbag repair kit.
Разные формулировки не раскрывают bill of materials.

## TC-007 — Визуальный комплект неполон по бинарным фотографиям
Найдены официальная схема Lexus Recall 3892, фото RX200t 2016 с CC BY 2.0 и внешние ссылки на фото RX350/RX450h. Точная фотография упаковки/комплекта 04006-51248 не обнаружена. Runtime не смог скачать внешние изображения как локальные файлы. ZIP содержит gallery.html, .url shortcuts, image-register.csv и локальную оригинальную схему. Ограничение отражено как WARN.

## TC-008 — Номер 89170-76340 в одной торговой декларации
Volza (S18) показывает 89170-76340 (airbag control unit) и 04006-51248 (airbag repair kit) в одной декларации. Совместная запись не означает, что 89170-76340 входит в комплект. Он отмечен как отдельный co-shipped reference.

## Закрытие
Расхождения отделены от основного досье. Коммерческому ассистенту указано не читать operator_only/ и не использовать этот файл для текстов объявления.
