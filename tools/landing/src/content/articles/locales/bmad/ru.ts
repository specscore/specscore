import type { Block, BmadArticleCopy } from '../../types.ts';

// Официальные источники BMAD, сверены 1 января 2027 года.
const repo = 'https://github.com/bmad-code-org/BMAD-METHOD';
const readme = 'https://github.com/bmad-code-org/BMAD-METHOD/blob/main/README.md';
const license = 'https://github.com/bmad-code-org/BMAD-METHOD/blob/main/LICENSE';
const release = 'https://github.com/bmad-code-org/BMAD-METHOD/releases/tag/v7.3.0';
const docs = 'https://docs.bmad-method.org/';
const how = 'https://docs.bmad-method.org/start/how-bmad-works/';
const install = 'https://docs.bmad-method.org/start/install-bmad/';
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
  metaTitle: 'BMAD Method: что это, агенты, фазы и связь с SDD | SpecsCore',
  metaDescription:
    'BMAD Method: агенты, фазы разработки и связь с SDD. Отличие от SpecsCore, который проверяет спецификации в CI.',
  h1: 'Что такое BMAD Method — агенты и SDD',
  updated:
    'Обновлено: 1 января 2027. Факты о BMAD сверены с репозиторием bmad-code-org/BMAD-METHOD, релизом v7.3.0, лицензией MIT и docs.bmad-method.org.',
  updatedDate: '2027-01-01',
  publishedDate: '2026-12-08',
  breadcrumb: 'Статьи',
  hero: [
    'BMAD Method — это гибкий (agile) метод разработки с помощью искусственного интеллекта (ИИ): решения фиксируются явно, контекст сохраняется для следующей работы, а процесс подстраивается под объём задачи. Так метод описан в ',
    them('README репозитория', readme),
    '. Согласно ',
    them('странице bmad-code-org/BMAD-METHOD', repo),
    ', BMAD расшифровывается как Breakthrough Method for Agile AI-Driven Development. Разработка на основе спецификаций (spec-driven development, SDD) — это практика, при которой сначала записывают, что программа должна делать, и сверяют код с этой записью. Подробнее — в руководстве ',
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
  glance: {
    title: 'Коротко о BMAD Method',
    rows: [
      {
        label: 'Расшифровка',
        value: [
          'Breakthrough Method for Agile AI-Driven Development — так имя записано на странице ',
          them('bmad-code-org/BMAD-METHOD', repo),
          '. В документации проект пишет BMad.',
        ],
      },
      {
        label: 'Тип',
        value: [
          'Метод разработки с ИИ-агентами: навыки (skills) внутри инструмента вроде Claude Code, Codex или Cursor. Так его описывает ',
          them('главная страница документации', docs),
          '.',
        ],
      },
      {
        label: 'Роли и агенты',
        value: [
          'Агент BMad (',
          { c: 'bmad' },
          ') и шесть специалистов: Mary, John, Sofia, Sally, Winston и Amelia. Список — на странице ',
          them('Meet the Agents', agents),
          '.',
        ],
      },
      {
        label: 'Фазы цикла',
        value: [
          'Clarify, Plan, Build and verify, Learn and adjust. ',
          them('How BMad Works', how),
          ' описывает их как действия, а не как жёсткую очередь.',
        ],
      },
      {
        label: 'Лицензия',
        value: [
          them('MIT', license),
          ', код в публичном репозитории ',
          them('bmad-code-org/BMAD-METHOD', repo),
          '. ',
          them('README', readme),
          ' называет метод бесплатным и с открытым исходным кодом.',
        ],
      },
      {
        label: 'Отличие от SpecsCore',
        value: [
          'SpecsCore — формат спецификации. Команда ',
          { c: 'specscore spec lint' },
          ' проверяет дерево в CI. Подробнее — на странице ',
          page('CLI SpecsCore', '/cli/'),
          ' и в сравнении ',
          page('SpecsCore vs BMAD Method', '/vs/bmad-method/'),
          '.',
        ],
      },
    ],
  },
  sections: [
    {
      id: 'start',
      title: 'Как устроен старт с BMAD',
      paragraphs: [
        [
          them('README', readme),
          ' и страница ',
          them('How to Install BMad', install),
          ' требуют инструмент с поддержкой навыков (в примерах — Claude Code, Codex или Cursor), ',
          { c: 'uv' },
          ' для настройки и скриптов на Python, Node.js 22 или новее с npm и Git. Рекомендуемый установщик — ',
          { c: 'npx bmad-method' },
          ': он всегда ставит модуль Core Tools и предлагает выбрать модули и инструменты. Для скриптов README даёт команду ',
          { c: 'npx bmad-method install -m method -t claude-code -y' },
          '.',
        ],
        [
          'После установки открывают инструмент в каталоге проекта и просят агента ',
          { c: 'bmad' },
          ' выполнить ',
          { c: 'bmad setup' },
          '. Страница установки пишет, что setup кладёт конфигурацию и вспомогательные скрипты в ',
          { c: '_bmad/' },
          ', а документы планирования и тикеты — в ',
          { c: '_bmad-output/' },
          '. Дальше либо передают изменение навыку ',
          { c: 'bmad-agent-dev' },
          ', либо спрашивают ',
          { c: 'bmad' },
          ', с чего начать. Проверить состав установки можно командой ',
          { c: 'bmad status' },
          ' или ',
          { c: 'npx bmad-method status' },
          '.',
        ],
        [
          them('README', readme),
          ' делит работу по объёму. Небольшое изменение идёт сразу в ',
          { c: 'bmad-agent-dev' },
          '. Для более крупной инициативы появляются общие спецификации, проектирование пользовательского опыта (user experience, UX), архитектура и тикеты, если работе это нужно. Текущая линия в README — v7. Прежнюю v6.12 ставят командой ',
          { c: 'npx bmad-method@6 install' },
          '. Перед переходом с v6 README просит сохранить ',
          { c: '_bmad/' },
          ' и каталог вывода.',
        ],
      ],
    },
    {
      id: 'what',
      title: 'Что такое BMAD Method',
      paragraphs: [
        [
          them('Главная страница документации', docs),
          ' говорит, что BMad (так это имя пишут в документации) добавляет в инструменты вроде Claude Code, Codex и Cursor именованные команды — навыки (skills). Одни навыки помогают думать: разобрать идею, исследовать её, найти слабые места и записать, на чём остановились. Другие помогают строить: навыку ',
          { c: 'bmad-agent-dev' },
          ' передают изменение, и он планирует его, пишет код, проверяет результат и делает коммит.',
        ],
        [
          'Метод BMAD в этой схеме — не отдельный формат файла, а способ вести работу с агентами. Сравнение с практикой SDD и с форматом SpecsCore — ниже и на странице ',
          page('SpecsCore vs BMAD Method', '/vs/bmad-method/'),
          '.',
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
          '): отвечает за бренд, экраны, сценарии и передачу дизайна. Среди типичных файлов на странице ',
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
          '): интерактивная сборка изменения или сборка в режиме ',
          { c: 'auto' },
          ', независимое ревью кода, сквозные тесты и ретроспектива эпика.',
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
          { c: 'bmad-agent-dev' },
          ' делает это в диалоге. Тот же навык в режиме ',
          { c: 'auto' },
          ', по странице ',
          them('Skills and Agents', skills),
          ', проводит сборку без участия человека — для оркестратора или автономного цикла. В ',
          them('документации', skills),
          ' ',
          { c: 'bmad-build' },
          ' и ',
          { c: 'bmad-build-auto' },
          ' отмечены как устаревшие псевдонимы ',
          { c: 'bmad-agent-dev' },
          '. Согласно описанию ',
          them('релиза v7.3.0', release),
          ', старые имена пока работают, но для новых задач нужен ',
          { c: 'bmad-agent-dev' },
          '. История остаётся в статусе built, пока человек, либо явно запущенный им скрипт или сессия агента, не отметит её сделанной.',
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
          '. У инициативы свой файл-спецификация, рядом папки PRD, UX и архитектуры. У эпика свой файл, внутри — файлы историй и файл результата сборки истории. Имена в примере условные. Страница говорит, что каждый файл инициативы и эпика — источник правды своего уровня: нумерованные требования, ограничения, что считается готовым, то, что за рамками, и ссылки на общие документы UX и архитектуры.',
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
          ', у Winston — архитектурные документы и записи решений, у Amelia — код, тесты, файл результата и ретроспектива. Навык ',
          { c: 'bmad-brainstorming' },
          ' из ',
          them('Skills and Agents', skills),
          ' оставляет журнал ',
          { c: 'ideas.md' },
          ' и по желанию ',
          { c: 'brainstorm.html' },
          ' и отдельную заметку ',
          { c: 'brainstorm-<topic>.md' },
          '. Навык ',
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
          '. Страница ',
          page('CLI SpecsCore', '/cli/'),
          ' описывает эту проверку.',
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
          ' показывает те же инструменты в одной таблице. Другие статьи — в ',
          page('разделе «Статьи»', '/articles/'),
          '.',
        ],
      ],
    },
  ],
  faqTitle: 'Частые вопросы',
  faqs: [
    {
      q: 'Что такое BMAD Method?',
      a: [
        'BMAD Method — это гибкий (agile) метод разработки с помощью ИИ: решения фиксируются явно, контекст сохраняется, а процесс подстраивается под объём задачи. Так написано в ',
        them('README', readme),
        '. На странице репозитория ',
        them('BMAD-METHOD', repo),
        ' аббревиатура раскрывается как Breakthrough Method for Agile AI-Driven Development. В документации имя пишут BMad.',
      ],
    },
    {
      q: 'Как расшифровывается BMAD?',
      a: [
        'BMAD расшифровывается как Breakthrough Method for Agile AI-Driven Development. Так имя записано на странице репозитория ',
        them('bmad-code-org/BMAD-METHOD', repo),
        '. Документация пишет то же имя как BMad.',
      ],
    },
    {
      q: 'Какие агенты входят в BMAD Method?',
      a: [
        'Модуль Core Tools ставит агента BMad (',
        { c: 'bmad' },
        '). Модуль BMad Method добавляет Mary, John, Sofia, Sally, Winston и Amelia. Сборку изменения ведёт Amelia (',
        { c: 'bmad-agent-dev' },
        '). Роли и идентификаторы навыков перечислены на страницах ',
        them('Meet the Agents', agents),
        ' и ',
        them('Skills and Agents', skills),
        '.',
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
        '. Установка и запуск линтера — на странице ',
        page('CLI SpecsCore', '/cli/'),
        '.',
      ],
    },
  ],
  sourcesTitle: 'Источники',
  sourcesNote:
    'Факты о BMAD сверены 1 января 2027 года с README, релизом v7.3.0, лицензией MIT и документацией docs.bmad-method.org. Отдельной цены в README нет: там сказано только, что метод бесплатный.',
  sources: [
    { href: readme, label: 'bmad-code-org/BMAD-METHOD — README' },
    { href: repo, label: 'Репозиторий bmad-code-org/BMAD-METHOD' },
    { href: release, label: 'BMAD-METHOD — релиз v7.3.0 (23 декабря 2026)' },
    { href: license, label: 'BMAD-METHOD — лицензия MIT' },
    { href: docs, label: 'Документация BMad: Build Software with BMad' },
    { href: how, label: 'BMad: How BMad Works' },
    { href: install, label: 'BMad: How to Install BMad' },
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
    { href: '/spec-driven-development/', label: 'Разработка по спецификациям' },
    { href: '/spec-driven-development/tools/', label: 'Инструменты разработки по спецификациям' },
    { href: '/cli/', label: 'CLI SpecsCore' },
    { href: '/articles/', label: 'Статьи' },
    { href: '/articles/lint-specs-in-ci/', label: 'Линтовать спецификации в CI' },
    { href: '/articles/openspec/', label: 'Что такое OpenSpec' },
  ],
  ctaTitle: 'Пусть спецификация остаётся проверяемой.',
  ctaInstall: 'Установить CLI',
  ctaSkills: 'Навыки ИИ',
  ctaGithub: 'Формат на GitHub',
};
