# Les technologies de SpecsCore

Une pile technologique réunit les outils qui servent à construire et exploiter un produit. SpecsCore est un format ouvert Markdown et YAML pour les spécifications logicielles ; ce site les rend accessibles aux personnes et aux outils.

## Ce site web

Un petit générateur Node.js produit la documentation en HTML et une version Markdown aux octets stables pour chaque page. Astro construit la page d’accueil et ses traductions. Les ressources statiques sont servies par Cloudflare Workers. Le générateur maison laisse le Markdown brut accessible aux agents et aux outils en ligne de commande.

## Le produit

Le [format SpecsCore](https://github.com/specscore/specscore) conserve fonctions, exigences, plans et critères d’acceptation dans des fichiers versionnés ; sa spécification et sa documentation sont sous [CC BY 4.0](https://github.com/specscore/specscore/blob/main/LICENSE). La [CLI de référence](https://github.com/specscore/specscore-cli), distincte, vérifie et parcourt ces fichiers sous [Apache-2.0](https://github.com/specscore/specscore-cli/blob/main/LICENSE).

## Nos outils ici

Nous utilisons la CLI SpecsCore pour vérifier l’arbre de spécifications de ce dépôt. Le générateur du site sert les mêmes sources Markdown en HTML et en fichiers bruts, pour les lecteurs comme pour les agents.

## Projets liés

[Synchestra](https://synchestra.io/) utilise le format pour coordonner des agents. [DataTug](https://datatug.app/), [MeaningGraph](https://meaninggraph.io/) et [CodeGrapher](https://codegrapher.dev/) sont des projets liés.

[English](https://specscore.org/about/tech-stack/) · [Español](https://specscore.org/es/about/tech-stack/) · [Deutsch](https://specscore.org/de/about/tech-stack/) · [Français](https://specscore.org/fr/about/tech-stack/) · [Italiano](https://specscore.org/it/about/tech-stack/) · [Polski](https://specscore.org/pl/about/tech-stack/) · [Português](https://specscore.org/pt-br/about/tech-stack/) · [Русский](https://specscore.org/ru/about/tech-stack/) · [Türkçe](https://specscore.org/tr/about/tech-stack/) · [Українська](https://specscore.org/uk/about/tech-stack/) · [日本語](https://specscore.org/ja/about/tech-stack/) · [简体中文](https://specscore.org/zh-cn/about/tech-stack/) · [繁體中文](https://specscore.org/zh-tw/about/tech-stack/) · [한국어](https://specscore.org/ko/about/tech-stack/)
