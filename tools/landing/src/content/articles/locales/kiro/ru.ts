import type { Block, KiroArticleCopy } from '../../types.ts';

// Официальные страницы Kiro, прочитаны 10 декабря 2026 года.
const home = 'https://kiro.dev/';
const specs = 'https://kiro.dev/docs/specs/';
const feature = 'https://kiro.dev/docs/specs/feature-specs/';
const requirements = 'https://kiro.dev/docs/specs/feature-specs/requirements-first/';
const steering = 'https://kiro.dev/docs/steering/';
const hooks = 'https://kiro.dev/docs/hooks/';
const mcp = 'https://kiro.dev/docs/mcp/';
const acp = 'https://kiro.dev/docs/acp/';
const pricing = 'https://kiro.dev/pricing/';
const license = 'https://kiro.dev/license/';

const them = (a: string, href: string): Block[number] => ({ a, href, kind: 'them' });
const us = (a: string, href: string): Block[number] => ({ a, href, kind: 'us' });
const page = (a: string, href: string): Block[number] => ({ a, href });

export const kiro: KiroArticleCopy = {
  metaTitle: 'Что такое Kiro? IDE от AWS (2026) | SpecsCore',
  metaDescription:
    'Что такое Kiro? Агентная IDE от AWS для spec-driven development: спецификации Kiro, требования EARS и проверка формата SpecsCore в CI.',
  h1: 'Что такое Kiro? IDE от AWS для разработки по спецификациям',
  updated:
    'Обновлено: 10 декабря 2026. Факты о Kiro сверены с kiro.dev, документацией по спецификациям, steering, hooks и MCP, страницей цен и страницей лицензии 10 декабря 2026 года.',
  updatedDate: '2026-12-10',
  breadcrumb: 'Статьи',
  hero: [
    'Kiro — это агентная система инженерии на базе AI (artificial intelligence, искусственный интеллект). Она доступна как IDE (integrated development environment, интегрированная среда разработки), интерфейс командной строки (command-line interface, CLI), веб-интерфейс, мобильные приложения и Kiro Crew. Так её определяет раздел частых вопросов на ',
    them('главной странице Kiro', home),
    ', прочитанной 10 декабря 2026 года. Там же сказано, что Kiro создан и поддерживается Amazon Web Services (AWS) и что Kiro превращает запросы в исполняемые спецификации. Разработка по спецификациям (spec-driven development, SDD) — практика, при которой сначала записывают, что программа должна делать, и оставляют эту запись документом, с которым сверяют реализацию. Подробнее — в руководстве ',
    page('«Разработка по спецификациям»', '/spec-driven-development/'),
    '. Спецификации Kiro записывают поведение в EARS (Easy Approach to Requirements Syntax). Нотацию объясняет статья ',
    page('«Синтаксис требований EARS»', '/articles/ears-requirements/'),
    '. Непрерывная интеграция (continuous integration, CI) — автоматическая проверка каждого предлагаемого изменения. Model Context Protocol (MCP) — способ, которым Kiro подключает агента к внешним серверам инструментов. Agent Client Protocol (ACP) — способ, которым редактор подключается к агенту Kiro. JSON (JavaScript Object Notation) — текстовый формат файлов hooks и конфигурации MCP. Другие инструменты собраны в обзоре ',
    page('аналогов Kiro', '/ru/alternatives/kiro/'),
    '. Сравнение — ',
    page('SpecsCore vs Kiro', '/vs/kiro/'),
    '.',
  ],
  sections: [
    {
      id: 'what',
      title: 'Что такое Kiro',
      paragraphs: [
        [
          them('Главная страница', home),
          ' отвечает на вопрос «Что такое Kiro?» в одном месте: агентная система инженерии на базе AI, доступная через IDE, CLI, веб-интерфейс, мобильные приложения и Kiro Crew. Там сказано, что Kiro превращает запросы в исполняемые спецификации, проверяет корректность кода на ошибки, которые не ловят модульные тесты, и запускает параллельных агентов на больших кодовых базах. В блоке «Enterprise-ready» та же страница говорит, что Kiro создан и поддерживается AWS. В блоке «Built on open standards» она говорит, что агента Kiro можно привести в свои инструменты через ACP и использовать AGENTS.md, Skills, MCP и расширения Open VSX.',
        ],
        [
          'Документация ',
          them('ACP', acp),
          ' помечена «Page updated: December 8, 2026». Она говорит, что Agent Client Protocol соединяет редактор, приложение или собственную интеграцию с агентом Kiro. В качестве редакторов, совместимых с ACP, названы IDE JetBrains и Zed. Та же страница разделяет ACP и MCP: ACP соединяет клиент с агентом, MCP соединяет агента с внешними инструментами и данными.',
        ],
        [
          'Документация ',
          them('MCP', mcp),
          ' помечена «Page updated: November 27, 2026». Она говорит, что Model Context Protocol расширяет Kiro подключением к серверам, которые дают инструменты, промпты и ресурсы. Эти серверы перечисляет файл конфигурации рабочей области или пользователя. Там же сказано устанавливать серверы только из источников, которым можно доверять. Вместе со страницей ACP это опубликованное описание сторонних инструментов: серверы MCP, редакторы с ACP, такие как IDE JetBrains и Zed, а также AGENTS.md, Skills и расширения Open VSX с главной страницы. Цитируемые страницы не публикуют полную матрицу совместимости именованных расширений.',
        ],
        [
          them('Страница лицензии', license),
          ', прочитанная в тот же день, говорит, что Kiro IDE и Kiro CLI лицензируются как «AWS Content» по AWS Customer Agreement или другому письменному соглашению об использовании сервисов AWS и по AWS Intellectual Property License. Страница также называет компоненты других проектов внутри этих продуктов, включая Chromium в IDE и Bun в CLI, и лицензии этих компонентов. Лицензия самого продукта — условия AWS на этой странице.',
        ],
      ],
    },
    {
      id: 'specs',
      title: 'Как устроены спецификации Kiro',
      paragraphs: [
        [
          them('Документация по спецификациям', specs),
          ', прочитанная 10 декабря 2026 года, определяет specs как структурированные артефакты, которые превращают функцию или исправление ошибки в план реализации. Каждая спецификация порождает три файла. ',
          { c: 'requirements.md' },
          ' (или ',
          { c: 'bugfix.md' },
          ' для ошибки) хранит пользовательские истории, критерии приёмки или разбор ошибки. ',
          { c: 'design.md' },
          ' хранит техническую архитектуру, диаграммы последовательности и соображения по реализации. ',
          { c: 'tasks.md' },
          ' хранит отдельные отслеживаемые задачи реализации. Та же страница говорит, что работа идёт тремя фазами: требования или разбор ошибки, затем дизайн, затем задачи.',
        ],
        [
          them('Страница feature specs', feature),
          ' помечена «Page updated: November 15, 2026». На ней два рабочих процесса. Requirements-first начинает с поведения системы: требования, затем дизайн, затем задачи. Design-first начинает с архитектуры или псевдокода: дизайн, затем требования, затем задачи. Quick Spec для уже понятной функции проводит все три фазы без остановки на утверждение между ними. Исправление ошибки идёт через Bugfix Specs и файл ',
          { c: 'bugfix.md' },
          ', а не через ',
          { c: 'requirements.md' },
          ' функции.',
        ],
        [
          'Таблица возможностей на странице спецификаций отмечает feature specs, bugfix specs, Quick Spec и параллельное выполнение задач для IDE, CLI, веб-приложения и мобильных приложений. На мобильном экране спецификации видны ',
          { c: 'requirements.md' },
          ', ',
          { c: 'design.md' },
          ' и ',
          { c: 'tasks.md' },
          '. Чтобы прочитать ',
          { c: 'bugfix.md' },
          ', страница советует открыть Kiro web или спросить агента в сессии. Когда запускают все задачи, Kiro строит граф зависимостей по ',
          { c: 'tasks.md' },
          ' и выполняет независимые задачи волнами: волна задач без оставшихся зависимостей идёт одновременно, следующая начинается, когда предыдущая закончилась.',
        ],
        [
          them('Страница requirements-first', requirements),
          ', тоже помеченная обновлением 15 ноября 2026 года, говорит, что сгенерированный ',
          { c: 'requirements.md' },
          ' включает пользовательские истории с критериями приёмки, поведение системы в EARS, функциональные требования и крайние случаи. После подтверждения требований Kiro создаёт ',
          { c: 'design.md' },
          ' (архитектура, диаграммы последовательности, модели данных, стек технологий, обработка ошибок и стратегия тестирования), затем ',
          { c: 'tasks.md' },
          ' (отдельные задачи, результаты, зависимости и необязательные задачи против обязательных). Пример регистрации — три предложения: верные данные регистрации создают учётную запись, уже существующая почта показывает «Email already registered», неверный формат почты показывает ошибку проверки.',
        ],
      ],
    },
    {
      id: 'ears',
      title: 'Kiro и нотация EARS',
      paragraphs: [
        [
          'Страница feature specs говорит, что ',
          { c: 'requirements.md' },
          ' использует нотацию EARS, чтобы требования были структурированными и проверяемыми. Приведённый шаблон — ',
          { c: 'WHEN [condition/event]' },
          ', затем ',
          { c: 'THE SYSTEM SHALL [expected behavior]' },
          '. Пример страницы: WHEN a user submits a form with invalid data, THE SYSTEM SHALL display validation errors next to the relevant fields. Страница называет четыре пользы этой формы: ясность, проверяемость, прослеживаемость и полноту.',
        ],
        [
          'Эта страница публикует один шаблон. Повсеместные требования, While для состояния, If/then для нежелательного поведения, Where для необязательной возможности и сложные сочетания входят в более широкую нотацию, и на странице Kiro их нет. Статья ',
          page('«Синтаксис требований EARS»', '/articles/ears-requirements/'),
          ' разбирает эти шаблоны и показывает требование SpecsCore, которое принимает линтер. Kiro EARS, как это описывает Kiro, — строка WHEN / THE SYSTEM SHALL.',
        ],
        [
          'До дизайна страница feature specs предлагает попросить Kiro разобрать требования на логические несогласованности, неоднозначность, конфликтующие ограничения и пробелы. Analyze Requirements выбирают в параметрах чата или в меню Continue редактора. Таблица возможностей отмечает Analyze Requirements для IDE и CLI и оставляет пустыми колонки веба и мобильных приложений. Correctness, которую таблица описывает как property-based testing, отмечена только для IDE.',
        ],
      ],
    },
    {
      id: 'steering',
      title: 'Steering и hooks',
      paragraphs: [
        [
          them('Документация steering', steering),
          ', прочитанная 10 декабря 2026 года, говорит, что steering даёт Kiro постоянное знание о проекте через файлы Markdown, чтобы не повторять договорённости в каждом чате. Steering рабочей области лежит в ',
          { c: '.kiro/steering/' },
          ' и действует на этот проект. Глобальный steering лежит в ',
          { c: '~/.kiro/steering/' },
          ' и действует на все рабочие области. Если они спорят, страница говорит, что побеждает steering рабочей области. Таблица отмечает steering рабочей области для IDE, CLI, веба и мобильных приложений, а глобальный steering — для IDE и CLI.',
        ],
        [
          'Та же страница называет три базовых файла, которые по умолчанию входят в каждое взаимодействие. ',
          { c: 'product.md' },
          ' — обзор продукта: назначение, пользователи, ключевые возможности и бизнес-цели. ',
          { c: 'tech.md' },
          ' — стек технологий. ',
          { c: 'structure.md' },
          ' — организация файлов, имена, импорты и архитектура. В IDE кнопка «Generate Steering Docs» создаёт эти три файла в ',
          { c: '.kiro/steering/' },
          '. Страница также говорит, что Kiro читает AGENTS.md из корня рабочей области, из подкаталогов и из каталога глобального steering, и что AGENTS.md включается всегда.',
        ],
        [
          them('Документация hooks', hooks),
          ' помечена «Page updated: November 15, 2026». Hooks запускают команду оболочки или промпт агенту, когда в сессии происходит событие: агент меняет файл, вызывает инструмент или завершает задачу. Проектные hooks — файлы JSON в ',
          { c: '.kiro/hooks/' },
          '. Пример страницы — ',
          { c: '.kiro/hooks/lint-on-save.json' },
          ', hook ',
          { c: 'PostFileSave' },
          ', команда которого запускает линтер. Kiro CLI V3 также загружает глобальные hooks из ',
          { c: '~/.kiro/hooks/' },
          '. Таблица отмечает событийные hooks, команды оболочки, промпты агенту и создание hooks в чате для IDE, CLI и веб-приложения и не отмечает их для мобильных приложений. Полный список триггеров страница отсылает в отдельный документ. Здесь этот список не повторяется.',
        ],
      ],
    },
    {
      id: 'sdd',
      title: 'Как Kiro относится к разработке по спецификациям',
      paragraphs: [
        [
          'Kiro и spec-driven development, как это описывает документация спецификаций, — это трёхфазный рабочий процесс: записать ',
          { c: 'requirements.md' },
          ' или ',
          { c: 'bugfix.md' },
          ', затем ',
          { c: 'design.md' },
          ', затем ',
          { c: 'tasks.md' },
          ' и выполнить задачи из этого файла. Главная страница говорит, что спецификации фиксируют задуманное до кода и проверяют результат после, и называет разбор требований, который ловит пробелы до дизайна, property-based tests и Bugfix Specs. Это SDD в смысле руководства ',
          page('«Разработка по спецификациям»', '/spec-driven-development/'),
          ': записанная спецификация — документ, с которым сверяют реализацию. Документация описывает эти проверки внутри Kiro.',
        ],
        [
          'Спецификации Kiro — файлы Markdown в проекте, поэтому ',
          { c: 'requirements.md' },
          ', ',
          { c: 'design.md' },
          ' и ',
          { c: 'tasks.md' },
          ' можно читать, не держа продукт открытым. Рабочий процесс, который их создаёт, разбирает и запускает задачи, принадлежит Kiro. Файлы steering и hooks стоят рядом: steering — постоянный контекст проекта, hooks — команды или промпты по событию.',
        ],
      ],
    },
    {
      id: 'compare',
      title: 'Спецификации Kiro и формат, который проверяется в CI',
      paragraphs: [
        [
          page('SpecsCore', '/'),
          ' — формат Markdown для функций, требований и критериев приёмки плюс ',
          page('интерфейс командной строки', '/cli/'),
          ', команда ',
          { c: 'specscore spec lint' },
          ' которого проверяет дерево спецификаций. Формат лежит в ',
          us('specscore/specscore', 'https://github.com/specscore/specscore'),
          ' под ',
          us('лицензией Creative Commons Attribution 4.0', 'https://github.com/specscore/specscore/blob/main/LICENSE'),
          '. CLI лежит в ',
          us('specscore/specscore-cli', 'https://github.com/specscore/specscore-cli'),
          ' под ',
          us('лицензией Apache-2.0', 'https://github.com/specscore/specscore-cli/blob/main/LICENSE'),
          '. В этом репозитории ',
          us('dogfood.yml', 'https://github.com/specscore/specscore/blob/main/.github/workflows/dogfood.yml'),
          ' устанавливает закреплённый выпуск CLI и запускает ',
          { c: 'specscore spec lint' },
          ' для pull request и для push в main. Так CI проверяет формат SpecsCore.',
        ],
        [
          'Страница feature specs описывает Analyze Requirements как шаг, который выбирают в редакторе, а таблица спецификаций отмечает этот шаг для IDE и CLI. Correctness, property-based tests, отмечена только для IDE. Проверка SpecsCore — команда ',
          { c: 'specscore spec lint' },
          ' в рабочем процессе dogfood выше. Дерево SpecsCore не требует учётной записи Kiro. Полное сравнение — ',
          page('SpecsCore vs Kiro', '/vs/kiro/'),
          ', а ',
          page('инструменты разработки по спецификациям', '/spec-driven-development/tools/'),
          ' ставят Kiro рядом с другими инструментами на одной странице.',
        ],
      ],
    },
  ],
  faqTitle: 'Частые вопросы',
  faqs: [
    {
      q: 'Что такое Kiro?',
      a: [
        'Агентная система инженерии на базе AI от AWS, доступная как IDE, CLI, веб-интерфейс, мобильные приложения и Kiro Crew, по ',
        them('главной странице Kiro', home),
        ', прочитанной 10 декабря 2026 года. Спецификации Kiro — файлы ',
        { c: 'requirements.md' },
        ', ',
        { c: 'design.md' },
        ' и ',
        { c: 'tasks.md' },
        ', которые описывает ',
        them('документация спецификаций', specs),
        '.',
      ],
    },
    {
      q: 'Kiro бесплатный?',
      a: [
        them('Страница цен', pricing),
        ', прочитанная 10 декабря 2026 года, перечисляет уровень Kiro Free за $0 с 50 кредитами. Раздел вопросов на этой странице называет его бессрочным бесплатным уровнем с 50 кредитами в месяц. На той же странице есть платные планы. Цены там указаны без налога. Для входа через социальную сеть или AWS Builder ID страница указывает модели с открытыми весами и Claude Sonnet 4.5. Там же сказано, что бесплатный уровень недоступен в Kiro Enterprise и в регионах AWS GovCloud (US). Это цифры и условия, указанные в тот день.',
      ],
    },
    {
      q: 'Kiro использует EARS?',
      a: [
        'Да. ',
        them('Страница feature specs', feature),
        ', обновлённая 15 ноября 2026 года, говорит, что ',
        { c: 'requirements.md' },
        ' использует нотацию EARS, и приводит один шаблон: WHEN [condition/event], THE SYSTEM SHALL [expected behavior]. Более широкую нотацию разбирает ',
        page('статья о синтаксисе EARS', '/articles/ears-requirements/'),
        '.',
      ],
    },
    {
      q: 'Какие есть аналоги Kiro?',
      a: [
        'Аналоги Kiro и замена Kiro — другие способы держать спецификацию рядом с кодом. Их сравнивает обзор ',
        page('аналогов Kiro', '/ru/alternatives/kiro/'),
        '. Сравнение со SpecsCore — ',
        page('SpecsCore vs Kiro', '/vs/kiro/'),
        '. Два из этих инструментов объясняют статьи ',
        page('«Что такое OpenSpec»', '/articles/openspec/'),
        ' и ',
        page('«Что такое BMAD Method»', '/articles/bmad-method/'),
        '.',
      ],
    },
  ],
  sourcesTitle: 'Источники',
  sourcesNote:
    'Страницы Kiro прочитаны 10 декабря 2026 года. Где документ указывает собственную дату обновления, она повторена ниже. Цифры цен — те, что были на странице цен в тот день.',
  sources: [
    { href: home, label: 'Главная страница Kiro — Что такое Kiro? (прочитано 10 декабря 2026)' },
    { href: specs, label: 'Документация Kiro — Specs (прочитано 10 декабря 2026)' },
    { href: feature, label: 'Документация Kiro — Feature specs и EARS (страница обновлена 15 ноября 2026)' },
    { href: requirements, label: 'Документация Kiro — Requirements-first (страница обновлена 15 ноября 2026)' },
    { href: steering, label: 'Документация Kiro — Steering (прочитано 10 декабря 2026)' },
    { href: hooks, label: 'Документация Kiro — Hooks (страница обновлена 15 ноября 2026)' },
    { href: mcp, label: 'Документация Kiro — Model Context Protocol (страница обновлена 27 ноября 2026)' },
    { href: acp, label: 'Документация Kiro — Agent Client Protocol (страница обновлена 8 декабря 2026)' },
    { href: pricing, label: 'Kiro — цены (прочитано 10 декабря 2026)' },
    { href: license, label: 'Kiro — лицензия (прочитано 10 декабря 2026)' },
    { href: 'https://github.com/specscore/specscore', label: 'Репозиторий формата SpecsCore' },
    { href: 'https://github.com/specscore/specscore/blob/main/LICENSE', label: 'Лицензия формата SpecsCore (Creative Commons Attribution 4.0)' },
    { href: 'https://github.com/specscore/specscore-cli', label: 'Репозиторий CLI SpecsCore' },
    { href: 'https://github.com/specscore/specscore-cli/blob/main/LICENSE', label: 'Лицензия CLI SpecsCore (Apache-2.0)' },
    { href: 'https://github.com/specscore/specscore/blob/main/.github/workflows/dogfood.yml', label: 'specscore/specscore — рабочий процесс CI dogfood' },
  ],
  relatedTitle: 'Связанное',
  related: [
    { href: '/vs/kiro/', label: 'SpecsCore vs Kiro' },
    { href: '/ru/alternatives/kiro/', label: 'Аналоги Kiro' },
    { href: '/ru/alternatives/', label: 'Аналоги' },
    { href: '/spec-driven-development/tools/', label: 'Инструменты разработки по спецификациям' },
    { href: '/spec-driven-development/', label: 'Разработка по спецификациям' },
    { href: '/articles/ears-requirements/', label: 'Синтаксис требований EARS' },
    { href: '/articles/openspec/', label: 'Что такое OpenSpec' },
    { href: '/articles/bmad-method/', label: 'Что такое BMAD Method' },
  ],
  ctaTitle: 'Пусть спецификация остаётся проверяемой.',
  ctaInstall: 'Установить CLI',
  ctaSkills: 'Навыки ИИ',
  ctaGithub: 'Формат на GitHub',
};
