import type { Block, BmadArticleCopy } from '../../types.ts';

// Официальные источники BMAD, сверены 8 декабря 2026 года.
const repo = 'https://github.com/bmad-code-org/BMAD-METHOD';
const readme = 'https://github.com/bmad-code-org/BMAD-METHOD/blob/main/README.md';
const license = 'https://github.com/bmad-code-org/BMAD-METHOD/blob/main/LICENSE';
const docs = 'https://docs.bmad-method.org/';
const how = 'https://docs.bmad-method.org/start/how-bmad-works/';
const agents = 'https://docs.bmad-method.org/agents/agents/';
const skills = 'https://docs.bmad-method.org/reference/skills-and-agents/';

const formatRepo = 'https://github.com/specscore/specscore';
const formatLicense = 'https://github.com/specscore/specscore/blob/main/LICENSE';
const cliRepo = 'https://github.com/specscore/specscore-cli';
const cliLicense = 'https://github.com/specscore/specscore-cli/blob/main/LICENSE';
const dogfood = 'https://github.com/specscore/specscore/blob/main/.github/workflows/dogfood.yml';

const them = (a: string, href: string): Block[number] => ({ a, href, kind: 'them' });
const us = (a: string, href: string): Block[number] => ({ a, href, kind: 'us' });
const page = (a: string, href: string): Block[number] => ({ a, href });

export const bmad: BmadArticleCopy = {
  metaTitle: 'Что такое BMAD Method — агенты и SDD | SpecsCore',
  metaDescription:
    'Что такое BMAD Method? BMAD — это гибкий метод с ИИ-агентами: роли, фазы, файлы и чем он отличается от SpecsCore, который проверяет спецификации в CI.',
  h1: 'Что такое BMAD Method — агенты и SDD',
  updated:
    'Обновлено 8 декабря 2026: факты о BMAD сверены с README репозитория bmad-code-org/BMAD-METHOD, лицензией MIT и docs.bmad-method.org.',
  updatedDate: '2026-12-08',
  breadcrumb: 'Статьи',
  hero: [
    'BMAD Method — это гибкий (agile) метод разработки с помощью искусственного интеллекта (ИИ): решения фиксируются явно, контекст сохраняется для следующей работы, а процесс подстраивается под объём задачи. Так метод описан в ',
    them('README репозитория', readme),
    ', а на странице ',
    them('bmad-code-org/BMAD-METHOD', repo),
    ' аббревиатура BMAD раскрывается как Breakthrough Method for Agile Ai Driven Development. Разработка по спецификациям (spec-driven development, SDD) — это практика, при которой сначала записывают, что программа должна делать, и сверяют код с этой записью. Подробнее — в руководстве ',
    page('«Разработка по спецификациям»', '/spec-driven-development/'),
    '. ИИ-ассистент программирования — это программа, которая по запросу предлагает и правит код. Документ требований к продукту (product requirements document, PRD) — это письменное соглашение о том, что продукт или функция должны делать, кому они служат и что остаётся за рамками; так термин определён на странице ',
    them('How BMad Works', how),
    '. Непрерывная интеграция (continuous integration, CI) — это автоматическая проверка каждого предлагаемого изменения. Статья ',
    page('«Линтовать спецификации в CI»', '/articles/lint-specs-in-ci/'),
    ' показывает такую проверку для файла спецификации. Сравнение метода со SpecsCore — на странице ',
    page('SpecsCore vs BMAD Method', '/vs/bmad-method/'),
    '. Другие инструменты — в обзоре ',
    page('аналогов BMAD Method', '/ru/alternatives/bmad-method/'),
    '.',
  ],
  sections: [
    {
      id: 'what',
      title: 'Что такое BMAD Method',
      paragraphs: [
        [
          them('Главная страница документации', docs),
          ' говорит, что BMad (так это имя пишут в документации) добавляет в инструменты вроде Claude Code, Codex и Cursor именованные команды — навыки (skills). Одни навыки помогают думать: разобрать идею, исследовать её, найти слабые места и записать, на чём остановились. Другие помогают строить: навыку ',
          { c: 'bmad-build' },
          ' передают изменение, и он планирует его, пишет код, проверяет результат и делает коммит.',
        ],
        [
          them('README', readme),
          ' делит работу по объёму. Небольшое изменение идёт сразу в ',
          { c: 'bmad-build' },
          '. Для более крупной инициативы появляются общие спецификации, проектирование пользовательского опыта (user experience, UX), архитектура и тикеты, если работе это нужно. Тот же README рекомендует установщик ',
          { c: 'npx bmad-method' },
          '. Там же текущая версия названа v7, а v6.12 — прежней: её ставят командой ',
          { c: 'npx bmad-method@6 install' },
          '. Для установщика нужен инструмент с поддержкой навыков (в примерах README — Claude Code, Codex или Cursor), ',
          { c: 'uv' },
          ' для настройки и скриптов на Python, Node.js 22 или новее с npm и Git.',
        ],
      ],
    },
    {
      id: 'agents',
      title: 'Агенты и роли',
      paragraphs: [
        [
          'Страница ',
          them('Skills and Agents', skills),
          ' делит установку на две части. Модуль Core Tools ставит агента BMad с идентификатором навыка ',
          { c: 'bmad' },
          ': он подсказывает, что запустить дальше, ведёт настройку, обновления и модули. Модуль BMad Method добавляет шесть именованных агентов. Каждого вызывают по идентификатору навыка или по имени:',
        ],
        [
          'Mary, бизнес-аналитик (',
          { c: 'bmad-agent-analyst' },
          '): идеи, исследование рынка или кода, бриф, пресс-релиз с часто задаваемыми вопросами (press release FAQ, PRFAQ), бизнес-кейс.',
        ],
        [
          'John, менеджер продукта (',
          { c: 'bmad-agent-pm' },
          '): план работы любого масштаба, включая PRD, питч, план прототипа и план запуска.',
        ],
        [
          'Sofia, владелец продукта (',
          { c: 'bmad-agent-po' },
          '): превращает заметки или PRD в дерево инициатив, эпиков и историй, следит за тем, что будет следующим, и пересматривает план, если объём работ изменился.',
        ],
        [
          'Sally, дизайнер UX (',
          { c: 'bmad-agent-ux-designer' },
          '): отвечает за то, как продукт выглядит и как им пользуются. Среди типичных файлов на странице ',
          them('Meet the Agents', agents),
          ' — ',
          { c: 'DESIGN.md' },
          ', ',
          { c: 'EXPERIENCE.md' },
          ' и ',
          { c: 'BRAND.md' },
          '.',
        ],
        [
          'Winston, системный архитектор (',
          { c: 'bmad-agent-architect' },
          '): общий технический каркас, выбор «собрать или купить», миграции, обзор безопасности и записи архитектурных решений.',
        ],
        [
          'Amelia, разработчик (',
          { c: 'bmad-agent-dev' },
          '): сборка изменения, независимое ревью кода, сквозные тесты и ретроспектива эпика.',
        ],
        [
          'Говорить со всеми шестью на каждой задаче не нужно. ',
          them('Meet the Agents', agents),
          ' прямо пишет: ясное небольшое изменение можно отдать сразу Amelia. Тот же ',
          them('README', readme),
          ' перечисляет необязательные модули рядом с методом: Toolsmith, Founder, Creative, Test Architect, BMad Loop и Game Dev Studio.',
        ],
      ],
    },
    {
      id: 'workflow',
      title: 'Фазы: как устроен цикл',
      paragraphs: [
        [
          them('How BMad Works', how),
          ' описывает четыре действия, а не жёсткую очередь. Clarify отвечает на вопрос, зачем это строить и стоит ли. Plan — что именно, как и в каком порядке. Build and verify — работает ли результат так, как задумано. Learn and adjust — что менять после готового эпика. Маленькая правка входит сразу в Build and verify, сырая идея — в Clarify, изменение посреди работы — в Learn and adjust. К любому действию можно вернуться.',
        ],
        [
          'Спецификация в этом цикле — тикет. Страница How BMad Works говорит, что повседневная работа живёт в дереве тикетов: инициатива, эпик и история. Инициатива собирает несколько возможностей к одному исходу. Эпик — одна целостная возможность, которую человек может увидеть работающей саму по себе. История — один законченный фрагмент поведения, который можно проверить от начала до конца. Sofia пишет и ведёт эти тикеты. Когда разбивка эпика на истории утверждена, она по умолчанию пишет для каждой истории файл с критериями приёмки.',
        ],
        [
          'Сборка идёт по одной истории. Та же страница описывает одну сессию сборки как работу над одной целью: примерно 500 изменённых строк без учёта тестов, в нескольких файлах. Навык ',
          { c: 'bmad-build' },
          ' делает это в диалоге. Навык ',
          { c: 'bmad-build-auto' },
          ', по странице ',
          them('Skills and Agents', skills),
          ', проводит одну итерацию без участия человека — для оркестратора или автономного цикла. История остаётся в статусе built, пока её не отметит сделанной сам человек, либо скрипт или сессия агента, которые он явно запустил.',
        ],
      ],
    },
    {
      id: 'files',
      title: 'Какие файлы BMAD создаёт',
      paragraphs: [
        [
          'В примере на странице ',
          them('How BMad Works', how),
          ' дерево лежит в каталоге ',
          { c: '_bmad-output/' },
          '. У инициативы свой файл-спецификация, рядом папки PRD, UX и архитектуры. У эпика свой файл, внутри — файлы историй и план сборки истории. Имена в примере условные. Страница говорит, что каждый файл инициативы и эпика — источник правды своего уровня: нумерованные требования, ограничения, что считается готовым, то, что за рамками, и ссылки на общие документы UX и архитектуры.',
        ],
        [
          'Что именно появляется, зависит от роли. ',
          them('Meet the Agents', agents),
          ' называет типичные результаты: у Mary — исследовательские брифы и бизнес-кейсы, у John — PRD и планы, у Sofia — дерево тикетов и критерии приёмки, у Sally — ',
          { c: 'DESIGN.md' },
          ', ',
          { c: 'EXPERIENCE.md' },
          ' и ',
          { c: 'BRAND.md' },
          ', у Winston — архитектурные документы и записи решений, у Amelia — код, тесты, план сборки и ретроспектива. Навык ',
          { c: 'bmad-brainstorming' },
          ' из ',
          them('Skills and Agents', skills),
          ' оставляет ',
          { c: 'brainstorm.html' },
          ' и по желанию markdown-заметку. Навык ',
          { c: 'bmad-facilitate' },
          ' ведёт структурированный документ по шаблону модуля: бриф, PRFAQ, PRD, UX, архитектуру и другие.',
        ],
      ],
    },
    {
      id: 'licence',
      title: 'Лицензия и цена',
      paragraphs: [
        [
          them('README', readme),
          ' пишет, что BMad бесплатный и с ',
          them('открытым исходным кодом', repo),
          ', без платных рабочих процессов, без платных наборов навыков и без закрытого сообщества. Файл ',
          them('LICENSE', license),
          ' содержит лицензию MIT, copyright 2025, BMad Code, LLC. Отдельной цены в README нет: метод бесплатный.',
        ],
      ],
    },
    {
      id: 'specscore',
      title: 'Чем BMAD отличается от SpecsCore',
      paragraphs: [
        [
          'BMAD — метод: агенты решают, что строить, и собирают по дороге брифы, PRD, архитектуру и тикеты. SpecsCore — формат этой записи. ',
          us('README SpecsCore', formatRepo),
          ' описывает его как структурированный Markdown и YAML для функций, требований, критериев приёмки, планов и задач. Файлы лежат в ',
          { c: 'spec/' },
          '. Команда ',
          { c: 'specscore spec lint' },
          ' проверяет дерево спецификаций. Формат опубликован в ',
          us('specscore/specscore', formatRepo),
          ' под ',
          us('лицензией Creative Commons Attribution 4.0', formatLicense),
          '. Интерфейс командной строки (command-line interface, CLI) опубликован в ',
          us('specscore/specscore-cli', cliRepo),
          ' под ',
          us('лицензией Apache-2.0', cliLicense),
          '.',
        ],
        [
          'Проверка SpecsCore запускается в CI. В репозитории формата файл ',
          us('dogfood.yml', dogfood),
          ' ставит закреплённый релиз CLI и на каждом pull request выполняет ',
          { c: 'specscore spec lint' },
          '. Это проверка структуры файла SpecsCore, а не шаг внутри метода BMAD. Полное сравнение — на странице ',
          page('SpecsCore vs BMAD Method', '/vs/bmad-method/'),
          '.',
        ],
      ],
    },
    {
      id: 'alternatives',
      title: 'Аналоги BMAD Method',
      paragraphs: [
        [
          'Обзор ',
          page('аналогов BMAD Method', '/ru/alternatives/bmad-method/'),
          ' сравнивает другие подходы к работе со спецификациями. ',
          page('Раздел «Аналоги»', '/ru/alternatives/'),
          ' собирает такие обзоры, а страница ',
          page('инструментов разработки по спецификациям', '/spec-driven-development/tools/'),
          ' показывает те же инструменты в одной таблице.',
        ],
      ],
    },
  ],
  faqTitle: 'Частые вопросы',
  faqs: [
    {
      q: 'Что такое BMAD Method?',
      a: [
        'BMAD Method — это гибкий (agile) метод разработки с помощью искусственного интеллекта (ИИ): решения фиксируются явно, контекст сохраняется, а процесс подстраивается под объём задачи. Так написано в ',
        them('README', readme),
        '. На странице репозитория ',
        them('BMAD-METHOD', repo),
        ' аббревиатура раскрывается как Breakthrough Method for Agile Ai Driven Development. В документации имя пишут BMad.',
      ],
    },
    {
      q: 'BMAD — это open source?',
      a: [
        'Да. ',
        them('README', readme),
        ' называет BMad бесплатным и ',
        them('open source', repo),
        ', без платных рабочих процессов и без закрытого сообщества. Код лежит в публичном репозитории ',
        them('bmad-code-org/BMAD-METHOD', repo),
        ' под ',
        them('лицензией MIT', license),
        '.',
      ],
    },
    {
      q: 'Чем BMAD отличается от SpecsCore?',
      a: [
        'BMAD — метод с агентами и файлами планирования. SpecsCore — формат спецификации, который команда ',
        { c: 'specscore spec lint' },
        ' проверяет в CI. Сравнение — на странице ',
        page('SpecsCore vs BMAD Method', '/vs/bmad-method/'),
        '.',
      ],
    },
  ],
  sourcesTitle: 'Источники',
  sourcesNote: 'Факты о BMAD сверены 8 декабря 2026 года с README, лицензией MIT и документацией docs.bmad-method.org. Отдельной цены в README нет: там сказано только, что метод бесплатный.',
  sources: [
    { href: readme, label: 'bmad-code-org/BMAD-METHOD — README' },
    { href: repo, label: 'Репозиторий bmad-code-org/BMAD-METHOD' },
    { href: license, label: 'BMAD-METHOD — лицензия MIT' },
    { href: docs, label: 'Документация BMad: Build Software with BMad' },
    { href: how, label: 'BMad: How BMad Works' },
    { href: agents, label: 'BMad: Meet the Agents' },
    { href: skills, label: 'BMad: Skills and Agents' },
    { href: formatRepo, label: 'Репозиторий формата SpecsCore' },
    { href: formatLicense, label: 'Лицензия формата SpecsCore (Creative Commons Attribution 4.0)' },
    { href: cliRepo, label: 'Репозиторий CLI SpecsCore' },
    { href: cliLicense, label: 'Лицензия CLI SpecsCore (Apache-2.0)' },
    { href: dogfood, label: 'specscore/specscore — рабочий процесс CI dogfood' },
  ],
  relatedTitle: 'Связанное',
  related: [
    { href: '/vs/bmad-method/', label: 'SpecsCore vs BMAD Method' },
    { href: '/ru/alternatives/bmad-method/', label: 'Аналоги BMAD Method' },
    { href: '/ru/alternatives/', label: 'Аналоги' },
    { href: '/spec-driven-development/tools/', label: 'Инструменты разработки по спецификациям' },
    { href: '/spec-driven-development/', label: 'Разработка по спецификациям' },
    { href: '/articles/lint-specs-in-ci/', label: 'Линтовать спецификации в CI' },
    { href: '/articles/openspec/', label: 'Что такое OpenSpec' },
  ],
  ctaTitle: 'Пусть спецификация остаётся проверяемой.',
  ctaInstall: 'Установить CLI',
  ctaSkills: 'Навыки ИИ',
  ctaGithub: 'Формат на GitHub',
};
