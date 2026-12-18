# Die Technik hinter SpecsCore

Ein Tech-Stack ist die Sammlung von Werkzeugen, mit denen ein Produkt gebaut und betrieben wird. SpecsCore ist ein offenes Markdown- und YAML-Format für Software-Spezifikationen; diese Website macht sie für Menschen und Werkzeuge zugänglich.

## Diese Website

Ein kleiner Node.js-Generator erstellt aus der Dokumentation HTML und eine bytegleiche Markdown-Datei für jede Seite. Astro baut die Startseite und ihre Übersetzungen. Cloudflare Workers stellt die statischen Dateien bereit. Der eigene Generator hält das ursprüngliche Markdown für Agenten und Kommandozeilenwerkzeuge direkt erreichbar.

## Das Produkt

Das [SpecsCore-Format](https://github.com/specscore/specscore) speichert Features, Anforderungen, Pläne und Akzeptanzkriterien als versionierte Dateien; Spezifikation und Dokumentation stehen unter [CC BY 4.0](https://github.com/specscore/specscore/blob/main/LICENSE). Die separate [Referenz-CLI](https://github.com/specscore/specscore-cli) prüft und durchsucht diese Dateien unter [Apache-2.0](https://github.com/specscore/specscore-cli/blob/main/LICENSE).

## Unsere Werkzeuge hier

Wir prüfen den Spezifikationsbaum dieses Repositorys mit der SpecsCore-CLI. Der Website-Generator stellt dieselben Markdown-Quellen als HTML und als Rohdateien bereit, damit sowohl Leser als auch Agenten damit arbeiten können.

## Verwandte Projekte

[Synchestra](https://synchestra.io/) nutzt das Format zur Koordination von Agenten. [DataTug](https://datatug.app/), [MeaningGraph](https://meaninggraph.io/) und [CodeGrapher](https://codegrapher.dev/) gehören zum verwandten Ökosystem.

[English](https://specscore.org/about/tech-stack/) · [Español](https://specscore.org/es/about/tech-stack/) · [Deutsch](https://specscore.org/de/about/tech-stack/) · [Français](https://specscore.org/fr/about/tech-stack/) · [Italiano](https://specscore.org/it/about/tech-stack/) · [Polski](https://specscore.org/pl/about/tech-stack/) · [Português](https://specscore.org/pt-br/about/tech-stack/) · [Русский](https://specscore.org/ru/about/tech-stack/) · [Türkçe](https://specscore.org/tr/about/tech-stack/) · [Українська](https://specscore.org/uk/about/tech-stack/) · [日本語](https://specscore.org/ja/about/tech-stack/) · [简体中文](https://specscore.org/zh-cn/about/tech-stack/) · [繁體中文](https://specscore.org/zh-tw/about/tech-stack/) · [한국어](https://specscore.org/ko/about/tech-stack/)
