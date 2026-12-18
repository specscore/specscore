# Технологии SpecsCore

Технологический стек — это набор инструментов, с помощью которых создают и запускают продукт. SpecsCore — открытый формат Markdown и YAML для спецификаций ПО; этот сайт делает их доступными людям и инструментам.

## Этот сайт

Небольшой генератор на Node.js выпускает документацию в HTML и побайтово стабильную копию Markdown для каждой страницы. Astro собирает главную страницу и её переводы. Статические файлы обслуживает Cloudflare Workers. Собственный генератор оставляет исходный Markdown доступным агентам и утилитам командной строки.

## Продукт

[Формат SpecsCore](https://github.com/specscore/specscore) хранит функции, требования, планы и критерии приёмки в версионируемых файлах; спецификация и документация распространяются по [CC BY 4.0](https://github.com/specscore/specscore/blob/main/LICENSE). Отдельная [эталонная CLI](https://github.com/specscore/specscore-cli) проверяет и просматривает эти файлы по лицензии [Apache-2.0](https://github.com/specscore/specscore-cli/blob/main/LICENSE).

## Наши инструменты здесь

Мы используем CLI SpecsCore для проверки дерева спецификаций этого репозитория. Генератор сайта отдаёт тот же Markdown как HTML и как исходные файлы — для читателей и агентов.

## Связанные проекты

[Synchestra](https://synchestra.io/) использует формат для координации задач агентов. [DataTug](https://datatug.app/), [MeaningGraph](https://meaninggraph.io/) и [CodeGrapher](https://codegrapher.dev/) — связанные проекты.

[English](https://specscore.org/about/tech-stack/) · [Español](https://specscore.org/es/about/tech-stack/) · [Deutsch](https://specscore.org/de/about/tech-stack/) · [Français](https://specscore.org/fr/about/tech-stack/) · [Italiano](https://specscore.org/it/about/tech-stack/) · [Polski](https://specscore.org/pl/about/tech-stack/) · [Português](https://specscore.org/pt-br/about/tech-stack/) · [Русский](https://specscore.org/ru/about/tech-stack/) · [Türkçe](https://specscore.org/tr/about/tech-stack/) · [Українська](https://specscore.org/uk/about/tech-stack/) · [日本語](https://specscore.org/ja/about/tech-stack/) · [简体中文](https://specscore.org/zh-cn/about/tech-stack/) · [繁體中文](https://specscore.org/zh-tw/about/tech-stack/) · [한국어](https://specscore.org/ko/about/tech-stack/)
