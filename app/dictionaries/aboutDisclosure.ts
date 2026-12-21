import type { Lang } from "@/dictionaries/header";

type Disclosure = {
  title: string;
  documents: string;
  license: string;
  financialTitle: string;
  financial: string;
  financialYear: string;
  auditReport: string;
  view: string;
  consolidatedTitle: string;
  consolidated: string;
  commission: string;
  commissionIntro: string;
  columns: [string, string, string];
  feeTypes: [string, string, string, string, string, string];
  agreement: string;
  feeNotes: string[];
  principlesTitle: string;
  principles: string[];
  factorsTitle: string;
  factors: string[];
  consultingTitle: string;
  consulting: string[];
  free: string;
  consultingContracts: string;
  relationships: string;
  affiliation: string;
  affiliationText: string;
  insurers: string;
  insurersText: string;
  other: string;
  pools: string;
  poolsText: string;
  changes: string;
  changesText: string;
};

const ru: Disclosure = {
  title: "Раскрытие обязательной информации",
  documents: "Лицензия и официальные документы",
  license: "Лицензия страхового брокера № 2.3.2 от 05.09.2023",
  financialTitle: "Годовая финансовая отчётность, подтверждённая аудиторской организацией",
  financial: "Годовая финансовая отчётность, подтверждённая аудиторской организацией, за {year} год",
  financialYear: "{year} год",
  auditReport: "Аудиторский отчёт",
  view: "Просмотреть",
  consolidatedTitle: "Консолидированная отчётность",
  consolidated: "Дочерних организаций нет, консолидированная отчётность не составляется.",
  commission: "Минимальные и максимальные размеры комиссионного вознаграждения",
  commissionIntro: "Приложение № 1 к Правилам осуществления деятельности страхового брокера ТОО «Страховой брокер Дионис». База расчёта процентного вознаграждения — начисленная страховая премия, если иное не установлено договором. При заключении договоров страхования вознаграждение уплачивается страхователем согласно пункту 7 статьи 17 Закона РК «О страховой деятельности» с учётом предусмотренных законом исключений.",
  columns: ["Вид страхования / форма вознаграждения", "Минимум", "Максимум"],
  feeTypes: ["Обязательное страхование (процент от страховой премии)", "Обязательное страхование (фиксированная денежная сумма)", "Добровольное страхование (процент от страховой премии)", "Сопровождение и урегулирование убытков по добровольному страхованию", "Добровольное страхование (фиксированная денежная сумма)", "Добровольное страхование (комбинированная форма, если предусмотрена договором)"],
  agreement: "По соглашению сторон",
  feeNotes: [
    "Диапазоны применяются только при допустимости выплаты вознаграждения по конкретной сделке согласно законодательству Республики Казахстан и определяют предельные границы признания доходов от соответствующей деятельности.",
    "Конкретный размер вознаграждения устанавливается индивидуально в договоре в пределах утверждённых лимитов. При фиксированной стоимости порядок и алгоритм расчёта подробно раскрываются в договоре.",
    "Вознаграждение может устанавливаться в процентной, фиксированной или комбинированной форме, если это предусмотрено договором. Различия ставок по аналогичным видам страхования допускаются при объективных коммерческих и экономических основаниях.",
    "Специальные ограничения уполномоченного органа и нормы законодательства Республики Казахстан имеют приоритет над внутренними правилами.",
    "Клиент вправе в любой момент получить полную и достоверную информацию о расчётной базе, порядке расчёта и условиях выплаты, обратившись к ответственному работнику Товарищества."
  ],
  principlesTitle: "Принципы определения стоимости услуг",
  principles: ["Законность", "Экономическая обоснованность размера вознаграждения", "Прозрачность расчёта и выплаты", "Договорная определённость", "Приоритет интересов клиента и объективность выбора страхования", "Предотвращение конфликта интересов"],
  factorsTitle: "При расчёте учитываются",
  factors: ["Вид страхования и страховая премия", "Характер, сложность и уровень риска", "Объём, трудоёмкость и специфика услуг", "Особенности размещения риска, включая сострахование", "Количество участников сделки и дополнительное сопровождение", "Расходы Товарищества и рыночные условия"],
  consultingTitle: "Консультационные услуги",
  consulting: ["Консультирование по видам и условиям страхования", "Выявление и анализ страховых рисков", "Сравнение предложений и подбор страховой защиты", "Разъяснение условий договоров, ограничений и исключений", "Консультирование по урегулированию страховых случаев и получению выплат"],
  free: "Первичная консультация бесплатна: оплата за неё не взимается ни сразу, ни при заключении договора.",
  consultingContracts: "Количество заключённых отдельных договоров на оказание консультационных услуг: 0.",
  relationships: "Связи со страховыми организациями",
  affiliation: "Аффилированность",
  affiliationText: "Факты аффилированности со страховыми (перестраховочными) организациями — резидентами и нерезидентами Республики Казахстан отсутствуют.",
  insurers: "Действующие договоры со страховыми организациями",
  insurersText: "Количество действующих договоров (официальных связей) со страховыми организациями: 3.",
  other: "Иные сведения",
  pools: "Страховые и перестраховочные пулы",
  poolsText: "Товарищество не является участником страховых (перестраховочных) пулов и не осуществляет управление их деятельностью.",
  changes: "Изменение адреса или наименования",
  changesText: "Изменений адреса и наименования Товарищества не было.",
};

const kz: Disclosure = {
  title: "Міндетті ақпаратты ашу",
  documents: "Лицензия және ресми құжаттар",
  license: "Сақтандыру брокерінің 05.09.2023 жылғы № 2.3.2 лицензиясы",
  financialTitle: "Аудиторлық ұйым растаған жылдық қаржылық есептілік",
  financial: "{year} жылға арналған аудиторлық ұйым растаған жылдық қаржылық есептілік",
  financialYear: "{year} жыл",
  auditReport: "Аудиторлық есеп",
  view: "Қарау",
  consolidatedTitle: "Шоғырландырылған есептілік",
  consolidated: "Еншілес ұйымдар жоқ, шоғырландырылған есептілік жасалмайды.",
  commission: "Комиссиялық сыйақының ең төменгі және ең жоғары мөлшерлері",
  commissionIntro: "«Дионис сақтандыру брокері» ЖШС сақтандыру брокерінің қызметін жүзеге асыру қағидаларына № 1 қосымша. Егер шартта өзгеше белгіленбесе, пайыздық сыйақыны есептеу базасы — есептелген сақтандыру сыйлықақысы. Сақтандыру шарттары жасалған кезде сыйақыны Қазақстан Республикасының «Сақтандыру қызметі туралы» Заңының 17-бабының 7-тармағына сәйкес заңда көзделген ерекшеліктерді ескере отырып, сақтанушы төлейді.",
  columns: ["Сақтандыру түрі / сыйақы нысаны", "Ең төменгі", "Ең жоғары"],
  feeTypes: ["Міндетті сақтандыру (сақтандыру сыйлықақысынан пайызбен)", "Міндетті сақтандыру (тіркелген ақшалай сома)", "Ерікті сақтандыру (сақтандыру сыйлықақысынан пайызбен)", "Ерікті сақтандыру бойынша залалдарды сүйемелдеу және реттеу", "Ерікті сақтандыру (тіркелген ақшалай сома)", "Ерікті сақтандыру (шартта көзделген аралас нысан)"],
  agreement: "Тараптардың келісімі бойынша",
  feeNotes: [
    "Аралықтар сыйақы төлеуге Қазақстан Республикасының заңнамасына сәйкес рұқсат етілген мәмілелерге ғана қолданылады және тиісті қызметтен кірістерді танудың шекті мөлшерлерін белгілейді.",
    "Нақты сыйақы бекітілген шектерде әрбір шартта жеке белгіленеді. Тіркелген құн кезінде есептеу тәртібі мен алгоритмі шартта егжей-тегжейлі көрсетіледі.",
    "Шартта көзделсе, сыйақы пайыздық, тіркелген немесе аралас нысанда белгіленуі мүмкін. Ұқсас сақтандыру түрлері бойынша мөлшерлердің айырмашылығына объективті коммерциялық және экономикалық негіздер болғанда жол беріледі.",
    "Уәкілетті органның арнайы шектеулері мен Қазақстан Республикасы заңнамасының нормалары ішкі қағидалардан басым.",
    "Клиент Серіктестіктің жауапты қызметкеріне жүгініп, кез келген уақытта есептеу базасы, сыйақыны есептеу тәртібі мен төлеу талаптары туралы толық әрі дұрыс ақпарат алуға құқылы."
  ],
  principlesTitle: "Қызмет құнын қалыптастыру қағидаттары",
  principles: ["Заңдылық", "Сыйақы мөлшерінің экономикалық негізділігі", "Есептеу мен төлеудің ашықтығы", "Шарт талаптарының айқындылығы", "Клиент мүдделерінің басымдығы және сақтандыруды объективті таңдау", "Мүдделер қақтығысының алдын алу"],
  factorsTitle: "Есептеу кезінде ескерілетін факторлар",
  factors: ["Сақтандыру түрі мен сыйлықақысы", "Тәуекелдің сипаты, күрделілігі және деңгейі", "Қызметтердің көлемі, еңбек сыйымдылығы және ерекшелігі", "Тәуекелді орналастыру ерекшеліктері, оның ішінде бірлесіп сақтандыру", "Мәмілеге қатысушылар саны және қосымша сүйемелдеу", "Серіктестік шығыстары және нарық жағдайы"],
  consultingTitle: "Консультациялық қызметтер",
  consulting: ["Сақтандыру түрлері мен талаптары бойынша консультациялар", "Сақтандыру тәуекелдерін анықтау және талдау", "Ұсыныстарды салыстыру және сақтандыру қорғанысын таңдау", "Шарт талаптарын, шектеулер мен алып тастауларды түсіндіру", "Сақтандыру жағдайларын реттеу және төлемдерді алу бойынша консультациялар"],
  free: "Алғашқы консультация тегін: ол үшін бірден де, шарт жасалған кезде де ақы алынбайды.",
  consultingContracts: "Консультациялық қызметтер көрсетуге жасалған жеке шарттар саны: 0.",
  relationships: "Сақтандыру ұйымдарымен байланыстар",
  affiliation: "Үлестестік",
  affiliationText: "Қазақстан Республикасының резиденттері және бейрезиденттері болып табылатын сақтандыру (қайта сақтандыру) ұйымдарымен үлестестік фактілері жоқ.",
  insurers: "Сақтандыру ұйымдарымен қолданыстағы шарттар",
  insurersText: "Сақтандыру ұйымдарымен қолданыстағы шарттар (ресми байланыстар) саны: 3.",
  other: "Өзге мәліметтер",
  pools: "Сақтандыру және қайта сақтандыру пулдары",
  poolsText: "Серіктестік сақтандыру (қайта сақтандыру) пулдарының қатысушысы емес және олардың қызметін басқармайды.",
  changes: "Мекенжайдың немесе атаудың өзгеруі",
  changesText: "Серіктестіктің мекенжайы мен атауы өзгерген жоқ.",
};

const en: Disclosure = {
  title: "Mandatory disclosures",
  documents: "Licence and official documents",
  license: "Insurance broker licence No. 2.3.2 dated 05 September 2023",
  financialTitle: "Annual financial statements confirmed by an audit organisation",
  financial: "Annual financial statements confirmed by an audit organisation for {year}",
  financialYear: "{year}",
  auditReport: "Auditor’s report",
  view: "View",
  consolidatedTitle: "Consolidated financial statements",
  consolidated: "There are no subsidiaries; consolidated financial statements are not prepared.",
  commission: "Minimum and maximum commission rates",
  commissionIntro: "Appendix No. 1 to the Rules for conducting insurance brokerage activities of Dionis Insurance Broker LLP. Percentage-based remuneration is calculated on the accrued insurance premium unless otherwise specified in the contract. For insurance contracts, remuneration is paid by the policyholder under Article 17(7) of the Law of Kazakhstan on Insurance Activities, subject to statutory exceptions.",
  columns: ["Insurance type / form of remuneration", "Minimum", "Maximum"],
  feeTypes: ["Compulsory insurance (percentage of premium)", "Compulsory insurance (fixed monetary amount)", "Voluntary insurance (percentage of premium)", "Claims assistance and settlement for voluntary insurance", "Voluntary insurance (fixed monetary amount)", "Voluntary insurance (combined form, where provided by the contract)"],
  agreement: "By agreement of the parties",
  feeNotes: [
    "The ranges apply only when payment of remuneration is permitted for the specific transaction under the laws of Kazakhstan and define the limits for recognising revenue from the relevant activity.",
    "The specific fee is agreed individually in the contract within the approved limits. For a fixed fee, the calculation procedure and method are detailed in the contract.",
    "Remuneration may be percentage-based, fixed or combined as provided in the contract. Different rates for similar insurance types are permitted when justified by objective commercial and economic factors.",
    "Specific regulatory restrictions and the laws of Kazakhstan take precedence over the internal rules.",
    "The client may request complete and accurate information about the calculation basis, method and payment terms at any time from the responsible employee of the Company."
  ],
  principlesTitle: "Principles of fee determination",
  principles: ["Legality", "Economic justification of remuneration", "Transparent calculation and payment", "Contractual clarity", "Priority of client interests and objective insurance selection", "Prevention of conflicts of interest"],
  factorsTitle: "Calculation factors",
  factors: ["Insurance type and premium", "Nature, complexity and level of risk", "Scope, effort and specifics of services", "Risk placement, including co-insurance", "Number of parties and additional assistance", "Company expenses and market conditions"],
  consultingTitle: "Consulting services",
  consulting: ["Advice on insurance types and terms", "Identification and analysis of insurance risks", "Comparison of offers and selection of insurance protection", "Explanation of contract terms, limits and exclusions", "Advice on claims settlement and insurance payments"],
  free: "The initial consultation is free; no fee is charged either immediately or when a contract is concluded.",
  consultingContracts: "Number of separate consulting service contracts concluded: 0.",
  relationships: "Relationships with insurance organisations",
  affiliation: "Affiliation",
  affiliationText: "There are no affiliations with insurance or reinsurance organisations, whether resident or non-resident in Kazakhstan.",
  insurers: "Active contracts with insurance organisations",
  insurersText: "Number of active contracts (official relationships) with insurance organisations: 3.",
  other: "Other information",
  pools: "Insurance and reinsurance pools",
  poolsText: "The Company is not a participant in insurance or reinsurance pools and does not manage them.",
  changes: "Changes of address or name",
  changesText: "There have been no changes to the Company's address or name.",
};

export function getAboutDisclosure(lang: Lang): Disclosure {
  return lang === "kz" ? kz : lang === "en" ? en : ru;
}
