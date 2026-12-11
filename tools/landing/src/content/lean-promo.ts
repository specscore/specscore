import type { LangCode } from '../lib/languages.ts';

/** Copy for the homepage section that introduces Lean as specification.
 * The linked page and the example are English only. */
export interface LeanPromoCopy {
  title: string;
  body: string;
  howItWorks: string;
  example: string;
}

export const leanPageRoute = '/lean-as-specification/';
export const leanExampleHref = 'https://github.com/specscore/specscore/tree/main/examples/lean-wallet';

const copies: Record<LangCode, LeanPromoCopy> = {
  'en': {
    title: 'Lean as specification',
    body: 'Most requirements are fine in Markdown. A few — money movements, exclusive allocation, lifecycle rules — must never break. For those, SpecsCore lets you state the rule as a Lean 4 proposition linked to its requirement, let AI agents write the proof, and test your code against the executable model. Optional. Available since specscore-cli 0.66.0; a pilot on a real product is next. The runnable example is on GitHub.',
    howItWorks: 'How it works',
    example: 'Example on GitHub',
  },
  'es': {
    title: 'Lean como especificación',
    body: 'La mayoría de los requisitos están bien en Markdown. Unos pocos —movimientos de dinero, asignación exclusiva, reglas de ciclo de vida— no deben romperse nunca. Para ellos, SpecsCore te permite expresar la regla como una proposición de Lean 4 vinculada a su requisito, dejar que agentes de IA escriban la prueba y probar tu código contra el modelo ejecutable. Opcional. Disponible desde specscore-cli 0.66.0; el siguiente paso es un piloto en un producto real. El ejemplo ejecutable está en GitHub.',
    howItWorks: 'Cómo funciona',
    example: 'Ejemplo en GitHub',
  },
  'de': {
    title: 'Lean als Spezifikation',
    body: 'Die meisten Anforderungen sind in Markdown gut aufgehoben. Einige wenige – Geldbewegungen, exklusive Zuteilung, Lebenszyklusregeln – dürfen nie brechen. Für diese kannst du in SpecsCore die Regel als Lean-4-Aussage formulieren, verknüpft mit ihrer Anforderung, den Beweis von KI-Agenten schreiben lassen und deinen Code gegen das ausführbare Modell testen. Optional. Verfügbar seit specscore-cli 0.66.0; als Nächstes folgt ein Pilot an einem echten Produkt. Das lauffähige Beispiel liegt auf GitHub.',
    howItWorks: 'So funktioniert es',
    example: 'Beispiel auf GitHub',
  },
  'fr': {
    title: 'Lean comme spécification',
    body: 'La plupart des exigences se portent bien en Markdown. Quelques-unes — mouvements d’argent, allocation exclusive, règles de cycle de vie — ne doivent jamais céder. Pour celles-là, SpecsCore vous permet d’énoncer la règle comme une proposition Lean 4 liée à son exigence, de confier la preuve à des agents IA et de tester votre code contre le modèle exécutable. Facultatif. Disponible depuis specscore-cli 0.66.0 ; un pilote sur un vrai produit vient ensuite. L’exemple exécutable est sur GitHub.',
    howItWorks: 'Comment ça marche',
    example: 'Exemple sur GitHub',
  },
  'it': {
    title: 'Lean come specifica',
    body: 'La maggior parte dei requisiti sta bene in Markdown. Alcuni — movimenti di denaro, assegnazione esclusiva, regole di ciclo di vita — non devono mai rompersi. Per questi, SpecsCore ti permette di esprimere la regola come proposizione Lean 4 collegata al suo requisito, affidare la dimostrazione ad agenti IA e testare il tuo codice contro il modello eseguibile. Facoltativo. Disponibile da specscore-cli 0.66.0; il prossimo passo è un pilota su un prodotto reale. L’esempio eseguibile è su GitHub.',
    howItWorks: 'Come funziona',
    example: 'Esempio su GitHub',
  },
  'pl': {
    title: 'Lean jako specyfikacja',
    body: 'Większości wymagań wystarczy Markdown. Kilka z nich — przepływy pieniędzy, wyłączny przydział, reguły cyklu życia — nie może nigdy zawieść. Dla nich SpecsCore pozwala zapisać regułę jako twierdzenie Lean 4 powiązane z wymaganiem, zlecić dowód agentom AI i testować kod względem wykonywalnego modelu. Opcjonalne. Dostępne od specscore-cli 0.66.0; następny krok to pilotaż na prawdziwym produkcie. Działający przykład jest na GitHubie.',
    howItWorks: 'Jak to działa',
    example: 'Przykład na GitHubie',
  },
  'pt-br': {
    title: 'Lean como especificação',
    body: 'A maioria dos requisitos fica bem em Markdown. Alguns — movimentações de dinheiro, alocação exclusiva, regras de ciclo de vida — nunca podem falhar. Para esses, o SpecsCore permite expressar a regra como uma proposição Lean 4 ligada ao requisito, deixar agentes de IA escreverem a prova e testar seu código contra o modelo executável. Opcional. Disponível desde o specscore-cli 0.66.0; o próximo passo é um piloto em um produto real. O exemplo executável está no GitHub.',
    howItWorks: 'Como funciona',
    example: 'Exemplo no GitHub',
  },
  'ru': {
    title: 'Lean как спецификация',
    body: 'Большинству требований хватает Markdown. Но некоторые — движение денег, эксклюзивное распределение, правила жизненного цикла — не должны нарушаться никогда. Для них SpecsCore позволяет записать правило как утверждение на Lean 4, связанное с требованием, поручить доказательство ИИ-агентам и тестировать ваш код по исполняемой модели. Необязательно. Доступно с specscore-cli 0.66.0; дальше — пилот на реальном продукте. Работающий пример уже на GitHub.',
    howItWorks: 'Как это работает',
    example: 'Пример на GitHub',
  },
  'tr': {
    title: 'Spesifikasyon olarak Lean',
    body: 'Çoğu gereksinim için Markdown yeterlidir. Ancak birkaçı — para hareketleri, münhasır tahsis, yaşam döngüsü kuralları — asla bozulmamalıdır. Bunlar için SpecsCore, kuralı gereksinimine bağlı bir Lean 4 önermesi olarak yazmanıza, ispatı yapay zekâ ajanlarına bırakmanıza ve kodunuzu çalıştırılabilir modele karşı test etmenize olanak tanır. İsteğe bağlı. specscore-cli 0.66.0 sürümünden beri mevcut; sıradaki adım gerçek bir üründe pilot. Çalışan örnek GitHub’da.',
    howItWorks: 'Nasıl çalışır',
    example: 'GitHub’daki örnek',
  },
  'uk': {
    title: 'Lean як специфікація',
    body: 'Більшості вимог достатньо Markdown. Але деякі — рух коштів, виключний розподіл, правила життєвого циклу — не мають порушуватися ніколи. Для них SpecsCore дозволяє записати правило як твердження Lean 4, пов’язане з вимогою, доручити доведення ШІ-агентам і тестувати ваш код за виконуваною моделлю. Необов’язково. Доступно з specscore-cli 0.66.0; далі — пілот на реальному продукті. Робочий приклад уже на GitHub.',
    howItWorks: 'Як це працює',
    example: 'Приклад на GitHub',
  },
  'ja': {
    title: 'Lean を仕様として',
    body: 'ほとんどの要件は Markdown で十分です。しかし、資金の移動、排他的な割り当て、ライフサイクルのルールなど、決して破られてはならないものもあります。そうした要件について、SpecsCore ではルールを要件にリンクした Lean 4 の命題として記述し、証明を AI エージェントに任せ、実行可能なモデルに対してコードをテストできます。任意の機能です。specscore-cli 0.66.0 から利用できます。次は実際のプロダクトでのパイロットです。動作するサンプルは GitHub にあります。',
    howItWorks: '仕組み',
    example: 'GitHub のサンプル',
  },
  'zh-cn': {
    title: 'Lean 作为规格',
    body: '大多数需求用 Markdown 就够了。但少数规则——资金流动、排他性分配、生命周期规则——绝不能被破坏。对于这些规则，SpecsCore 让你把规则写成与需求关联的 Lean 4 命题，由 AI 智能体编写证明，并用可执行模型测试你的代码。可选功能。自 specscore-cli 0.66.0 起可用，下一步是在真实产品上试点。可运行的示例已在 GitHub 上。',
    howItWorks: '工作原理',
    example: 'GitHub 上的示例',
  },
  'zh-tw': {
    title: 'Lean 作為規格',
    body: '大多數需求用 Markdown 就足夠。但少數規則——資金流動、排他性分配、生命週期規則——絕不能被破壞。對於這些規則，SpecsCore 讓你把規則寫成與需求連結的 Lean 4 命題，由 AI 代理撰寫證明，並以可執行模型測試你的程式碼。選用功能。自 specscore-cli 0.66.0 起可用，下一步是在真實產品上試行。可執行的範例已在 GitHub 上。',
    howItWorks: '運作方式',
    example: 'GitHub 上的範例',
  },
  'ko': {
    title: 'Lean을 명세로',
    body: '대부분의 요구사항은 Markdown으로 충분합니다. 하지만 자금 이동, 배타적 할당, 수명 주기 규칙처럼 절대 깨져서는 안 되는 규칙도 있습니다. 이런 규칙은 SpecsCore에서 요구사항에 연결된 Lean 4 명제로 작성하고, 증명은 AI 에이전트에게 맡기고, 실행 가능한 모델에 대해 코드를 테스트할 수 있습니다. 선택 사항입니다. specscore-cli 0.66.0부터 사용할 수 있으며, 다음 단계는 실제 제품에서의 파일럿입니다. 실행 가능한 예제는 GitHub에 있습니다.',
    howItWorks: '작동 방식',
    example: 'GitHub 예제',
  },
};

export function leanPromoCopy(locale: LangCode): LeanPromoCopy { return copies[locale]; }
