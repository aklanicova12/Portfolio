export interface SubjectArticle {
  title: string;
  subtitle: string;
  url: string;
  isMasterpiece?: boolean;
}

export interface BookInspiration {
  title: string;
  author: string;
  context: string;
}

export interface Takeaway {
  title: string;
  description: string;
}

export type SemesterId = 'semestr-1' | 'semestr-2' | 'semestr-3' | 'semestr-4';

export interface Subject {
  id: string;
  semester: SemesterId;
  code?: string;
  title: string;
  tags: string[];
  insightsTitle?: string;
  insights?: string;
  practiceTitle?: string;
  practice?: string;
  visionTitle?: string;
  vision?: string;
  quote?: string;
  isIskm06?: boolean;
  isCreativeWork?: boolean;
  isInfoBehavior?: boolean;
  isDesignManagement?: boolean;
  isEffectiveTeaching?: boolean;
  isPlaceholder?: boolean;
  articles?: SubjectArticle[];
  bookInspiration?: BookInspiration;
  aiQuoteTitle?: string;
  feelingsTitle?: string;
  feelings?: string;
  takeaways?: Takeaway[];
  applicationTitle?: string;
  application?: string;
}

export interface Hotspot {
  id: SemesterId;
  letter: string;
  label: string;
  title: string;
  delay: number;
  isLocked: boolean;
}

export const SUBJECTS: Subject[] = [
  {
    id: 'ucici-se-spolecnost',
    semester: 'semestr-1',
    title: 'Učící se společnost',
    tags: ['EDTech', 'Systemic Change', 'Digital Evolution'],
    insightsTitle: 'Insights',
    insights: 'Tento předmět pro mě představoval zásadní milník. Pomohl mi hlouběji proniknout do profilace EDtech a ujasnit si, jakým tématům se chci v rámci magisterské práce věnovat. Získala jsem ucelený přehled o příležitostech i problémech, které hýbou dnešní učící se společností.',
    practiceTitle: 'Practice',
    practice: 'Skrze psaní odborných textů jsem se naučila efektivně vyhledávat a kriticky hodnotit zdroje. Tento proces mě inspiroval k hledání vlastních cest k informacím i mimo školu – aktivně nyní sleduji oborové podcasty a zahraniční trendy, což přímo aplikuji do své lektorské praxe.',
    visionTitle: 'Vision',
    vision: 'Moje vize směřuje k vytváření inkluzivního vzdělávacího prostředí, kde technologie slouží jako most, nikoli bariéra. Chci se nadále věnovat propojování teorie s reálnými potřebami studentů v digitálním věku.',
    quote: 'AI nenahradí učitele. Ale učitelé, kteří využívají AI, nahradí ty, kteří ji nevyužívají.',
    isIskm06: true,
    articles: [
      { title: 'Role chatbotů v seberegulaci', subtitle: 'Jak AI pomáhá studentům řídit vlastní proces učení.', url: 'https://medium.com/edtech-kisk/role-chatbotů-a-podpora-jednotlivých-fází-seberegulace-6ddd7b2ef202' },
      { title: 'Evoluce učitele: Od křídy k AI', subtitle: 'Transformace role pedagoga v digitální éře.', url: 'https://medium.com/edtech-kisk/učitel-a-jeho-evoluce-od-tabule-a-křídy-k-umělé-inteligenci-cec39d6348f9' },
      { title: 'Konec pevných rozvrhů', subtitle: 'Výzvy a svoboda asynchronního vzdělávání.', url: 'https://medium.com/edtech-kisk/konec-pevných-rozvrhů-proč-asynchronní-studium-vyžaduje-víc-než-jen-přístup-k-internetu-dfd304c73d66' },
      { title: 'RVP a realita', subtitle: 'Kritický pohled na systémové kurikulum vs. školní praxe.', url: 'https://medium.com/edtech-kisk/rvp-a-realita-a8925f051049' },
      { title: 'Fenomén Scioškoly', subtitle: 'Analýza inovativního přístupu k prostředí a výuce.', url: 'https://medium.com/edtech-kisk/scioškoly-1cab9ebaff27' },
      { title: 'Finální odborná publikace', subtitle: 'Komplexní studie semestrálního výzkumu pro konferenci.', isMasterpiece: true, url: '#' }
    ]
  },
  {
    id: 'kreativni-prace-s-informacemi',
    semester: 'semestr-1',
    title: 'Kreativní práce s informacemi',
    tags: ['Journaling', 'Inspiration'],
    insightsTitle: 'Sebepoznání a práce s daty',
    insights: 'V tomto kurzu jsem se naučila efektivněji pracovat s informacemi a především je zaznamenávat tak, aby sloužily k hlubšímu pochopení tématu. Reflexe mých kolegů mi poskytly cenné srovnání, které mi pomohlo definovat, co mi při práci skutečně vyhovuje. S uspokojením jsem zjistila, že se v metodách zpracování informací již dobře orientuji a aktivně je využívám. Díky tomu jsem nyní schopná tyto postupy doporučovat i svým studentům na základě jejich konkrétních potřeb. Zároveň jsem si uvědomila, že stojí za to vzkřísit některé dřívější formy práce, které jsem opustila, a dát jim nový záměr.',
    practiceTitle: 'Lektorská praxe a journaling',
    practice: 'Kurz mi přinesl nové zdroje, které využívám pro sebe i pro své studenty při nastavování učebních metodik. Aktuálně se nejvíce soustředím na reflexivní journaling, který vnímám jako klíč k sebepoznání a dosahování cílů. Velmi mě baví představa kombinace journalingu s učením se novému jazyku – vést si deník přímo v cizí řeči.',
    visionTitle: 'Vize a budoucí rozvoj',
    vision: 'Přestože jsem o tématu měla povědomí už z bakalářského studia, kurz mě inspiroval k dalšímu bádání skrze podcasty a sociální sítě. Uvažuji o journalingu ve vzdělávání jako o základu své magisterské práce. Do budoucna se chci zaměřit na lepší organizaci – rozkládat práci do menších celků namísto nárazového plnění. Také mě nadchla myšlenka najít si pro studium „buddyho“ (parťáka), který mi pomůže hlídat progres, abych se nemusela spoléhat jen na náhodné reflexe od cizích lidí.',
    quote: '„Důležitým vhledem pro mě bylo uvědomění si vlastní odlišnosti – nezapadám do šablony tradičního studenta, protože vedu mnohem intenzivnější pracovní život než většina mých spolužáků. Tuto odlišnou perspektivu studentky-praktičky vnímám jako svou velkou přednost. Mým cílem je ji i nadále co nejúžeji propojovat se svým studiem a vytvářet tak synergii mezi akademickými znalostmi a reálnou lektorskou praxí.“',
    isCreativeWork: true
  },
  {
    id: 'informacni-chovani',
    semester: 'semestr-1',
    title: 'Informační chování',
    tags: ['Academic writing', 'Research', 'Mapping'],
    insightsTitle: 'Nové dovednosti',
    insights: 'Naučila jsem se precizně vyhledávat odborné studie a identifikovat v nich tzv. „research gaps“ – místa, která si zaslouží další zkoumání. Procvičila jsem si akademické psaní i citování a díky zpětné vazbě od kolegů jsem mohla porovnat různé přístupy k teoretickému zkoumání témat.',
    practiceTitle: 'Vazba na praxi',
    practice: 'Možnost zvolit si vlastní výzkumný záměr mi umožnila vytvořit základ pro mou magisterské práci. Nyní se cítím mnohem jistější v tom, jak podklady vyhledat, kriticky ohodnotit a následně si je obhájit. Pochopila jsem, že orientace v literatuře vyžaduje úsilí, ale přináší hluboký vhled, který mi dříve chyběl.',
    visionTitle: 'Osobní posun',
    vision: 'Podařilo se mi studium rozložit do více částí, což je pro mě velký krok vpřed v time-managementu. Pro komplexní přehled jsem vytvořila podrobnou myšlenkovou mapu, která mi pomohla vidět problém v širších souvislostech. Tento systém nyní doporučuji i kolegům jako recept na udržení přehledu.',
    quote: 'Cvičení dělá mistra – vím, že mě čeká ještě hodně práce, ale díky tomuto kurzu už vím, jak na to a kam směřovat.',
    isInfoBehavior: true
  },
  {
    id: 'design-management',
    semester: 'semestr-1',
    title: 'Design management a leadership masterclass',
    tags: ['Leadership', 'Design Thinking', 'AI Ethics'],
    insightsTitle: 'Teorie a realita',
    insights: 'Do kurzu jsem vstoupila se zájmem o design, který mě fascinuje, i když není mou primární profesí. Získala jsem vhled do aktuálních problémů designérů a potvrdila si, že teoretickým konceptům rozumím. Mojí největší výzvou zůstává přechod do reálného korporátního prostředí, ale kurz mi dodal sebevědomí – zjistila jsem, že k profesionální praxi nejsem tak daleko, jak jsem si myslela.',
    practiceTitle: 'Lektorská aplikace',
    practice: 'Získané principy už nyní aktivně přenáším do své práce. Maximálně cílím na individuální potřeby studentů a reflektuji jejich věková specifika v materiálech, které připravuji. Snažím se vystupovat z komfortní zóny, zejména v oblasti networkingu a navazování kontaktů.',
    visionTitle: 'Budoucí rozvoj',
    vision: 'Chci dál objevovat kvalitní zdroje v obrovském množství informací a hledat konkrétní nástroje, které hýbou oborem. Mým cílem je sledovat trendy a čerpat inspiraci tam, kde vzniká skutečná hodnota.',
    aiQuoteTitle: 'Člověk vs. Technologie',
    isDesignManagement: true,
    bookInspiration: {
      title: 'Atomic Habits (Atomové návyky)',
      author: 'James Clear, 2018',
      context: 'Klíčová inspirace pro seberozvoj a management'
    }
  },
  {
    id: 'praktikum-lektora',
    semester: 'semestr-1',
    title: 'Praktikum lektora',
    tags: ['Instructional Design', 'Educational Leadership', 'Learning Experience'],
    quote: '„Zajímavým momentem pro mě bylo, když jsem ostatním dávala rady, které jsem vlastně adresovala i sama sobě – proces hlubšího zamyšlení mě dovedl k uvědoměním, která jsem dříve přehlížela.“',
    feelingsTitle: 'Moje pocity',
    feelings: '„Absolvování kurzu pro mě bylo ve výsledku velmi uklidňující. Bylo skvělé slyšet názory ostatních a opět pocítit sounáležitost s kolektivem. Odborná komunita mě dokáže psychicky i metodicky obrovsky obohatit.“',
    insightsTitle: 'Klíčové poznatky a aha-momenty',
    takeaways: [
      { title: 'Pochopení trémy:', description: 'Uvědomila jsem si, kolik lidí má strach z mluvení na veřejnosti. Já sama jsem tento ostych léty praxe ztratila, ale až teď dokážu plně ocenit hodnotu klidu při mluvení.' },
      { title: 'Respekt k učebním stylům:', description: 'Modely Honeyho a Mumforda mi pomohly pochopit, že i tiché pozorování je přínosná forma učení.' },
      { title: 'Struktura a kontext:', description: 'Ponořila jsem se do Kirkpatrickova modelu. Nyní dokážu lekce stavět koncepčněji s jasným vzdělávacím cílem.' },
      { title: 'Práce s velkou skupinou:', description: 'Zkušenost s online výukou pro velkou skupinu mi ukázala nutnost přizpůsobit nastavení výuky.' }
    ],
    applicationTitle: 'Aplikace v praxi',
    application: '„Kladu velký důraz na práci s tichem – jako aktivní a rychlá lektorka jsem si uvědomila, že musím žákům dopřát dostatek času na promyšlení odpovědí.“',
    isEffectiveTeaching: true
  },
  {
    id: 'portfoliovy-seminar',
    semester: 'semestr-1',
    title: 'Portfoliový seminář',
    tags: ['WEB CODING', 'UX & AI', 'DIGITAL PORTFOLIO'],
    insightsTitle: 'Insights',
    insights: 'Tvorba vlastního portfolia a **kódování webu** pro mě představovaly obrovskou výzvu. Proces to byl náročný a hardwarově i softwarově těžký, ale právě to mě **posunulo skokově dopředu**. Naučila jsem se efektivněji propojovat principy **UX designu s možnostmi umělé inteligence**, což mi otevřelo zcela nové obzory v tom, jak přistupovat k digitální tvorbě a jak pracovat s nástroji, které mám k dispozici.',
    practiceTitle: 'Practice',
    practice: 'Během sepisování obsahu jsem si naplno uvědomila, **kolik věcí jsem již dokázala a úspěšně absolvovala**. Strach z toho, že nebudu mít portfolio čím naplnit, vystřídala jistota. Vzhledem k tomu, že jde o kontinuální prezentaci mé práce, vnímám to jako závazek k **udržení vysokého standardu** a neustálému rozvoji. Blížící se obhajoba na konci studia sice vytváří přirozený tlak, ale ten mě motivuje k tomu, aby byla výsledná stránka skutečně reprezentativní. Tento předmět mě navíc konečně donutil realizovat dlouhodobý cíl – naučit se tvořit vlastní webové stránky.',
    visionTitle: 'Vision',
    vision: 'Tento předmět mi přinesl i nečekaný impuls v podobě **výběru tématu magisterské práce**. Zapojila jsem se do velmi zajímavého projektu, ze kterého mám sice zdravý respekt, ale nesmírně se na něj těším. Věřím, že moje diplomová práce nebude jen akademickým cvičením s literaturou, ale bude mít **dvojí efekt: hluboký rozvoj mých kompetencí a reálný, hmatatelný dopad v praxi**.',
    quote: 'Tvorba portfolia pro mě byla obrovskou technologickou výzvou, ale především zrcadlem, které mi ukázalo, kolik toho už mám za sebou a jaký reálný dopad může mít má práce.'
  },
  // Semestr 2
  {
    id: 'informacni-politika-a-management',
    semester: 'semestr-2',
    code: 'ISKM05',
    title: 'Informační politika a management',
    tags: ['#OtevřenáData', '#StrojováČitelnost', '#InformačníPolitika'],
    insightsTitle: 'Klíčové poznatky a posun (Insights)',
    insights: 'Jednotlivé přednášky mě zasáhly různou měrou, ale největší „aha efekt“ mi přineslo téma otevřených dat. Dříve jsem o nich věděla spíše obecně jako o zdroji informací, až tady jsem ale pochopila, proč a jak se publikují jako promyšlená best practice. Překvapilo mě, že stát vyžaduje strojovou čitelnost a otevřené standardy (např. Otevřené formální normy) místo statických souborů či „barevných excelů“. Zaujalo mě i jejich pozadí – koncept se zformoval v letech 2005–2009 na průsečíku hnutí Open Source, Open Access a Open Government (od Sebastopolských principů z roku 2007 a pětihvězdičkového schématu Tima Berners-Leeho přes evropské směrnice až po český zákon č. 106/1999 Sb. a Národní katalog otevřených dat).',
    practiceTitle: 'Studijní přístup a práce s obsahem (Practice)',
    practice: 'Abych se neztratila v množství nových pojmů a zkratek, vytvořila jsem si během semestru vlastní přehledné zápisy, ve kterých jsem si postupně rozklíčovala neznámou odbornou terminologii. Velmi mi pomohlo sestavit si základní strukturovaný přehled o tom, jak mají kvalitní otevřená data vypadat a jak fungují v českém kontextu, kde ovlivňují dění v obcích i politice a umožňují vznik praktických nástrojů (jako je Hlídač státu nebo Cityvizor).',
    visionTitle: 'Prostor ke zlepšení a vize do budoucna (Vision)',
    vision: 'V českém prostředí vidím u otevřených dat velký prostor ke zlepšení. Data sice existují, ale lidé i instituce často nevědí, co všechno v katalozích je, jak s tím pracovat a jak to dále zužitkovat. Do budoucna bych proto chtěla, aby se otevřená data i digitalizace posunuly od formálního plnění povinností ke skutečnému využívání v praxi – a to i skrze rozvoj datové gramotnosti, ke kterému chci ve své další praxi přispívat.',
    quote: '„Otevřená data nejsou jen tabulka na webu – skutečnou hodnotu získávají až tehdy, když jsou strojově čitelná a lidé s nimi umějí pracovat.“'
  },
  {
    id: 'semestr-2-slot-2',
    semester: 'semestr-2',
    code: 'SLOT 02',
    title: 'Další předmět 2. semestru',
    tags: ['#PřipravujeSe'],
    isPlaceholder: true
  },
  {
    id: 'semestr-2-slot-3',
    semester: 'semestr-2',
    code: 'SLOT 03',
    title: 'Další předmět 2. semestru',
    tags: ['#PřipravujeSe'],
    isPlaceholder: true
  },
  {
    id: 'semestr-2-slot-4',
    semester: 'semestr-2',
    code: 'SLOT 04',
    title: 'Další předmět 2. semestru',
    tags: ['#PřipravujeSe'],
    isPlaceholder: true
  },
  {
    id: 'semestr-2-slot-5',
    semester: 'semestr-2',
    code: 'SLOT 05',
    title: 'Další předmět 2. semestru',
    tags: ['#PřipravujeSe'],
    isPlaceholder: true
  },
  {
    id: 'semestr-2-slot-6',
    semester: 'semestr-2',
    code: 'SLOT 06',
    title: 'Další předmět 2. semestru',
    tags: ['#PřipravujeSe'],
    isPlaceholder: true
  }
];

export const HOTSPOTS: Hotspot[] = [
  { id: 'semestr-1', letter: 'K', label: 'SEMESTR 1', title: 'Semester 1', delay: 0, isLocked: false },
  { id: 'semestr-2', letter: 'I', label: 'SEMESTR 2', title: 'Semester 2', delay: 1, isLocked: false },
  { id: 'semestr-3', letter: 'S', label: 'SEMESTR 3', title: 'Semester 3', delay: 2, isLocked: true },
  { id: 'semestr-4', letter: 'K', label: 'SEMESTR 4', title: 'Semester 4', delay: 3, isLocked: true },
];
