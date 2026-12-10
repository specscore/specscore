import type { Block, KiroArticleCopy } from '../../types.ts';

// Oficjalne strony Kiro, czytane 10 grudnia 2026.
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
  metaTitle: 'Kiro AI co to? IDE od AWS (2026) | SpecsCore',
  metaDescription:
    'Kiro AI co to? Agentic IDE od AWS do spec-driven development: specyfikacje Kiro, wymagania EARS i format SpecsCore sprawdzany w CI.',
  h1: 'Czym jest Kiro? IDE od AWS',
  updated:
    'Ostatnia aktualizacja: 10 grudnia 2026. Fakty o Kiro sprawdzone z kiro.dev, dokumentacji specyfikacji, steering, hooks i MCP, strony cen i strony licencji 10 grudnia 2026.',
  updatedDate: '2026-12-10',
  breadcrumb: 'Artykuły',
  hero: [
    'Kiro to agentowy system inżynierii oparty na AI (artificial intelligence, sztucznej inteligencji). Jest dostępny jako IDE (integrated development environment, zintegrowane środowisko programistyczne), interfejs wiersza poleceń (command-line interface, CLI), interfejs webowy, aplikacje mobilne i Kiro Crew. Tak definiują go częste pytania na ',
    them('stronie głównej Kiro', home),
    ', czytanej 10 grudnia 2026. Ta sama strona mówi, że Kiro jest zbudowane i prowadzone przez Amazon Web Services (AWS) oraz że zamienia polecenia w wykonywalne specyfikacje. Rozwój sterowany specyfikacją (spec-driven development, SDD) polega na zapisaniu, co oprogramowanie ma robić, i na trzymaniu tego zapisu jako dokumentu, z którym sprawdza się implementację. Dłuższy przewodnik to ',
    page('rozwój sterowany specyfikacją', '/spec-driven-development/'),
    '. Specyfikacje Kiro zapisują zachowanie w EARS (Easy Approach to Requirements Syntax). Notację wyjaśnia artykuł ',
    page('składnia wymagań EARS', '/articles/ears-requirements/'),
    '. Ciągła integracja (continuous integration, CI) to automatyczne sprawdzenie każdej proponowanej zmiany. Model Context Protocol (MCP) to sposób, w jaki Kiro łączy agenta z zewnętrznymi serwerami narzędzi. Agent Client Protocol (ACP) to sposób, w jaki edytor łączy się z agentem Kiro. JSON (JavaScript Object Notation) to tekstowy format plików hooks i konfiguracji MCP. Inne narzędzia zbiera przewodnik ',
    page('alternatywy dla Kiro (po angielsku)', '/alternatives/kiro/'),
    '. Porównanie jest na stronie ',
    page('SpecsCore vs Kiro', '/vs/kiro/'),
    '.',
  ],
  sections: [
    {
      id: 'what',
      title: 'Czym jest Kiro',
      paragraphs: [
        [
          them('Strona główna', home),
          ' odpowiada na pytanie, czym jest Kiro: agentowy system inżynierii oparty na AI, dostępny przez IDE, CLI, interfejs webowy, aplikacje mobilne i Kiro Crew. Mówi, że Kiro zamienia polecenia w wykonywalne specyfikacje, sprawdza poprawność kodu pod kątem błędów, których nie łapią testy jednostkowe, i uruchamia równoległych agentów na dużych bazach kodu. W bloku „Enterprise-ready” ta sama strona mówi, że Kiro jest zbudowane i prowadzone przez AWS. W bloku „Built on open standards” mówi, że agenta Kiro można podłączyć do własnych narzędzi przez ACP oraz używać AGENTS.md, Skills, MCP i rozszerzeń Open VSX.',
        ],
        [
          'Dokumentacja ',
          them('ACP', acp),
          ' ma adnotację „Page updated: December 8, 2026”. Mówi, że Agent Client Protocol łączy edytor, aplikację albo własną integrację z agentem Kiro. Jako edytory zgodne z ACP wymienia IDE JetBrains i Zed. Ta sama strona rozdziela ACP i MCP: ACP łączy klienta z agentem, MCP łączy agenta z zewnętrznymi narzędziami i danymi.',
        ],
        [
          'Dokumentacja ',
          them('MCP', mcp),
          ' ma adnotację „Page updated: November 27, 2026”. Mówi, że Model Context Protocol rozszerza Kiro o połączenie z serwerami, które dają narzędzia, prompty i zasoby. Te serwery wymienia plik konfiguracji obszaru roboczego albo użytkownika. Ta sama strona każe instalować serwery tylko ze źródeł, którym się ufa. Razem ze stroną ACP to opublikowany opis narzędzi stron trzecich: serwery MCP, edytory zgodne z ACP, takie jak IDE JetBrains i Zed, oraz AGENTS.md, Skills i rozszerzenia Open VSX ze strony głównej. Cytowane strony nie publikują pełnej macierzy zgodności nazwanych rozszerzeń.',
        ],
        [
          them('Strona licencji', license),
          ', czytana tego samego dnia, mówi, że Kiro IDE i Kiro CLI są licencjonowane jako „AWS Content” na podstawie AWS Customer Agreement albo innej pisemnej umowy o korzystaniu z usług AWS oraz AWS Intellectual Property License. Strona wymienia też komponenty innych projektów wewnątrz tych produktów, w tym Chromium w IDE i Bun w CLI, oraz licencje tych komponentów. Licencja samego produktu to warunki AWS na tej stronie.',
        ],
      ],
    },
    {
      id: 'specs',
      title: 'Jak działają specyfikacje Kiro',
      paragraphs: [
        [
          them('Dokumentacja specyfikacji', specs),
          ', czytana 10 grudnia 2026, definiuje specs jako ustrukturyzowane artefakty, które zamieniają funkcję albo poprawkę błędu w plan implementacji. Każda specyfikacja tworzy trzy pliki. ',
          { c: 'requirements.md' },
          ' (albo ',
          { c: 'bugfix.md' },
          ' dla błędu) trzyma historyjki użytkownika, kryteria akceptacji albo analizę błędu. ',
          { c: 'design.md' },
          ' trzyma architekturę techniczną, diagramy sekwencji i uwagi do implementacji. ',
          { c: 'tasks.md' },
          ' trzyma osobne, śledzone zadania implementacji. Ta sama strona mówi, że praca idzie trzema fazami: wymagania albo analiza błędu, potem projekt, potem zadania.',
        ],
        [
          them('Strona feature specs', feature),
          ' ma adnotację „Page updated: November 15, 2026”. Są na niej dwa przebiegi. Requirements-first zaczyna od zachowania systemu: wymagania, potem projekt, potem zadania. Design-first zaczyna od architektury albo pseudokodu: projekt, potem wymagania, potem zadania. Quick Spec, dla funkcji, która jest już dobrze znana, przechodzi wszystkie trzy fazy bez zatrzymania na zatwierdzenie między nimi. Poprawka błędu idzie przez Bugfix Specs i plik ',
          { c: 'bugfix.md' },
          ', a nie przez ',
          { c: 'requirements.md' },
          ' funkcji.',
        ],
        [
          'Tabela możliwości na stronie specyfikacji oznacza feature specs, bugfix specs, Quick Spec i równoległe wykonanie zadań dla IDE, CLI, aplikacji webowej i aplikacji mobilnych. Na ekranie mobilnym widać ',
          { c: 'requirements.md' },
          ', ',
          { c: 'design.md' },
          ' i ',
          { c: 'tasks.md' },
          '. Żeby przeczytać ',
          { c: 'bugfix.md' },
          ', strona każe użyć Kiro web albo zapytać agenta w sesji. Gdy uruchamiasz wszystkie zadania, Kiro buduje graf zależności z ',
          { c: 'tasks.md' },
          ' i wykonuje niezależne zadania falami: fala zadań bez pozostałych zależności idzie równolegle, a następna zaczyna się, gdy poprzednia się skończy.',
        ],
        [
          them('Strona requirements-first', requirements),
          ', także oznaczona aktualizacją 15 listopada 2026, mówi, że wygenerowany ',
          { c: 'requirements.md' },
          ' zawiera historyjki użytkownika z kryteriami akceptacji, zachowania systemu w EARS, wymagania funkcjonalne i przypadki brzegowe. Po potwierdzeniu wymagań Kiro tworzy ',
          { c: 'design.md' },
          ' (architektura, diagramy sekwencji, modele danych, stos technologii, obsługa błędów i strategia testów), a potem ',
          { c: 'tasks.md' },
          ' (osobne zadania, wyniki, zależności oraz zadania opcjonalne wobec wymaganych). Przykład rejestracji to trzy zdania: poprawne dane rejestracji tworzą konto, istniejący adres e-mail pokazuje „Email already registered”, a niepoprawny format e-mail pokazuje błąd walidacji.',
        ],
      ],
    },
    {
      id: 'ears',
      title: 'Kiro i notacja EARS',
      paragraphs: [
        [
          'Strona feature specs mówi, że ',
          { c: 'requirements.md' },
          ' używa notacji EARS, żeby wymagania były ustrukturyzowane i sprawdzalne. Wydrukowany wzorzec to ',
          { c: 'WHEN [condition/event]' },
          ', a potem ',
          { c: 'THE SYSTEM SHALL [expected behavior]' },
          '. Przykład na tej stronie: WHEN a user submits a form with invalid data, THE SYSTEM SHALL display validation errors next to the relevant fields. Strona wymienia cztery korzyści tej formy: jasność, sprawdzalność, śledzenie i kompletność.',
        ],
        [
          'Ta strona publikuje jeden wzorzec. Wymagania wszechobecne, While dla stanu, If/then dla niechcianego zachowania, Where dla opcjonalnej funkcji i złożone kombinacje należą do szerszej notacji i nie ma ich na stronie Kiro. Artykuł ',
          page('składnia wymagań EARS', '/articles/ears-requirements/'),
          ' omawia te wzorce i pokazuje wymaganie SpecsCore, które przechodzi linter. Kiro EARS, tak jak opisuje to Kiro, to linia WHEN / THE SYSTEM SHALL.',
        ],
        [
          'Przed projektem strona feature specs mówi, że można poprosić Kiro o analizę wymagań pod kątem niespójności logicznych, niejednoznaczności, sprzecznych ograniczeń i luk. Analyze Requirements wybiera się z opcji czatu albo z menu Continue w edytorze. Tabela możliwości oznacza Analyze Requirements dla IDE i CLI, a kolumny web i mobile zostawia puste. Correctness, które tabela opisuje jako property-based testing, jest oznaczone tylko dla IDE.',
        ],
      ],
    },
    {
      id: 'steering',
      title: 'Steering i hooks',
      paragraphs: [
        [
          them('Dokumentacja steering', steering),
          ', czytana 10 grudnia 2026, mówi, że steering daje Kiro trwałą wiedzę o projekcie przez pliki Markdown, żeby nie powtarzać ustaleń w każdym czacie. Steering obszaru roboczego leży w ',
          { c: '.kiro/steering/' },
          ' i dotyczy tego projektu. Steering globalny leży w ',
          { c: '~/.kiro/steering/' },
          ' i dotyczy każdego obszaru roboczego. W razie konfliktu strona mówi, że wygrywa steering obszaru roboczego. Tabela oznacza steering obszaru roboczego dla IDE, CLI, webu i aplikacji mobilnych, a steering globalny dla IDE i CLI.',
        ],
        [
          'Ta sama strona nazywa trzy pliki podstawowe, włączane domyślnie do każdej interakcji. ',
          { c: 'product.md' },
          ' to przegląd produktu: cel, użytkownicy, kluczowe funkcje i cele biznesowe. ',
          { c: 'tech.md' },
          ' to stos technologii. ',
          { c: 'structure.md' },
          ' to organizacja plików, nazwy, importy i architektura. W IDE przycisk „Generate Steering Docs” tworzy te trzy pliki w ',
          { c: '.kiro/steering/' },
          '. Strona mówi też, że Kiro czyta AGENTS.md z katalogu głównego obszaru roboczego, z podkatalogów i z katalogu globalnego steeringu, oraz że AGENTS.md jest włączane zawsze.',
        ],
        [
          them('Dokumentacja hooks', hooks),
          ' ma adnotację „Page updated: November 15, 2026”. Hooks uruchamiają polecenie powłoki albo prompt agenta, gdy w sesji dzieje się zdarzenie: agent zmienia plik, wywołuje narzędzie albo kończy zadanie. Hooki projektu to pliki JSON w ',
          { c: '.kiro/hooks/' },
          '. Przykład strony to ',
          { c: '.kiro/hooks/lint-on-save.json' },
          ', hook ',
          { c: 'PostFileSave' },
          ', którego polecenie uruchamia linter. Kiro CLI V3 ładuje też globalne hooki z ',
          { c: '~/.kiro/hooks/' },
          '. Tabela oznacza hooki zdarzeniowe, polecenia powłoki, prompty agenta i tworzenie hooków na czacie dla IDE, CLI i aplikacji webowej, a nie dla aplikacji mobilnych. Pełną listę wyzwalaczy strona odsyła do osobnego dokumentu. Ten artykuł tej listy nie powtarza.',
        ],
      ],
    },
    {
      id: 'sdd',
      title: 'Jak Kiro ma się do rozwoju sterowanego specyfikacją',
      paragraphs: [
        [
          'Kiro i spec-driven development, tak jak opisuje to dokumentacja specyfikacji, to trójfazowy przebieg: zapisać ',
          { c: 'requirements.md' },
          ' albo ',
          { c: 'bugfix.md' },
          ', potem ',
          { c: 'design.md' },
          ', potem ',
          { c: 'tasks.md' },
          ' i wykonać zadania z tego pliku. Strona główna mówi, że specyfikacje utrwalają zamysł przed kodem i sprawdzają wynik później, i wymienia analizę wymagań, która łapie luki przed projektem, property-based tests i Bugfix Specs. To SDD w sensie przewodnika ',
          page('rozwój sterowany specyfikacją', '/spec-driven-development/'),
          ': zapisana specyfikacja jest dokumentem, z którym sprawdza się implementację. Dokumentacja opisuje te sprawdzenia wewnątrz Kiro.',
        ],
        [
          'Specyfikacje Kiro to pliki Markdown w projekcie, więc ',
          { c: 'requirements.md' },
          ', ',
          { c: 'design.md' },
          ' i ',
          { c: 'tasks.md' },
          ' da się czytać bez otwartego produktu. Przebieg, który je tworzy, analizuje i uruchamia zadania, należy do Kiro. Pliki steering i hooks stoją obok: steering to trwały kontekst projektu, a hooks to polecenia albo prompty na zdarzenie.',
        ],
      ],
    },
    {
      id: 'compare',
      title: 'Specyfikacje Kiro a format sprawdzany w CI',
      paragraphs: [
        [
          page('SpecsCore', '/'),
          ' to format Markdown dla funkcjonalności, wymagań i kryteriów akceptacji oraz ',
          page('interfejs wiersza poleceń', '/cli/'),
          ', którego polecenie ',
          { c: 'specscore spec lint' },
          ' sprawdza drzewo specyfikacji. Format jest w ',
          us('specscore/specscore', 'https://github.com/specscore/specscore'),
          ' na ',
          us('licencji Creative Commons Attribution 4.0', 'https://github.com/specscore/specscore/blob/main/LICENSE'),
          '. CLI jest w ',
          us('specscore/specscore-cli', 'https://github.com/specscore/specscore-cli'),
          ' na ',
          us('licencji Apache-2.0', 'https://github.com/specscore/specscore-cli/blob/main/LICENSE'),
          '. W tym repozytorium ',
          us('dogfood.yml', 'https://github.com/specscore/specscore/blob/main/.github/workflows/dogfood.yml'),
          ' instaluje przypięte wydanie CLI i uruchamia ',
          { c: 'specscore spec lint' },
          ' przy pull requestach i przy pushach na main. To zadanie CI sprawdza format SpecsCore.',
        ],
        [
          'Strona feature specs opisuje Analyze Requirements jako krok wybierany w edytorze, a tabela specyfikacji oznacza ten krok dla IDE i CLI. Correctness, czyli property-based tests, jest oznaczone tylko dla IDE. Sprawdzenie SpecsCore to polecenie ',
          { c: 'specscore spec lint' },
          ' w przepływie dogfood powyżej. Drzewo SpecsCore nie wymaga konta Kiro. Pełne porównanie to ',
          page('SpecsCore vs Kiro', '/vs/kiro/'),
          ', a ',
          page('narzędzia rozwoju sterowanego specyfikacją', '/spec-driven-development/tools/'),
          ' stawia Kiro obok innych narzędzi na jednej stronie.',
        ],
      ],
    },
  ],
  faqTitle: 'Częste pytania',
  faqs: [
    {
      q: 'Czym jest Kiro?',
      a: [
        'Agentowy system inżynierii oparty na AI od AWS, dostępny jako IDE, CLI, interfejs webowy, aplikacje mobilne i Kiro Crew, według ',
        them('strony głównej Kiro', home),
        ' czytanej 10 grudnia 2026. Specyfikacje Kiro to pliki ',
        { c: 'requirements.md' },
        ', ',
        { c: 'design.md' },
        ' i ',
        { c: 'tasks.md' },
        ', które opisuje ',
        them('dokumentacja specyfikacji', specs),
        '.',
      ],
    },
    {
      q: 'Czy Kiro jest darmowe?',
      a: [
        them('Strona cen', pricing),
        ', czytana 10 grudnia 2026, wymienia poziom Kiro Free za 0 USD z 50 kredytami. Dział pytań na tej stronie nazywa go bezterminowym darmowym poziomem z 50 kredytami miesięcznie. Ta sama strona wymienia plany płatne. Ceny są tam bez podatku. Przy logowaniu społecznościowym albo przez AWS Builder ID strona podaje modele open-weight i Claude Sonnet 4.5. Mówi też, że darmowy poziom nie jest dostępny w Kiro Enterprise ani w regionach AWS GovCloud (US). To liczby i warunki podane tego dnia.',
      ],
    },
    {
      q: 'Czy Kiro używa EARS?',
      a: [
        'Tak. ',
        them('Strona feature specs', feature),
        ', zaktualizowana 15 listopada 2026, mówi, że ',
        { c: 'requirements.md' },
        ' używa notacji EARS i podaje jeden wzorzec: WHEN [condition/event], THE SYSTEM SHALL [expected behavior]. Szerszą notację omawia ',
        page('artykuł o składni EARS', '/articles/ears-requirements/'),
        '.',
      ],
    },
    {
      q: 'Jakie są alternatywy dla Kiro?',
      a: [
        'Alternatywy dla Kiro i konkurenci Kiro to inne sposoby trzymania specyfikacji obok kodu. Porównuje je przewodnik ',
        page('alternatywy dla Kiro (po angielsku)', '/alternatives/kiro/'),
        '. Porównanie ze SpecsCore to ',
        page('SpecsCore vs Kiro', '/vs/kiro/'),
        '. Jedno z nich wyjaśnia artykuł ',
        page('OpenSpec co to', '/articles/openspec/'),
        '.',
      ],
    },
  ],
  sourcesTitle: 'Źródła',
  sourcesNote:
    'Strony Kiro czytane 10 grudnia 2026. Gdzie dokument podaje własną datę aktualizacji, jest ona powtórzona poniżej. Liczby cen to te ze strony cen tego dnia.',
  sources: [
    { href: home, label: 'Strona główna Kiro — What is Kiro? (czytane 10 grudnia 2026)' },
    { href: specs, label: 'Dokumentacja Kiro — Specs (czytane 10 grudnia 2026)' },
    { href: feature, label: 'Dokumentacja Kiro — Feature specs i EARS (strona zaktualizowana 15 listopada 2026)' },
    { href: requirements, label: 'Dokumentacja Kiro — Requirements-first (strona zaktualizowana 15 listopada 2026)' },
    { href: steering, label: 'Dokumentacja Kiro — Steering (czytane 10 grudnia 2026)' },
    { href: hooks, label: 'Dokumentacja Kiro — Hooks (strona zaktualizowana 15 listopada 2026)' },
    { href: mcp, label: 'Dokumentacja Kiro — Model Context Protocol (strona zaktualizowana 27 listopada 2026)' },
    { href: acp, label: 'Dokumentacja Kiro — Agent Client Protocol (strona zaktualizowana 8 grudnia 2026)' },
    { href: pricing, label: 'Kiro — cennik (czytane 10 grudnia 2026)' },
    { href: license, label: 'Kiro — licencja (czytane 10 grudnia 2026)' },
    { href: 'https://github.com/specscore/specscore', label: 'Repozytorium formatu SpecsCore' },
    { href: 'https://github.com/specscore/specscore/blob/main/LICENSE', label: 'Licencja formatu SpecsCore (Creative Commons Attribution 4.0)' },
    { href: 'https://github.com/specscore/specscore-cli', label: 'Repozytorium CLI SpecsCore' },
    { href: 'https://github.com/specscore/specscore-cli/blob/main/LICENSE', label: 'Licencja CLI SpecsCore (Apache-2.0)' },
    { href: 'https://github.com/specscore/specscore/blob/main/.github/workflows/dogfood.yml', label: 'specscore/specscore — przepływ CI dogfood' },
  ],
  relatedTitle: 'Powiązane',
  related: [
    { href: '/vs/kiro/', label: 'SpecsCore vs Kiro' },
    { href: '/alternatives/kiro/', label: 'Alternatywy dla Kiro (po angielsku)' },
    { href: '/alternatives/', label: 'Alternatywy (po angielsku)' },
    { href: '/spec-driven-development/tools/', label: 'Narzędzia rozwoju sterowanego specyfikacją' },
    { href: '/spec-driven-development/', label: 'Rozwój sterowany specyfikacją' },
    { href: '/articles/ears-requirements/', label: 'Składnia wymagań EARS' },
    { href: '/articles/openspec/', label: 'OpenSpec co to' },
  ],
  ctaTitle: 'Niech specyfikację da się sprawdzić.',
  ctaInstall: 'Zainstaluj CLI',
  ctaSkills: 'Skille AI',
  ctaGithub: 'Format na GitHubie',
};
