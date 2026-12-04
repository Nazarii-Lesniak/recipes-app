import type { IngredientUnit, Locale, RecipeDifficulty } from "@recipes/domain";

export interface SeedIngredient {
  name: string;
  amount: number | null;
  unit: IngredientUnit;
  note?: string;
  groupName?: string;
  isScalable?: boolean;
}

export interface SeedStep {
  instruction: string;
  timerSeconds?: number;
}

export interface SeedRecipe {
  slug: string;
  title: string;
  description: string;
  baseServings: number;
  prepTimeMin: number;
  cookTimeMin: number;
  difficulty: RecipeDifficulty;
  locale: Locale;
  categorySlugs: string[];
  tags: Array<{ slug: string; name: string }>;
  ingredients: SeedIngredient[];
  steps: SeedStep[];
}

export const SEED_RECIPES: SeedRecipe[] = [
  {
    slug: "klasychni-syrnyky-z-rodzynkamy",
    title: "Класичні сирники з родзинками",
    description:
      "Ніжні золотисті сирники з кисломолочного сиру з ваніллю та солодкими родзинками — ідеальний домашній сніданок.",
    baseServings: 4,
    prepTimeMin: 15,
    cookTimeMin: 15,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["breakfasts"],
    tags: [
      { slug: "ukrainian", name: "Українська кухня" },
      { slug: "quick", name: "Швидко" },
      { slug: "sweet-breakfast", name: "Солодкий сніданок" },
    ],
    ingredients: [
      { name: "Кисломолочний сир 9%", amount: 500, unit: "g" },
      { name: "Куряче яйце", amount: 1, unit: "pcs" },
      { name: "Цукор", amount: 2, unit: "tbsp" },
      { name: "Борошно пшеничне", amount: 3, unit: "tbsp", note: "плюс трохи для обвалювання" },
      { name: "Родзинки", amount: 50, unit: "g" },
      { name: "Ванільний цукор", amount: 1, unit: "tsp" },
      { name: "Сіль", amount: 1, unit: "pinch", isScalable: false },
      { name: "Олія для смаження", amount: 2, unit: "tbsp" },
    ],
    steps: [
      {
        instruction:
          "Родзинки залийте гарячою водою на 10 хвилин, після чого злийте воду та обсушіть їх паперовим рушником.",
        timerSeconds: 600,
      },
      {
        instruction:
          "Сир розімніть виделкою або перетріть через сито, додайте яйце, цукор, ванільний цукор, сіль та перемішайте до однорідності.",
      },
      {
        instruction: "Всипте борошно та родзинки, замісіть м'яке тісто, яке злегка тримає форму.",
      },
      {
        instruction:
          "Сформуйте кульки, приплюсніть їх у шайбочки та обваляйте в борошні. Смажте на розігрітій сковороді на середньому вогні по 3–4 хвилини з кожного боку до рум'яної скоринки.",
        timerSeconds: 420,
      },
    ],
  },
  {
    slug: "vivsyanka-na-molotsi-z-yablukom-ta-korytseyu",
    title: "Вівсянка на молоці з яблуком та корицею",
    description:
      "Ароматна кремова вівсяна каша з карамелізованими яблуками, корицею та горішками для затишного ранку.",
    baseServings: 2,
    prepTimeMin: 5,
    cookTimeMin: 12,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["breakfasts"],
    tags: [
      { slug: "healthy", name: "Корисне" },
      { slug: "quick", name: "Швидко" },
      { slug: "vegetarian", name: "Вегетаріанське" },
    ],
    ingredients: [
      { name: "Вівсяні пластівці тривалого варіння", amount: 100, unit: "g" },
      { name: "Молоко", amount: 400, unit: "ml" },
      { name: "Яблуко", amount: 1, unit: "pcs" },
      { name: "Вершкове масло", amount: 15, unit: "g" },
      { name: "Мед", amount: 1, unit: "tbsp" },
      { name: "Кориця мелена", amount: 0.5, unit: "tsp" },
      { name: "Волоські горіхи", amount: 30, unit: "g" },
    ],
    steps: [
      {
        instruction:
          "Доведіть молоко до кипіння, всипте вівсяні пластівці та дрібку солі. Варіть на слабкому вогні, помішуючи, 8–10 хвилин.",
        timerSeconds: 540,
      },
      {
        instruction:
          "Яблуко наріжте кубиками та обсмажте на вершковому маслі з корицею 3–4 хвилини до м'якості.",
        timerSeconds: 210,
      },
      {
        instruction:
          "Викладіть кашу в тарілки, зверху додайте теплі яблука, полийте медом і посипте подрібненими горіхами.",
      },
    ],
  },
  {
    slug: "shakshuka-z-tomatamy-ta-percem",
    title: "Шакшука з томатами та солодким перцем",
    description:
      "Пряний близькосхідний сніданок із яєць, тушкованих у соковитому томатному соусі зі спеціями.",
    baseServings: 2,
    prepTimeMin: 10,
    cookTimeMin: 18,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["breakfasts"],
    tags: [
      { slug: "vegetarian", name: "Вегетаріанське" },
      { slug: "one-pan", name: "В одній сковороді" },
      { slug: "quick", name: "Швидко" },
    ],
    ingredients: [
      { name: "Курячі яйця", amount: 4, unit: "pcs" },
      { name: "Томати у власному соку", amount: 400, unit: "g" },
      { name: "Солодкий перець", amount: 1, unit: "pcs" },
      { name: "Ріпчаста цибуля", amount: 1, unit: "pcs" },
      { name: "Часник", amount: 2, unit: "pcs", note: "зубчики" },
      { name: "Оливкова олія", amount: 2, unit: "tbsp" },
      { name: "Зіра мелена", amount: 0.5, unit: "tsp" },
      { name: "Паприка копчена", amount: 1, unit: "tsp" },
      { name: "Сіль та перець", amount: null, unit: "to_taste", isScalable: false },
    ],
    steps: [
      {
        instruction:
          "Цибулю та солодкий перець наріжте кубиками, обсмажте на оливковій олії 5–6 хвилин до м'якості.",
        timerSeconds: 330,
      },
      {
        instruction:
          "Додайте подрібнений часник, зіру та паприку, прогрійте 30 секунд. Влийте томати, розімніть їх лопаткою та тушкуйте 7 хвилин.",
        timerSeconds: 420,
      },
      {
        instruction:
          "Зробіть ложкою 4 заглиблення в соусі, обережно вбийте туди яйця, посоліть і накрийте кришкою. Готуйте 4–5 хвилин, поки білок не схопиться.",
        timerSeconds: 270,
      },
    ],
  },
  {
    slug: "lushnyky-z-kartopli-ta-tsybuli",
    title: "Класичні деруни зі сметаною",
    description:
      "Хрусткі зовні та ніжні всередині картопляні деруни — улюблений традиційний український сніданок або обід.",
    baseServings: 4,
    prepTimeMin: 15,
    cookTimeMin: 20,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["breakfasts", "mains"],
    tags: [
      { slug: "ukrainian", name: "Українська кухня" },
      { slug: "budget", name: "Бюджетно" },
      { slug: "vegetarian", name: "Вегетаріанське" },
    ],
    ingredients: [
      { name: "Картопля", amount: 800, unit: "g" },
      { name: "Ріпчаста цибуля", amount: 1, unit: "pcs" },
      { name: "Куряче яйце", amount: 1, unit: "pcs" },
      { name: "Борошно пшеничне", amount: 2, unit: "tbsp" },
      { name: "Сіль", amount: 1, unit: "tsp" },
      { name: "Чорний мелений перець", amount: 1, unit: "pinch", isScalable: false },
      { name: "Олія соняшникова", amount: 4, unit: "tbsp" },
      { name: "Сметана для подачі", amount: 150, unit: "g" },
    ],
    steps: [
      {
        instruction:
          "Очистіть картоплю та цибулю, натріть на дрібній тертці. Злегка відтисніть зайвий сік.",
      },
      {
        instruction: "Додайте яйце, борошно, сіль і перець, швидко перемішайте масу.",
      },
      {
        instruction:
          "Викладайте ложкою на добре розігріту сковороду з олією та смажте по 3 хвилини з кожного боку до золотистої скоринки.",
        timerSeconds: 360,
      },
    ],
  },
  {
    slug: "omlet-z-shpynatom-ta-fetoyu",
    title: "Омлет зі шпинатом та фетою",
    description:
      "Пухкий білковий сніданок зі свіжим шпинатом і солоним сиром фета всього за 10 хвилин.",
    baseServings: 2,
    prepTimeMin: 5,
    cookTimeMin: 7,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["breakfasts"],
    tags: [
      { slug: "quick", name: "Швидко" },
      { slug: "healthy", name: "Корисне" },
      { slug: "vegetarian", name: "Вегетаріанське" },
    ],
    ingredients: [
      { name: "Курячі яйця", amount: 4, unit: "pcs" },
      { name: "Свіжий шпинат", amount: 60, unit: "g" },
      { name: "Сир фета", amount: 60, unit: "g" },
      { name: "Молоко", amount: 40, unit: "ml" },
      { name: "Вершкове масло", amount: 15, unit: "g" },
      { name: "Сіль та перець", amount: null, unit: "to_taste", isScalable: false },
    ],
    steps: [
      {
        instruction: "Збийте яйця з молоком, дрібкою солі та перцем виделкою до однорідності.",
      },
      {
        instruction:
          "На сковороді розтопіть вершкове масло, додайте шпинат і тушкуйте 1–2 хвилини, поки листя не осяде.",
        timerSeconds: 90,
      },
      {
        instruction:
          "Влийте яєчну суміш, посипте розкришеною фетою та готуйте на слабкому вогні під кришкою 4–5 хвилин.",
        timerSeconds: 270,
      },
    ],
  },
  {
    slug: "avokado-tost-z-yaytsem-pashot",
    title: "Авокадо-тост із яйцем пашот",
    description:
      "Хрусткий цільнозерновий тост із кремовим гуакамоле, лимонним соком та ніжним яйцем пашот.",
    baseServings: 2,
    prepTimeMin: 8,
    cookTimeMin: 6,
    difficulty: "medium",
    locale: "uk",
    categorySlugs: ["breakfasts"],
    tags: [
      { slug: "healthy", name: "Корисне" },
      { slug: "quick", name: "Швидко" },
      { slug: "vegetarian", name: "Вегетаріанське" },
    ],
    ingredients: [
      { name: "Цільнозерновий хліб", amount: 2, unit: "pcs", note: "скибки" },
      { name: "Стигле авокадо", amount: 1, unit: "pcs" },
      { name: "Курячі яйця", amount: 2, unit: "pcs" },
      { name: "Лимонний сік", amount: 1, unit: "tsp" },
      { name: "Пластівці чилі", amount: 1, unit: "pinch", isScalable: false },
      { name: "Сіль та перець", amount: null, unit: "to_taste", isScalable: false },
    ],
    steps: [
      {
        instruction: "Підсушіть скибки хліба в тостері або на сухій сковороді до хрусткості.",
        timerSeconds: 180,
      },
      {
        instruction: "Розімніть м'якоть авокадо виделкою з лимонним соком, сіллю та перцем.",
      },
      {
        instruction:
          "У ледь киплячій воді зробіть воронку та обережно впустіть яйце. Варіть 3 хвилини, вийміть шумівкою та викладіть на тости з авокадо.",
        timerSeconds: 180,
      },
    ],
  },

  // ==================== 2. SOUPS (6) ====================
  {
    slug: "ukrayinskyi-borshch-na-yalovychyni",
    title: "Український борщ на яловичині",
    description:
      "Насичений, ароматний червоний борщ із буряком, капустою, квасолею та часниковою заправкою.",
    baseServings: 6,
    prepTimeMin: 30,
    cookTimeMin: 90,
    difficulty: "medium",
    locale: "uk",
    categorySlugs: ["soups"],
    tags: [
      { slug: "ukrainian", name: "Українська кухня" },
      { slug: "comfort-food", name: "Домашня класика" },
    ],
    ingredients: [
      { name: "Яловичина на кістці", amount: 500, unit: "g" },
      { name: "Буряк", amount: 2, unit: "pcs" },
      { name: "Картопля", amount: 4, unit: "pcs" },
      { name: "Білокачанна капуста", amount: 300, unit: "g" },
      { name: "Морква", amount: 1, unit: "pcs" },
      { name: "Ріпчаста цибуля", amount: 1, unit: "pcs" },
      { name: "Томатна паста", amount: 2, unit: "tbsp" },
      { name: "Часник", amount: 3, unit: "pcs", note: "зубчики" },
      { name: "Вода", amount: 2.5, unit: "l" },
      { name: "Олія", amount: 2, unit: "tbsp" },
      { name: "Лавровий лист", amount: 2, unit: "pcs" },
      { name: "Сіль та перець", amount: null, unit: "to_taste", isScalable: false },
    ],
    steps: [
      {
        instruction:
          "Залийте яловичину холодною водою, доведіть до кипіння, зніміть піну та варіть на малому вогні 60 хвилин.",
        timerSeconds: 3600,
      },
      {
        instruction:
          "Натріть буряк та моркву, дрібно наріжте цибулю. Обсмажте цибулю з морквою, додайте буряк і томатну пасту, тушкуйте 10 хвилин.",
        timerSeconds: 600,
      },
      {
        instruction:
          "У бульйон додайте нарізану кубиками картоплю, через 10 хвилин — нашатковану капусту та засмажку.",
        timerSeconds: 600,
      },
      {
        instruction:
          "Варіть ще 10 хвилин, додайте лавровий лист, розтертий часник, сіль та перець. Дайте борщу настоятися під кришкою 20 хвилин.",
        timerSeconds: 600,
      },
    ],
  },
  {
    slug: "krem-sup-iz-harbuza-ta-imbiru",
    title: "Крем-суп із гарбуза та імбиру",
    description:
      "Оксамитовий осінній суп-пюре із запеченого гарбуза з ноткою свіжого імбиру та вершків.",
    baseServings: 4,
    prepTimeMin: 15,
    cookTimeMin: 30,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["soups"],
    tags: [
      { slug: "vegetarian", name: "Вегетаріанське" },
      { slug: "healthy", name: "Корисне" },
      { slug: "comfort-food", name: "Домашня класика" },
    ],
    ingredients: [
      { name: "Гарбуз очищений", amount: 700, unit: "g" },
      { name: "Картопля", amount: 2, unit: "pcs" },
      { name: "Морква", amount: 1, unit: "pcs" },
      { name: "Ріпчаста цибуля", amount: 1, unit: "pcs" },
      { name: "Корінь імбиру тертий", amount: 1, unit: "tsp" },
      { name: "Вершки 20%", amount: 150, unit: "ml" },
      { name: "Овочевий бульйон або вода", amount: 700, unit: "ml" },
      { name: "Гарбузове насіння", amount: 2, unit: "tbsp" },
      { name: "Сіль та мускатний горіх", amount: null, unit: "to_taste", isScalable: false },
    ],
    steps: [
      {
        instruction:
          "Наріжте цибулю, моркву, картоплю та гарбуз кубиками. Обсмажте цибулю з імбиром у каструлі з товстим дном 4 хвилини.",
        timerSeconds: 240,
      },
      {
        instruction:
          "Додайте решту овочів, залийте бульйоном і варіть під кришкою 20–25 хвилин до повної м'якості гарбуза.",
        timerSeconds: 1350,
      },
      {
        instruction:
          "Збийте суп блендером до гладкої текстури, влийте вершки, прогрійте 2 хвилини та подавайте з гарбузовим насінням.",
        timerSeconds: 120,
      },
    ],
  },
  {
    slug: "kuryachyi-bulion-z-domashnoyu-lokshynoyu",
    title: "Курячий бульйон із локшиною та зеленню",
    description:
      "Прозорий, легкий і зігріваючий курячий суп із тонкою локшиною, морквою та свіжим кропом.",
    baseServings: 4,
    prepTimeMin: 10,
    cookTimeMin: 45,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["soups"],
    tags: [
      { slug: "comfort-food", name: "Домашня класика" },
      { slug: "budget", name: "Бюджетно" },
    ],
    ingredients: [
      { name: "Курячі гомілки або стегна", amount: 500, unit: "g" },
      { name: "Локшина", amount: 100, unit: "g" },
      { name: "Морква", amount: 1, unit: "pcs" },
      { name: "Цибуля ріпчаста", amount: 1, unit: "pcs" },
      { name: "Вода", amount: 2, unit: "l" },
      { name: "Кріп свіжий", amount: 20, unit: "g" },
      { name: "Сіль та перець горошком", amount: null, unit: "to_taste", isScalable: false },
    ],
    steps: [
      {
        instruction:
          "Залийте курку холодною водою, доведіть до кипіння, зніміть піну та додайте цілу цибулину й перець горошком. Варіть 35 хвилин.",
        timerSeconds: 2100,
      },
      {
        instruction:
          "Вийміть цибулю та курку (м'ясо розберіть на волокна). Додайте нарізану кружальцями моркву та варіть 5 хвилин.",
        timerSeconds: 300,
      },
      {
        instruction:
          "Всипте локшину та поверніть м'ясо в каструлю. Варіть ще 5 хвилин і посипте подрібненим кропом.",
        timerSeconds: 300,
      },
    ],
  },
  {
    slug: "hrybna-yushka-iz-bilykh-hrybiv",
    title: "Карпатська грибна юшка",
    description:
      "Духмяна юшка із сушених лісових грибів із локшиною, цибулею та сметаною за карпатськими традиціями.",
    baseServings: 4,
    prepTimeMin: 20,
    cookTimeMin: 40,
    difficulty: "medium",
    locale: "uk",
    categorySlugs: ["soups"],
    tags: [
      { slug: "ukrainian", name: "Українська кухня" },
      { slug: "vegetarian", name: "Вегетаріанське" },
    ],
    ingredients: [
      { name: "Сушені білі гриби", amount: 50, unit: "g" },
      { name: "Картопля", amount: 3, unit: "pcs" },
      { name: "Морква", amount: 1, unit: "pcs" },
      { name: "Цибуля ріпчаста", amount: 1, unit: "pcs" },
      { name: "Яєчна локшина", amount: 80, unit: "g" },
      { name: "Вершкове масло", amount: 25, unit: "g" },
      { name: "Вода", amount: 1.8, unit: "l" },
      { name: "Сіль та перець", amount: null, unit: "to_taste", isScalable: false },
    ],
    steps: [
      {
        instruction:
          "Замочіть сушені гриби в теплій воді на 1 годину, потім відваріть у тій же воді 30 хвилин і наріжте смужками.",
        timerSeconds: 1800,
      },
      {
        instruction: "У проціджений грибний відвар додайте нарізану картоплю та варіть 10 хвилин.",
        timerSeconds: 600,
      },
      {
        instruction:
          "Обсмажте цибулю та моркву на вершковому маслі, перекладіть у суп разом із грибами та локшиною. Варіть ще 7 хвилин.",
        timerSeconds: 420,
      },
    ],
  },
  {
    slug: "tomatnyi-sup-z-bazylykom",
    title: "Томатний суп-пюре з базиліком",
    description:
      "Яскравий середземноморський томатний суп із часником, базиліком та хрусткими грінками.",
    baseServings: 4,
    prepTimeMin: 10,
    cookTimeMin: 20,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["soups"],
    tags: [
      { slug: "vegetarian", name: "Вегетаріанське" },
      { slug: "quick", name: "Швидко" },
    ],
    ingredients: [
      { name: "Томати у власному соку", amount: 800, unit: "g" },
      { name: "Цибуля ріпчаста", amount: 1, unit: "pcs" },
      { name: "Часник", amount: 3, unit: "pcs", note: "зубчики" },
      { name: "Овочевий бульйон", amount: 400, unit: "ml" },
      { name: "Оливкова олія", amount: 2, unit: "tbsp" },
      { name: "Свіжий базилік", amount: 15, unit: "g" },
      { name: "Цукор", amount: 1, unit: "tsp" },
      { name: "Сіль та перець", amount: null, unit: "to_taste", isScalable: false },
    ],
    steps: [
      {
        instruction: "У каструлі на оливковій олії обсмажте подрібнену цибулю та часник 5 хвилин.",
        timerSeconds: 300,
      },
      {
        instruction: "Додайте томати, бульйон і цукор, варіть на середньому вогні 15 хвилин.",
        timerSeconds: 900,
      },
      {
        instruction:
          "Додайте листя базиліку, збийте суп занурювальним блендером, приправте сіллю та перцем.",
      },
    ],
  },
  {
    slug: "sochevychnyi-sup-z-lymonom",
    title: "Суп із червоної сочевиці з лимоном",
    description:
      "Поживний та ніжний пісний суп із червоної сочевиці зі східними спеціями й освіжаючою кислинкою лимона.",
    baseServings: 4,
    prepTimeMin: 10,
    cookTimeMin: 25,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["soups"],
    tags: [
      { slug: "vegan", name: "Веганське" },
      { slug: "healthy", name: "Корисне" },
      { slug: "budget", name: "Бюджетно" },
    ],
    ingredients: [
      { name: "Червона сочевиця", amount: 250, unit: "g" },
      { name: "Морква", amount: 1, unit: "pcs" },
      { name: "Цибуля ріпчаста", amount: 1, unit: "pcs" },
      { name: "Томатна паста", amount: 1, unit: "tbsp" },
      { name: "Вода або бульйон", amount: 1.5, unit: "l" },
      { name: "Зіра мелена", amount: 0.5, unit: "tsp" },
      { name: "Сік половини лимона", amount: 2, unit: "tbsp" },
      { name: "Олія", amount: 2, unit: "tbsp" },
    ],
    steps: [
      {
        instruction:
          "Обсмажте нарізані цибулю та моркву на олії 5 хвилин, додайте томатну пасту та зіру.",
        timerSeconds: 300,
      },
      {
        instruction:
          "Всипте промиту сочевицю, залийте водою та варіть на середньому вогні 20 хвилин до розварювання крупи.",
        timerSeconds: 1200,
      },
      {
        instruction: "Злегка пюруйте блендером, влийте лимонний сік і посоліть за смаком.",
      },
    ],
  },

  // ==================== 3. MAINS (7) ====================
  {
    slug: "zapechena-kuryacha-hrudka-z-travamy",
    title: "Соковита запечена куряча грудка з травами",
    description:
      "Ароматне філе курки в часниково-розмариновому маринаді, яке залишається неймовірно соковитим після духовки.",
    baseServings: 4,
    prepTimeMin: 15,
    cookTimeMin: 25,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["mains"],
    tags: [
      { slug: "healthy", name: "Корисне" },
      { slug: "high-protein", name: "Високобілкове" },
    ],
    ingredients: [
      { name: "Куряче філе", amount: 700, unit: "g" },
      { name: "Оливкова олія", amount: 3, unit: "tbsp" },
      { name: "Часник", amount: 3, unit: "pcs", note: "зубчики" },
      { name: "Сушений розмарин або чебрець", amount: 1, unit: "tsp" },
      { name: "Паприка солодка", amount: 1, unit: "tsp" },
      { name: "Сіль та чорний перець", amount: null, unit: "to_taste", isScalable: false },
    ],
    steps: [
      {
        instruction:
          "Змішайте оливкову олію, подрібнений часник, трави, паприку, сіль і перець. Натріть маринадом куряче філе.",
      },
      {
        instruction:
          "Перекладіть курку у форму для запікання та готуйте в розігрітій до 200°C духовці 22–25 хвилин.",
        timerSeconds: 1400,
      },
      {
        instruction:
          "Дайте м'ясу відпочити під фольгою 5 хвилин перед нарізанням, щоб зберегти соки.",
        timerSeconds: 300,
      },
    ],
  },
  {
    slug: "pasta-karbonara-klasychna",
    title: "Паста Карбонара класична",
    description:
      "Італійська класика з шовковистим соусом із жовтків, пармезану, хрусткого бекону та чорного перцю.",
    baseServings: 2,
    prepTimeMin: 10,
    cookTimeMin: 15,
    difficulty: "medium",
    locale: "uk",
    categorySlugs: ["mains"],
    tags: [
      { slug: "italian", name: "Італійська кухня" },
      { slug: "quick", name: "Швидко" },
    ],
    ingredients: [
      { name: "Спагеті", amount: 200, unit: "g" },
      { name: "Бекон або гуанчале", amount: 120, unit: "g" },
      { name: "Яєчні жовтки", amount: 3, unit: "pcs" },
      { name: "Сир Пармезан тертий", amount: 60, unit: "g" },
      { name: "Свіжомелений чорний перець", amount: 1, unit: "tsp" },
      { name: "Сіль", amount: null, unit: "to_taste", isScalable: false },
    ],
    steps: [
      {
        instruction:
          "Відваріть спагеті в підсоленій воді до стану al dente, зберігши 100 мл води з-під пасти.",
        timerSeconds: 540,
      },
      {
        instruction:
          "Тим часом обсмажте нарізаний бекон на сухій сковороді до золотистої хрусткості.",
        timerSeconds: 300,
      },
      {
        instruction:
          "Змішайте жовтки, тертий пармезан і чорний перець. Перекладіть гарячі спагеті в сковороду з беконом (вогонь вимкнено!), влийте яєчну суміш та трохи води від пасти й швидко перемішайте до кремової консистенції.",
      },
    ],
  },
  {
    slug: "varenyky-z-kartopleyu-ta-smazhkoyu",
    title: "Вареники з картоплею та смаженою цибулею",
    description:
      "Домашні вареники на заварному тісті з ніжною картопляною начинкою та золотистою цибулею.",
    baseServings: 6,
    prepTimeMin: 45,
    cookTimeMin: 15,
    difficulty: "hard",
    locale: "uk",
    categorySlugs: ["mains"],
    tags: [
      { slug: "ukrainian", name: "Українська кухня" },
      { slug: "comfort-food", name: "Домашня класика" },
      { slug: "vegetarian", name: "Вегетаріанське" },
    ],
    ingredients: [
      { name: "Борошно пшеничне", amount: 500, unit: "g", groupName: "Тісто" },
      { name: "Окріп", amount: 250, unit: "ml", groupName: "Тісто" },
      { name: "Олія соняшникова", amount: 3, unit: "tbsp", groupName: "Тісто" },
      { name: "Сіль", amount: 0.5, unit: "tsp", groupName: "Тісто" },
      { name: "Картопля", amount: 700, unit: "g", groupName: "Начинка" },
      { name: "Ріпчаста цибуля", amount: 2, unit: "pcs", groupName: "Начинка" },
      { name: "Вершкове масло", amount: 40, unit: "g", groupName: "Начинка" },
    ],
    steps: [
      {
        instruction:
          "Відваріть картоплю до готовності та розімніть у пюре. Одну цибулину дрібно наріжте й обсмажте на маслі, додайте до картоплі.",
        timerSeconds: 1200,
      },
      {
        instruction:
          "У борошно з сіллю влийте олію та окріп, перемішайте ложкою, а потім вимісіть еластичне тісто. Накрийте на 15 хвилин.",
        timerSeconds: 900,
      },
      {
        instruction:
          "Розкачайте тісто, виріжте кружальця, викладіть начинку та защипніть краї. Варіть у підсоленій воді 3–4 хвилини після спливання.",
        timerSeconds: 240,
      },
    ],
  },
  {
    slug: "kotleti-domashni-zi-svynyny-ta-yalovychyny",
    title: "Домашні соковиті котлети",
    description:
      "М'які та рум'яні котлети зі змішаного фаршу з цибулею, часником та розмоченим хлібом.",
    baseServings: 5,
    prepTimeMin: 20,
    cookTimeMin: 20,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["mains"],
    tags: [
      { slug: "ukrainian", name: "Українська кухня" },
      { slug: "comfort-food", name: "Домашня класика" },
    ],
    ingredients: [
      { name: "Фарш свинячо-яловичий", amount: 700, unit: "g" },
      { name: "Цибуля ріпчаста", amount: 1, unit: "pcs" },
      { name: "Білий хліб або батон", amount: 80, unit: "g" },
      { name: "Молоко", amount: 100, unit: "ml" },
      { name: "Куряче яйце", amount: 1, unit: "pcs" },
      { name: "Панірувальні сухарі", amount: 60, unit: "g" },
      { name: "Сіль та перець", amount: null, unit: "to_taste", isScalable: false },
      { name: "Олія для смаження", amount: 3, unit: "tbsp" },
    ],
    steps: [
      {
        instruction:
          "Замочіть хліб у молоці на 5 хвилин, потім злегка відтисніть і додайте до фаршу разом із тертою цибулею, яйцем, сіллю та перцем.",
        timerSeconds: 300,
      },
      {
        instruction: "Добре вимісіть та злегка відбийте фарш, щоб котлети тримали форму.",
      },
      {
        instruction:
          "Сформуйте котлети, обваляйте в сухарях та смажте на середньому вогні по 5–6 хвилин з кожного боку до готовності.",
        timerSeconds: 660,
      },
    ],
  },
  {
    slug: "zapechenyi-losos-z-lymonom-ta-sparzheyu",
    title: "Запечений лосось із лимоном та спаржею",
    description:
      "Елегантна та легка вечеря на одному деку: ніжне філе лосося з ароматною спаржею й лимонно-часниковим маслом.",
    baseServings: 2,
    prepTimeMin: 10,
    cookTimeMin: 15,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["mains"],
    tags: [
      { slug: "healthy", name: "Корисне" },
      { slug: "quick", name: "Швидко" },
      { slug: "gluten-free", name: "Без глютену" },
    ],
    ingredients: [
      { name: "Філе лосося", amount: 350, unit: "g" },
      { name: "Зелена спаржа", amount: 250, unit: "g" },
      { name: "Лимон", amount: 0.5, unit: "pcs" },
      { name: "Оливкова олія", amount: 2, unit: "tbsp" },
      { name: "Часник", amount: 2, unit: "pcs", note: "зубчики" },
      { name: "Сіль та перець", amount: null, unit: "to_taste", isScalable: false },
    ],
    steps: [
      {
        instruction:
          "Розігрійте духовку до 200°C. Викладіть лосось і спаржу на деко, застелене пергаментом.",
      },
      {
        instruction:
          "Полийте оливковою олією, додайте подрібнений часник, скибки лимона, сіль і перець.",
      },
      {
        instruction: "Запікайте 12–15 хвилин, поки риба легко не розділятиметься виделкою.",
        timerSeconds: 840,
      },
    ],
  },
  {
    slug: "ryzoto-z-hrybamy-ta-parmezanom",
    title: "Ризото з печерицями та пармезаном",
    description:
      "Кремове італійське ризото з рису Арборіо, ароматними грибами, білим вином та витриманим сиром.",
    baseServings: 3,
    prepTimeMin: 15,
    cookTimeMin: 25,
    difficulty: "medium",
    locale: "uk",
    categorySlugs: ["mains"],
    tags: [
      { slug: "italian", name: "Італійська кухня" },
      { slug: "vegetarian", name: "Вегетаріанське" },
    ],
    ingredients: [
      { name: "Рис Арборіо", amount: 250, unit: "g" },
      { name: "Печериці", amount: 300, unit: "g" },
      { name: "Гарячий овочевий бульйон", amount: 900, unit: "ml" },
      { name: "Цибуля шалот або ріпчаста", amount: 1, unit: "pcs" },
      { name: "Вершкове масло", amount: 40, unit: "g" },
      { name: "Сир Пармезан тертий", amount: 60, unit: "g" },
      { name: "Оливкова олія", amount: 1, unit: "tbsp" },
    ],
    steps: [
      {
        instruction:
          "Наріжте печериці пластинками та обсмажте на половині масла до золотистості, відкладіть.",
        timerSeconds: 300,
      },
      {
        instruction:
          "У тій же сковороді обсмажте дрібну цибулю 3 хвилини, всипте рис і прогрійте 2 хвилини, помішуючи.",
        timerSeconds: 300,
      },
      {
        instruction:
          "Поступово по ополонику вливайте гарячий бульйон, постійно помішуючи, поки рис не вбере рідину (близько 18 хвилин). Додайте гриби, решту масла та пармезан.",
        timerSeconds: 1080,
      },
    ],
  },

  // ==================== 4. SALADS (6) ====================
  {
    slug: "klasychnyi-hretskyi-salat",
    title: "Класичний грецький салат",
    description:
      "Свіжий хрусткий салат із стиглих томатів, огірків, солодкого перцю, маслин та ніжної фети з орегано.",
    baseServings: 4,
    prepTimeMin: 12,
    cookTimeMin: 0,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["salads"],
    tags: [
      { slug: "quick", name: "Швидко" },
      { slug: "vegetarian", name: "Вегетаріанське" },
      { slug: "no-cook", name: "Без термообробки" },
    ],
    ingredients: [
      { name: "Томати", amount: 300, unit: "g" },
      { name: "Огірки", amount: 200, unit: "g" },
      { name: "Солодкий перець", amount: 1, unit: "pcs" },
      { name: "Червона цибуля", amount: 0.5, unit: "pcs" },
      { name: "Сир фета", amount: 150, unit: "g" },
      { name: "Маслини без кісточок", amount: 80, unit: "g" },
      { name: "Оливкова олія", amount: 3, unit: "tbsp" },
      { name: "Сушений орегано", amount: 1, unit: "tsp" },
    ],
    steps: [
      {
        instruction:
          "Наріжте томати, огірки та перець великими шматочками, а червону цибулю — тонкими півкільцями.",
      },
      {
        instruction: "Складіть овочі в салатник, додайте маслини та полийте оливковою олією.",
      },
      {
        instruction:
          "Зверху викладіть кубики фети, посипте орегано й обережно перемішайте перед подачею.",
      },
    ],
  },
  {
    slug: "salat-tsezar-z-kurkoyu",
    title: "Салат Цезар із курячим філе",
    description:
      "Популярний салат із листям ромену, підсмаженою куркою, хрусткими сухариками, пармезаном та пікантним соусом.",
    baseServings: 2,
    prepTimeMin: 15,
    cookTimeMin: 12,
    difficulty: "medium",
    locale: "uk",
    categorySlugs: ["salads"],
    tags: [
      { slug: "high-protein", name: "Високобілкове" },
      { slug: "festive", name: "Святкове" },
    ],
    ingredients: [
      { name: "Листя салату Ромен", amount: 150, unit: "g" },
      { name: "Куряче філе", amount: 250, unit: "g" },
      { name: "Томати чері", amount: 100, unit: "g" },
      { name: "Багет для сухариків", amount: 80, unit: "g" },
      { name: "Сир Пармезан", amount: 40, unit: "g" },
      { name: "Йогурт грецький або майонез", amount: 3, unit: "tbsp", groupName: "Соус" },
      { name: "Гірчиця діжонська", amount: 1, unit: "tsp", groupName: "Соус" },
      { name: "Часник", amount: 1, unit: "pcs", groupName: "Соус" },
      { name: "Лимонний сік", amount: 1, unit: "tbsp", groupName: "Соус" },
    ],
    steps: [
      {
        instruction:
          "Обсмажте приправлене сіллю та перцем куряче філе по 5 хвилин з кожного боку, потім наріжте слайсами.",
        timerSeconds: 600,
      },
      {
        instruction:
          "Кубики багета підсушіть на сковороді з краплею олії до золотистої хрусткості.",
        timerSeconds: 240,
      },
      {
        instruction:
          "Змішайте інгредієнти соусу. Порвіть листя салату, заправте соусом, викладіть курку, чері, сухарики та тертий пармезан.",
      },
    ],
  },
  {
    slug: "salat-z-buryaka-fety-ta-horikhiv",
    title: "Салат із печеного буряка, фети та горіхів",
    description:
      "Яскраве поєднання солодкого запеченого буряка, пряної руколи, солоної фети та хрустких волоських горіхів.",
    baseServings: 3,
    prepTimeMin: 10,
    cookTimeMin: 45,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["salads"],
    tags: [
      { slug: "healthy", name: "Корисне" },
      { slug: "vegetarian", name: "Вегетаріанське" },
      { slug: "gluten-free", name: "Без глютену" },
    ],
    ingredients: [
      { name: "Буряк середній", amount: 2, unit: "pcs" },
      { name: "Рукола", amount: 70, unit: "g" },
      { name: "Сир фета", amount: 100, unit: "g" },
      { name: "Волоські горіхи", amount: 40, unit: "g" },
      { name: "Оливкова олія", amount: 2, unit: "tbsp" },
      { name: "Бальзамічний оцет", amount: 1, unit: "tbsp" },
      { name: "Мед", amount: 1, unit: "tsp" },
    ],
    steps: [
      {
        instruction:
          "Загорніть вимитий буряк у фольгу та запікайте при 200°C 45 хвилин до м'якості, остудіть і очистіть.",
        timerSeconds: 2700,
      },
      {
        instruction: "Наріжте буряк дольками, змішайте з руколою та підсушеними горіхами.",
      },
      {
        instruction:
          "Збийте оливкову олію з бальзаміком і медом, полийте салат і посипте кубиками фети.",
      },
    ],
  },
  {
    slug: "salat-vinehret-klasychnyi",
    title: "Традиційний вінегрет",
    description:
      "Класичний овочевий салат із варених буряків, картоплі, моркви, квашеної капусти та маринованих огірків.",
    baseServings: 4,
    prepTimeMin: 20,
    cookTimeMin: 40,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["salads"],
    tags: [
      { slug: "ukrainian", name: "Українська кухня" },
      { slug: "vegan", name: "Веганське" },
      { slug: "budget", name: "Бюджетно" },
    ],
    ingredients: [
      { name: "Буряк", amount: 2, unit: "pcs" },
      { name: "Картопля", amount: 3, unit: "pcs" },
      { name: "Морква", amount: 2, unit: "pcs" },
      { name: "Мариновані або солоні огірки", amount: 150, unit: "g" },
      { name: "Квашена капуста", amount: 150, unit: "g" },
      { name: "Зелений горошок консервований", amount: 100, unit: "g" },
      { name: "Ароматна соняшникова олія", amount: 3, unit: "tbsp" },
      { name: "Сіль", amount: null, unit: "to_taste", isScalable: false },
    ],
    steps: [
      {
        instruction:
          "Відваріть або запечіть буряк, картоплю та моркву до готовності, остудіть і очистіть.",
        timerSeconds: 2400,
      },
      {
        instruction: "Наріжте всі овочі та огірки дрібними рівними кубиками.",
      },
      {
        instruction:
          "Спочатку заправте буряк олією, щоб не пофарбував інші овочі, а потім з'єднайте все з капустою, горошком та рештою олії.",
      },
    ],
  },
  {
    slug: "salat-kapreze-z-motsareloyu",
    title: "Салат Капрезе з моцарелою та песто",
    description:
      "Італійська закуска-салат із соковитих томатів, ніжної моцарели та ароматного зеленого базиліку.",
    baseServings: 2,
    prepTimeMin: 8,
    cookTimeMin: 0,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["salads", "appetizers"],
    tags: [
      { slug: "italian", name: "Італійська кухня" },
      { slug: "quick", name: "Швидко" },
      { slug: "no-cook", name: "Без термообробки" },
    ],
    ingredients: [
      { name: "Стиглі рожеві томати", amount: 250, unit: "g" },
      { name: "Сир Моцарела", amount: 150, unit: "g" },
      { name: "Свіжий базилік", amount: 10, unit: "g" },
      { name: "Оливкова олія Extra Virgin", amount: 2, unit: "tbsp" },
      { name: "Бальзамічний крем", amount: 1, unit: "tbsp" },
      { name: "Сіль та перець", amount: null, unit: "to_taste", isScalable: false },
    ],
    steps: [
      {
        instruction: "Наріжте томати та моцарелу кружальцями однакової товщини.",
      },
      {
        instruction: "Викладіть на тарілку по черзі, чергуючи томати, сир та листочки базиліку.",
      },
      {
        instruction:
          "Полийте оливковою олією, бальзамічним кремом і приправте дрібкою солі та свіжомеленого перцю.",
      },
    ],
  },
  {
    slug: "teplyi-salat-z-kuryachoyu-pechinkoyu",
    title: "Теплий салат із курячою печінкою та яблуком",
    description:
      "Вишуканий ресторанний салат із карамелізованою печінкою, кисло-солодким яблуком та міксом салатів.",
    baseServings: 2,
    prepTimeMin: 12,
    cookTimeMin: 10,
    difficulty: "medium",
    locale: "uk",
    categorySlugs: ["salads"],
    tags: [
      { slug: "festive", name: "Святкове" },
      { slug: "quick", name: "Швидко" },
    ],
    ingredients: [
      { name: "Куряча печінка", amount: 250, unit: "g" },
      { name: "Мікс салатного листя", amount: 100, unit: "g" },
      { name: "Яблуко кисло-солодке", amount: 1, unit: "pcs" },
      { name: "Вершкове масло", amount: 20, unit: "g" },
      { name: "Мед", amount: 1, unit: "tbsp" },
      { name: "Бальзамічний оцет", amount: 1, unit: "tbsp" },
      { name: "Сіль та перець", amount: null, unit: "to_taste", isScalable: false },
    ],
    steps: [
      {
        instruction:
          "Очистіть печінку від плівок, обсушіть і обсмажте на вершковому маслі по 3 хвилини з кожного боку. Наприкінці посоліть.",
        timerSeconds: 360,
      },
      {
        instruction: "Додайте до сковороди тонкі скибки яблука та прогрійте 2 хвилини.",
        timerSeconds: 120,
      },
      {
        instruction:
          "Викладіть салатне листя на тарілку, зверху — теплу печінку з яблуками, полийте заправкою з меду та бальзаміку.",
      },
    ],
  },

  // ==================== 5. BAKING (6) ====================
  {
    slug: "sharlota-z-yablukamy-klasychna",
    title: "Класична яблучна шарлотка",
    description:
      "Повітряний бісквітний пиріг із великою кількістю соковитих яблук та ароматом ванілі й кориці.",
    baseServings: 8,
    prepTimeMin: 20,
    cookTimeMin: 40,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["baking", "desserts"],
    tags: [
      { slug: "comfort-food", name: "Домашня класика" },
      { slug: "vegetarian", name: "Вегетаріанське" },
    ],
    ingredients: [
      { name: "Яблука кисло-солодкі", amount: 4, unit: "pcs" },
      { name: "Курячі яйця", amount: 4, unit: "pcs" },
      { name: "Цукор", amount: 160, unit: "g" },
      { name: "Борошно пшеничне", amount: 160, unit: "g" },
      { name: "Ванільний цукор", amount: 1, unit: "tsp" },
      { name: "Кориця мелена", amount: 0.5, unit: "tsp" },
      { name: "Вершкове масло для форми", amount: 10, unit: "g" },
    ],
    steps: [
      {
        instruction:
          "Яблука очистіть від серцевини та наріжте тонкими дольками, посипте корицею. Викладіть у змащену маслом форму.",
      },
      {
        instruction:
          "Збийте яйця з цукром і ванільним цукром міксером 5–7 хвилин до пишної світлої маси.",
        timerSeconds: 360,
      },
      {
        instruction:
          "Обережно введіть просіяне борошно лопаткою, залийте яблука тістом і випікайте при 180°C 35–40 хвилин.",
        timerSeconds: 2250,
      },
    ],
  },
  {
    slug: "pampushky-z-chasnykom-do-borshchu",
    title: "Пухкі часникові пампушки до борщу",
    description:
      "М'які дріжджові булочки із золотистою скоринкою, щедро змащені духмяною олією з часником і кропом.",
    baseServings: 8,
    prepTimeMin: 30,
    cookTimeMin: 25,
    difficulty: "medium",
    locale: "uk",
    categorySlugs: ["baking"],
    tags: [
      { slug: "ukrainian", name: "Українська кухня" },
      { slug: "vegan", name: "Веганське" },
    ],
    ingredients: [
      { name: "Борошно пшеничне", amount: 450, unit: "g" },
      { name: "Тепла вода", amount: 250, unit: "ml" },
      { name: "Сухі дріжджі", amount: 7, unit: "g" },
      { name: "Цукор", amount: 1, unit: "tbsp" },
      { name: "Сіль", amount: 1, unit: "tsp" },
      { name: "Олія соняшникова", amount: 3, unit: "tbsp" },
      { name: "Часник", amount: 4, unit: "pcs", groupName: "Заправка" },
      { name: "Кріп свіжий", amount: 20, unit: "g", groupName: "Заправка" },
      { name: "Холодна кип'ячена вода", amount: 2, unit: "tbsp", groupName: "Заправка" },
    ],
    steps: [
      {
        instruction:
          "Розчиніть дріжджі та цукор у теплій воді, залиште на 10 хвилин. Додайте сіль, 2 ст. л. олії та борошно, замісіть м'яке тісто.",
        timerSeconds: 600,
      },
      {
        instruction:
          "Накрийте тісто та залиште в теплі на 50 хвилин, поки воно не подвоїться в об'ємі.",
        timerSeconds: 3000,
      },
      {
        instruction:
          "Сформуйте кульки, викладіть у форму, дайте підійти 20 хвилин і випікайте при 190°C 22–25 хвилин. Гарячі пампушки полийте сумішшю часнику, кропу, води та олії.",
        timerSeconds: 1400,
      },
    ],
  },
  {
    slug: "bananovyi-khlib-z-horikhamy",
    title: "Банановий кекс із волоськими горіхами",
    description:
      "Вологий ароматний кекс зі стиглих бананів, кориці та хрустких горіхів — чудовий спосіб використати перестиглі банани.",
    baseServings: 8,
    prepTimeMin: 15,
    cookTimeMin: 50,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["baking", "desserts"],
    tags: [
      { slug: "comfort-food", name: "Домашня класика" },
      { slug: "vegetarian", name: "Вегетаріанське" },
    ],
    ingredients: [
      { name: "Стиглі банани", amount: 3, unit: "pcs" },
      { name: "Борошно пшеничне", amount: 220, unit: "g" },
      { name: "Цукор", amount: 100, unit: "g" },
      { name: "Вершкове масло розтоплене", amount: 80, unit: "g" },
      { name: "Курячі яйця", amount: 2, unit: "pcs" },
      { name: "Розпушувач", amount: 1.5, unit: "tsp" },
      { name: "Волоські горіхи", amount: 60, unit: "g" },
    ],
    steps: [
      {
        instruction:
          "Розімніть банани виделкою в пюре, додайте яйця, цукор та розтоплене масло, перемішайте.",
      },
      {
        instruction:
          "Всипте борошно з розпушувачем і подрібнені горіхи, перемішайте до об'єднання.",
      },
      {
        instruction:
          "Перелийте тісто у прямокутну форму з пергаментом і випікайте при 180°C 45–50 хвилин до сухої шпажки.",
        timerSeconds: 2850,
      },
    ],
  },
  {
    slug: "vivsyane-pechyvo-z-shokoladom",
    title: "Домашнє вівсяне печиво з шоколадом",
    description:
      "Хрустке по краях і м'яке всередині вівсяне печиво зі шматочками темного шоколаду.",
    baseServings: 12,
    prepTimeMin: 15,
    cookTimeMin: 14,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["baking", "desserts"],
    tags: [
      { slug: "quick", name: "Швидко" },
      { slug: "vegetarian", name: "Вегетаріанське" },
    ],
    ingredients: [
      { name: "Вівсяні пластівці", amount: 150, unit: "g" },
      { name: "Борошно пшеничне", amount: 120, unit: "g" },
      { name: "Вершкове масло м'яке", amount: 100, unit: "g" },
      { name: "Цукор", amount: 90, unit: "g" },
      { name: "Куряче яйце", amount: 1, unit: "pcs" },
      { name: "Темний шоколад", amount: 80, unit: "g" },
      { name: "Розпушувач", amount: 1, unit: "tsp" },
    ],
    steps: [
      {
        instruction: "Збийте м'яке масло з цукром і яйцем до кремової консистенції.",
      },
      {
        instruction:
          "Додайте борошно з розпушувачем, вівсяні пластівці та порубаний шоколад, замісіть тісто.",
      },
      {
        instruction:
          "Викладіть кульки на деко з пергаментом, злегка приплюсніть і випікайте при 180°C 12–14 хвилин.",
        timerSeconds: 780,
      },
    ],
  },
  {
    slug: "khachapuri-po-adzharasky",
    title: "Хачапурі по-аджарськи",
    description: "Ароматні дріжджові човники з розплавленим сулугуні та ніжним жовтком усередині.",
    baseServings: 4,
    prepTimeMin: 35,
    cookTimeMin: 18,
    difficulty: "medium",
    locale: "uk",
    categorySlugs: ["baking", "mains"],
    tags: [
      { slug: "comfort-food", name: "Домашня класика" },
      { slug: "vegetarian", name: "Вегетаріанське" },
    ],
    ingredients: [
      { name: "Борошно пшеничне", amount: 400, unit: "g", groupName: "Тісто" },
      { name: "Тепле молоко", amount: 220, unit: "ml", groupName: "Тісто" },
      { name: "Сухі дріжджі", amount: 6, unit: "g", groupName: "Тісто" },
      { name: "Олія", amount: 2, unit: "tbsp", groupName: "Тісто" },
      { name: "Сир Сулугуні", amount: 350, unit: "g", groupName: "Начинка" },
      { name: "Курячі яйця", amount: 4, unit: "pcs", groupName: "Начинка" },
      { name: "Вершкове масло", amount: 40, unit: "g", groupName: "Начинка" },
    ],
    steps: [
      {
        instruction:
          "Замісіть дріжджове тісто з молока, дріжджів, олії, борошна та дрібки солі. Залиште підійти на 1 годину.",
        timerSeconds: 3600,
      },
      {
        instruction:
          "Розділіть тісто на 4 частини, розкачайте овали, загорніть бортики у формі човників і наповніть тертим сулугуні.",
      },
      {
        instruction:
          "Випікайте при 210°C 15 хвилин. Дістаньте, вбийте в центр кожного човника жовток, покладіть шматочок масла і допечіть ще 2–3 хвилини.",
        timerSeconds: 900,
      },
    ],
  },
  {
    slug: "synabony-z-korytseyu-ta-kremom",
    title: "Сінабони з корицею та сирним кремом",
    description:
      "Неймовірно м'які булочки-равлики з корицею та коричневим цукром під шаром ніжного крем-сиру.",
    baseServings: 10,
    prepTimeMin: 35,
    cookTimeMin: 25,
    difficulty: "hard",
    locale: "uk",
    categorySlugs: ["baking", "desserts"],
    tags: [
      { slug: "sweet-breakfast", name: "Солодкий сніданок" },
      { slug: "festive", name: "Святкове" },
    ],
    ingredients: [
      { name: "Борошно пшеничне", amount: 450, unit: "g", groupName: "Тісто" },
      { name: "Тепле молоко", amount: 200, unit: "ml", groupName: "Тісто" },
      { name: "Вершкове масло", amount: 60, unit: "g", groupName: "Тісто" },
      { name: "Сухі дріжджі", amount: 7, unit: "g", groupName: "Тісто" },
      { name: "Цукор", amount: 60, unit: "g", groupName: "Тісто" },
      { name: "Коричневий цукор", amount: 100, unit: "g", groupName: "Начинка" },
      { name: "Кориця мелена", amount: 2, unit: "tbsp", groupName: "Начинка" },
      { name: "Вершковий сир (крем-чіз)", amount: 150, unit: "g", groupName: "Крем" },
      { name: "Цукрова пудра", amount: 60, unit: "g", groupName: "Крем" },
    ],
    steps: [
      {
        instruction:
          "Замісіть м'яке дріжджове тісто з теплого молока, дріжджів, цукру, розтопленого масла та борошна. Залиште підійти на 1 годину.",
        timerSeconds: 3600,
      },
      {
        instruction:
          "Розкачайте тісто у прямокутник, змастіть маслом, посипте сумішшю цукру та кориці, згорніть рулетом і наріжте на 10 шматочків.",
      },
      {
        instruction:
          "Викладіть у форму, дайте підійти 20 хвилин, випікайте при 180°C 22–25 хвилин. Теплі булочки змастіть збитим крем-сиром із пудрою.",
        timerSeconds: 1400,
      },
    ],
  },

  // ==================== 6. DESSERTS (6) ====================
  {
    slug: "klasychnyi-tyramisu-bez-vypichky",
    title: "Класичний тирамісу",
    description:
      "Витончений італійський десерт без випічки з печива савоярді, просоченого міцною кавою, та крему на основі маскарпоне.",
    baseServings: 6,
    prepTimeMin: 25,
    cookTimeMin: 0,
    difficulty: "medium",
    locale: "uk",
    categorySlugs: ["desserts"],
    tags: [
      { slug: "italian", name: "Італійська кухня" },
      { slug: "no-bake", name: "Без випічки" },
      { slug: "festive", name: "Святкове" },
    ],
    ingredients: [
      { name: "Сир Маскарпоне", amount: 500, unit: "g" },
      { name: "Печиво Савоярді", amount: 250, unit: "g" },
      { name: "Вершки 33%", amount: 200, unit: "ml" },
      { name: "Цукрова пудра", amount: 100, unit: "g" },
      { name: "Міцна заварена кава (охолоджена)", amount: 250, unit: "ml" },
      { name: "Какао-порошок", amount: 2, unit: "tbsp" },
    ],
    steps: [
      {
        instruction:
          "Збийте холодні вершки з цукровою пудрою до м'яких піків, обережно з'єднайте з маскарпоне до однорідного крему.",
      },
      {
        instruction:
          "Швидко занурюйте печиво савоярді в холодну каву та викладайте шаром у форму, покриваючи половиною крему.",
      },
      {
        instruction:
          "Повторіть шар печива та крему. Поставте в холодильник мінімум на 4 години, перед подачею посипте какао.",
      },
    ],
  },
  {
    slug: "panakota-vershkova-z-yahodamy",
    title: "Вершкова панакота з ягідним соусом",
    description:
      "Ніжний молочно-вершковий пудинг із ваніллю, який тане в роті, доповнений кислинкою ягідного кулі.",
    baseServings: 4,
    prepTimeMin: 15,
    cookTimeMin: 5,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["desserts"],
    tags: [
      { slug: "italian", name: "Італійська кухня" },
      { slug: "no-bake", name: "Без випічки" },
      { slug: "gluten-free", name: "Без глютену" },
    ],
    ingredients: [
      { name: "Вершки 33%", amount: 400, unit: "ml" },
      { name: "Молоко", amount: 100, unit: "ml" },
      { name: "Цукор", amount: 60, unit: "g" },
      { name: "Желатин", amount: 10, unit: "g" },
      { name: "Ванільний цукор", amount: 1, unit: "tsp" },
      { name: "Заморожена малина або полуниця", amount: 200, unit: "g", groupName: "Соус" },
      { name: "Цукор для соусу", amount: 2, unit: "tbsp", groupName: "Соус" },
    ],
    steps: [
      {
        instruction: "Залийте желатин 3 ст. л. холодної води на 10 хвилин для набухання.",
        timerSeconds: 600,
      },
      {
        instruction:
          "Підігрійте вершки з молоком, цукром і ваніллю майже до кипіння, зніміть з вогню та розчиніть желатин. Розлийте по креманках і охолодіть 3–4 години.",
        timerSeconds: 300,
      },
      {
        instruction:
          "Проваріть ягоди з цукром 5 хвилин, перебийте блендером і полийте застиглу панакоту.",
        timerSeconds: 300,
      },
    ],
  },
  {
    slug: "shokoladnyi-brauni-z-horikhamy",
    title: "Шоколадний брауні з волоськими горіхами",
    description:
      "Насичений шоколадний десерт із вологою серединкою, хрусткою скоринкою та шматочками горіхів.",
    baseServings: 8,
    prepTimeMin: 15,
    cookTimeMin: 25,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["desserts", "baking"],
    tags: [
      { slug: "festive", name: "Святкове" },
      { slug: "vegetarian", name: "Вегетаріанське" },
    ],
    ingredients: [
      { name: "Темний шоколад 70%", amount: 200, unit: "g" },
      { name: "Вершкове масло", amount: 150, unit: "g" },
      { name: "Цукор", amount: 150, unit: "g" },
      { name: "Курячі яйця", amount: 3, unit: "pcs" },
      { name: "Борошно пшеничне", amount: 80, unit: "g" },
      { name: "Какао-порошок", amount: 20, unit: "g" },
      { name: "Волоські горіхи", amount: 70, unit: "g" },
    ],
    steps: [
      {
        instruction:
          "Розтопіть шоколад із вершковим маслом на водяній бані або в мікрохвильовці, злегка остудіть.",
      },
      {
        instruction:
          "Збийте яйця з цукром, з'єднайте з шоколадною масою, просійте борошно з какао та додайте горіхи.",
      },
      {
        instruction:
          "Випікайте у квадратній формі з пергаментом при 180°C 22–25 хвилин — серединка має залишатися трохи вологою.",
        timerSeconds: 1400,
      },
    ],
  },
  {
    slug: "chizkeik-bez-vypichky-z-yagodamy",
    title: "Чизкейк без випічки з ягодами",
    description: "Прохолодний ніжний чизкейк на основі з розсипчастого печива та вершкового сиру.",
    baseServings: 8,
    prepTimeMin: 25,
    cookTimeMin: 0,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["desserts"],
    tags: [
      { slug: "no-bake", name: "Без випічки" },
      { slug: "festive", name: "Святкове" },
    ],
    ingredients: [
      { name: "Пісочне печиво", amount: 250, unit: "g", groupName: "Основа" },
      { name: "Вершкове масло розтоплене", amount: 100, unit: "g", groupName: "Основа" },
      { name: "Крем-сир (Філадельфія)", amount: 500, unit: "g", groupName: "Начинка" },
      { name: "Вершки 33%", amount: 200, unit: "ml", groupName: "Начинка" },
      { name: "Цукрова пудра", amount: 100, unit: "g", groupName: "Начинка" },
      { name: "Желатин", amount: 10, unit: "g", groupName: "Начинка" },
      { name: "Свіжі ягоди для декору", amount: 150, unit: "g" },
    ],
    steps: [
      {
        instruction:
          "Подрібніть печиво в крихту, змішайте з маслом, утрамбуйте на дно роз'ємної форми та поставте в холодильник на 20 хвилин.",
        timerSeconds: 1200,
      },
      {
        instruction: "Збийте крем-сир із цукровою пудрою та вершками, введіть розпущений желатин.",
      },
      {
        instruction:
          "Викладіть крем на основу, розрівняйте та охолоджуйте мінімум 4 години. Прикрасьте свіжими ягодами.",
      },
    ],
  },
  {
    slug: "mlyntsi-nalesnyky-z-syrom",
    title: "Тонкі налисники з домашнім сиром",
    description:
      "Ніжні тонкі млинці з солодкою сирною начинкою та ваніллю, підрум'янені на вершковому маслі.",
    baseServings: 4,
    prepTimeMin: 20,
    cookTimeMin: 25,
    difficulty: "medium",
    locale: "uk",
    categorySlugs: ["desserts", "breakfasts"],
    tags: [
      { slug: "ukrainian", name: "Українська кухня" },
      { slug: "comfort-food", name: "Домашня класика" },
    ],
    ingredients: [
      { name: "Молоко", amount: 500, unit: "ml", groupName: "Тісто" },
      { name: "Борошно пшеничне", amount: 200, unit: "g", groupName: "Тісто" },
      { name: "Курячі яйця", amount: 2, unit: "pcs", groupName: "Тісто" },
      { name: "Олія соняшникова", amount: 2, unit: "tbsp", groupName: "Тісто" },
      { name: "Кисломолочний сир", amount: 400, unit: "g", groupName: "Начинка" },
      { name: "Цукор", amount: 3, unit: "tbsp", groupName: "Начинка" },
      { name: "Ванільний цукор", amount: 1, unit: "tsp", groupName: "Начинка" },
    ],
    steps: [
      {
        instruction:
          "Збийте яйця з дрібкою солі та 1 ст. л. цукру, додайте половину молока, борошно, решту молока й олію. Посмажте тонкі млинці.",
      },
      {
        instruction:
          "Змішайте сир із цукром та ваніллю. Викладіть начинку на кожен млинець і загорніть конвертиком.",
      },
      {
        instruction: "Перед подачею злегка підрум'яньте налисники на вершковому маслі.",
        timerSeconds: 240,
      },
    ],
  },

  // ==================== 7. APPETIZERS (5) ====================
  {
    slug: "humus-klasychnyi-z-nutu",
    title: "Класичний хумус із нуту",
    description:
      "Ніжна східна закуска з нуту, кунжутної пасти тахіні, лимонного соку та оливкової олії.",
    baseServings: 4,
    prepTimeMin: 10,
    cookTimeMin: 0,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["appetizers"],
    tags: [
      { slug: "vegan", name: "Веганське" },
      { slug: "healthy", name: "Корисне" },
      { slug: "quick", name: "Швидко" },
    ],
    ingredients: [
      { name: "Відварений або консервований нут", amount: 400, unit: "g" },
      { name: "Тахіні (кунжутна паста)", amount: 2, unit: "tbsp" },
      { name: "Оливкова олія", amount: 3, unit: "tbsp" },
      { name: "Лимонний сік", amount: 2, unit: "tbsp" },
      { name: "Часник", amount: 1, unit: "pcs", note: "зубчик" },
      { name: "Зіра мелена", amount: 0.5, unit: "tsp" },
      { name: "Крижана вода", amount: 3, unit: "tbsp" },
    ],
    steps: [
      {
        instruction: "У чашу блендера покладіть нут, тахіні, лимонний сік, часник, зіру та сіль.",
      },
      {
        instruction:
          "Збийте до однорідності, поступово додаючи оливкову олію та крижану воду для повітряної текстури.",
      },
      {
        instruction:
          "Викладіть у піалу, полийте олією, посипте паприкою та подавайте з лавашем або овочами.",
      },
    ],
  },
  {
    slug: "brusketa-z-tomatamy-ta-bazylykom",
    title: "Брускета з томатами та базиліком",
    description: "Хрусткий підсмажений багет, натертий часником, із соковитою томатною сальсою.",
    baseServings: 4,
    prepTimeMin: 10,
    cookTimeMin: 5,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["appetizers"],
    tags: [
      { slug: "italian", name: "Італійська кухня" },
      { slug: "vegan", name: "Веганське" },
      { slug: "quick", name: "Швидко" },
    ],
    ingredients: [
      { name: "Багет", amount: 1, unit: "pcs" },
      { name: "Стиглі томати", amount: 300, unit: "g" },
      { name: "Свіжий базилік", amount: 10, unit: "g" },
      { name: "Часник", amount: 2, unit: "pcs", note: "зубчики" },
      { name: "Оливкова олія", amount: 3, unit: "tbsp" },
      { name: "Сіль та перець", amount: null, unit: "to_taste", isScalable: false },
    ],
    steps: [
      {
        instruction:
          "Наріжте багет скибками під кутом, збризніть олією та підсушіть у духовці або на сковороді 4–5 хвилин.",
        timerSeconds: 270,
      },
      {
        instruction: "Натріть теплі грінки зубчиком часнику.",
      },
      {
        instruction:
          "Дрібно наріжте томати та базилік, змішайте з оливковою олією, сіллю та перцем і викладіть на багет перед самою подачею.",
      },
    ],
  },
  {
    slug: "huakamole-z-avokado-ta-laymom",
    title: "Гуакамоле з авокадо та лаймом",
    description:
      "Свіжий мексиканський соус-закуска зі стиглого авокадо, томатів, кінзи та соку лайма.",
    baseServings: 4,
    prepTimeMin: 10,
    cookTimeMin: 0,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["appetizers", "sauces"],
    tags: [
      { slug: "vegan", name: "Веганське" },
      { slug: "quick", name: "Швидко" },
      { slug: "gluten-free", name: "Без глютену" },
    ],
    ingredients: [
      { name: "Стигле авокадо", amount: 2, unit: "pcs" },
      { name: "Томат", amount: 1, unit: "pcs" },
      { name: "Червона цибуля", amount: 0.5, unit: "pcs" },
      { name: "Сік лайма", amount: 2, unit: "tbsp" },
      { name: "Свіжа кінза", amount: 10, unit: "g" },
      { name: "Сіль", amount: 0.5, unit: "tsp" },
    ],
    steps: [
      {
        instruction:
          "Розімніть м'якоть авокадо виделкою до кремової текстури зі шматочками, одразу додайте сік лайма.",
      },
      {
        instruction:
          "Дрібно наріжте томат (без насіння), червону цибулю та кінзу, змішайте з авокадо і посоліть.",
      },
    ],
  },
  {
    slug: "farshyrovani-pecherytsi-z-syrom",
    title: "Запечені печериці, фаршировані сиром",
    description:
      "Соковиті капелюшки печериць із начинкою зі смажених ніжок, часнику, зелені та розплавленого сиру.",
    baseServings: 4,
    prepTimeMin: 15,
    cookTimeMin: 20,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["appetizers"],
    tags: [
      { slug: "festive", name: "Святкове" },
      { slug: "vegetarian", name: "Вегетаріанське" },
      { slug: "gluten-free", name: "Без глютену" },
    ],
    ingredients: [
      { name: "Великі печериці", amount: 12, unit: "pcs" },
      { name: "Твердий сир", amount: 120, unit: "g" },
      { name: "Сметана або крем-сир", amount: 2, unit: "tbsp" },
      { name: "Часник", amount: 2, unit: "pcs" },
      { name: "Кріп або петрушка", amount: 15, unit: "g" },
      { name: "Олія", amount: 1, unit: "tbsp" },
    ],
    steps: [
      {
        instruction:
          "Акуратно вийміть ніжки з печериць, дрібно їх наріжте та обсмажте з часником 5 хвилин.",
        timerSeconds: 300,
      },
      {
        instruction:
          "Змішайте обсмажені ніжки зі сметаною, половиною тертого сиру, зеленню, сіллю та перцем.",
      },
      {
        instruction:
          "Нафаршируйте капелюшки, посипте рештою сиру і запікайте при 190°C 18–20 хвилин.",
        timerSeconds: 1140,
      },
    ],
  },
  {
    slug: "pechinkovyi-pashtet-z-morkvoyu",
    title: "Ніжний курячий паштет із вершковим маслом",
    description:
      "Домашній вершковий паштет із курячої печінки, карамелізованої цибулі та моркви — ідеальний для грінок.",
    baseServings: 6,
    prepTimeMin: 15,
    cookTimeMin: 25,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["appetizers"],
    tags: [
      { slug: "ukrainian", name: "Українська кухня" },
      { slug: "comfort-food", name: "Домашня класика" },
    ],
    ingredients: [
      { name: "Куряча печінка", amount: 500, unit: "g" },
      { name: "Морква", amount: 1, unit: "pcs" },
      { name: "Цибуля ріпчаста", amount: 1, unit: "pcs" },
      { name: "Вершкове масло", amount: 100, unit: "g" },
      { name: "Вершки 20%", amount: 50, unit: "ml" },
      { name: "Мускатний горіх", amount: 1, unit: "pinch", isScalable: false },
      { name: "Сіль та перець", amount: null, unit: "to_taste", isScalable: false },
    ],
    steps: [
      {
        instruction:
          "Обсмажте нарізану цибулю та терту моркву на половині масла 7 хвилин до м'якості.",
        timerSeconds: 420,
      },
      {
        instruction:
          "Додайте очищену печінку та тушкуйте під кришкою 12–15 хвилин до повної готовності.",
        timerSeconds: 840,
      },
      {
        instruction:
          "Перебийте все блендером разом із вершками, рештою м'якого масла, сіллю, перцем та мускатним горіхом. Охолодіть перед подачею.",
      },
    ],
  },

  // ==================== 8. DRINKS (5) ====================
  {
    slug: "uzvar-klasychnyi-iz-sukhofruktiv",
    title: "Класичний український узвар",
    description: "Традиційний ароматний напій із сушених яблук, груш, чорносливу та меду.",
    baseServings: 6,
    prepTimeMin: 10,
    cookTimeMin: 30,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["drinks"],
    tags: [
      { slug: "ukrainian", name: "Українська кухня" },
      { slug: "healthy", name: "Корисне" },
    ],
    ingredients: [
      { name: "Сухофрукти (яблука, груші, чорнослив)", amount: 300, unit: "g" },
      { name: "Вода", amount: 2.5, unit: "l" },
      { name: "Мед", amount: 3, unit: "tbsp" },
    ],
    steps: [
      {
        instruction:
          "Добре промийте сухофрукти теплою водою та залийте чистою холодною водою на 20 хвилин.",
        timerSeconds: 1200,
      },
      {
        instruction: "Доведіть до кипіння, зменште вогонь і варіть під кришкою 20 хвилин.",
        timerSeconds: 1200,
      },
      {
        instruction:
          "Зніміть з вогню, дайте охолонути до теплого стану, розчиніть мед і настоюйте ще годину.",
      },
    ],
  },
  {
    slug: "imbirno-oblypykhovyi-chai",
    title: "Імбирно-обліпиховий вітамінний чай",
    description:
      "Зігріваючий яскравий напій з обліпихи, свіжого імбиру, апельсина та меду для підтримки імунітету.",
    baseServings: 2,
    prepTimeMin: 8,
    cookTimeMin: 5,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["drinks"],
    tags: [
      { slug: "healthy", name: "Корисне" },
      { slug: "quick", name: "Швидко" },
    ],
    ingredients: [
      { name: "Обліпиха (свіжа або заморожена)", amount: 100, unit: "g" },
      { name: "Свіжий корінь імбиру", amount: 15, unit: "g" },
      { name: "Апельсин", amount: 0.5, unit: "pcs" },
      { name: "Мед", amount: 2, unit: "tbsp" },
      { name: "Окріп", amount: 600, unit: "ml" },
    ],
    steps: [
      {
        instruction:
          "Розімніть обліпиху товкачиком у чайнику, додайте тонкі скибки імбиру та кружальця апельсина.",
      },
      {
        instruction: "Залийте гарячою водою (близько 85–90°C) і дайте настоятися 7 хвилин.",
        timerSeconds: 420,
      },
      {
        instruction: "Додайте мед перед подачею та перемішайте.",
      },
    ],
  },
  {
    slug: "domashnii-lymonad-z-myatoyu",
    title: "Домашній лимонад із м'ятою",
    description:
      "Освіжаючий літній цитрусовий напій зі свіжим лимонним соком, м'ятою та газованою водою.",
    baseServings: 4,
    prepTimeMin: 10,
    cookTimeMin: 0,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["drinks"],
    tags: [
      { slug: "quick", name: "Швидко" },
      { slug: "vegan", name: "Веганське" },
      { slug: "no-cook", name: "Без термообробки" },
    ],
    ingredients: [
      { name: "Лимони", amount: 2, unit: "pcs" },
      { name: "Свіжа м'ята", amount: 15, unit: "g" },
      { name: "Цукор або сироп", amount: 3, unit: "tbsp" },
      { name: "Газована вода охолоджена", amount: 1, unit: "l" },
      { name: "Лід", amount: 1, unit: "cup", isScalable: false },
    ],
    steps: [
      {
        instruction:
          "Зніміть цедру з одного лимона, вичавіть сік з обох. Розімніть м'яту з цукром і цедрою в глечику.",
      },
      {
        instruction:
          "Влийте лимонний сік, холодну газовану воду та додайте лід. Перемішайте й подавайте.",
      },
    ],
  },
  {
    slug: "yagidnyi-smuzi-z-bananom",
    title: "Ягідний смузі з бананом і йогуртом",
    description:
      "Густий, поживний і швидкий напій-перекус зі стиглого банана, міксу ягід та грецького йогурту.",
    baseServings: 2,
    prepTimeMin: 5,
    cookTimeMin: 0,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["drinks", "breakfasts"],
    tags: [
      { slug: "healthy", name: "Корисне" },
      { slug: "quick", name: "Швидко" },
    ],
    ingredients: [
      { name: "Стиглий банан", amount: 1, unit: "pcs" },
      { name: "Заморожені ягоди (чорниця, малина)", amount: 150, unit: "g" },
      { name: "Грецький йогурт", amount: 150, unit: "g" },
      { name: "Молоко або вода", amount: 150, unit: "ml" },
    ],
    steps: [
      {
        instruction:
          "Складіть усі інгредієнти в чашу блендера та збийте на високій швидкості 1 хвилину до однорідності.",
        timerSeconds: 60,
      },
    ],
  },
  {
    slug: "hlyntvein-bezalkoholnyi-vyshnevyi",
    title: "Безалкогольний вишневий глінтвейн",
    description:
      "Пряний зимовий напій на основі вишневого соку з апельсином, корицею, гвоздикою та бадьяном.",
    baseServings: 4,
    prepTimeMin: 5,
    cookTimeMin: 12,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["drinks"],
    tags: [
      { slug: "festive", name: "Святкове" },
      { slug: "vegan", name: "Веганське" },
    ],
    ingredients: [
      { name: "Вишневий сік", amount: 1, unit: "l" },
      { name: "Апельсин", amount: 1, unit: "pcs" },
      { name: "Паличка кориці", amount: 1, unit: "pcs" },
      { name: "Гвоздика", amount: 4, unit: "pcs" },
      { name: "Зірочка бадьяну", amount: 1, unit: "pcs" },
      { name: "Мед (за бажанням)", amount: 1, unit: "tbsp" },
    ],
    steps: [
      {
        instruction:
          "Наріжте апельсин кружальцями та покладіть у сотейник разом із соком і спеціями.",
      },
      {
        instruction:
          "Нагрівайте на повільному вогні 10–12 хвилин, не доводячи до кипіння. Дайте настоятися 5 хвилин і розливайте в чашки.",
        timerSeconds: 660,
      },
    ],
  },

  // ==================== 9. SAUCES (5) ====================
  {
    slug: "klasychnyi-sous-pesto-z-bazylyku",
    title: "Класичний соус Песто з базиліку",
    description:
      "Ароматний італійський зелений соус для пасти, брускет, салатів та запечених овочів.",
    baseServings: 4,
    prepTimeMin: 10,
    cookTimeMin: 0,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["sauces"],
    tags: [
      { slug: "italian", name: "Італійська кухня" },
      { slug: "quick", name: "Швидко" },
      { slug: "no-cook", name: "Без термообробки" },
    ],
    ingredients: [
      { name: "Свіже листя зеленого базиліку", amount: 50, unit: "g" },
      { name: "Кедрові горішки або волоські", amount: 30, unit: "g" },
      { name: "Сир Пармезан", amount: 50, unit: "g" },
      { name: "Оливкова олія Extra Virgin", amount: 80, unit: "ml" },
      { name: "Часник", amount: 1, unit: "pcs", note: "зубчик" },
      { name: "Сіль", amount: 0.5, unit: "tsp" },
    ],
    steps: [
      {
        instruction:
          "Збийте в блендері базилік, горішки, часник і натертий пармезан до дрібної крихти.",
      },
      {
        instruction:
          "Продовжуючи збивати, тонкою цівкою влийте оливкову олію до утворення густої емульсії.",
      },
    ],
  },
  {
    slug: "sous-beshamel-klasychnyi",
    title: "Класичний вершковий соус Бешамель",
    description:
      "Базовий французький білий соус для лазаньї, запіканок із цвітної капусти та пасти.",
    baseServings: 4,
    prepTimeMin: 5,
    cookTimeMin: 10,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["sauces"],
    tags: [
      { slug: "vegetarian", name: "Вегетаріанське" },
      { slug: "quick", name: "Швидко" },
    ],
    ingredients: [
      { name: "Молоко", amount: 500, unit: "ml" },
      { name: "Вершкове масло", amount: 40, unit: "g" },
      { name: "Борошно пшеничне", amount: 40, unit: "g" },
      { name: "Мускатний горіх мелений", amount: 1, unit: "pinch", isScalable: false },
      { name: "Сіль", amount: 0.5, unit: "tsp" },
    ],
    steps: [
      {
        instruction:
          "Розтопіть масло в сотейнику, всипте борошно та обсмажуйте, помішуючи вінчиком, 1–2 хвилини до горіхового аромату.",
        timerSeconds: 90,
      },
      {
        instruction:
          "Поступово вливайте тепле молоко, безперервно збиваючи вінчиком, щоб не було грудочок. Варіть на малому вогні 5–7 хвилин до загустіння.",
        timerSeconds: 360,
      },
      {
        instruction: "Додайте сіль і дрібку мускатного горіха, перемішайте.",
      },
    ],
  },
  {
    slug: "sous-tzatziki-hretskyi",
    title: "Грецький соус Дзадзикі (Tzatziki)",
    description:
      "Освіжаючий йогуртово-огірковий соус із часником та кропом, ідеальний до м'яса на грилі, картоплі та піти.",
    baseServings: 4,
    prepTimeMin: 12,
    cookTimeMin: 0,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["sauces", "appetizers"],
    tags: [
      { slug: "healthy", name: "Корисне" },
      { slug: "quick", name: "Швидко" },
      { slug: "gluten-free", name: "Без глютену" },
    ],
    ingredients: [
      { name: "Грецький йогурт густий", amount: 300, unit: "g" },
      { name: "Свіжий огірок", amount: 1, unit: "pcs" },
      { name: "Часник", amount: 2, unit: "pcs", note: "зубчики" },
      { name: "Кріп свіжий", amount: 15, unit: "g" },
      { name: "Оливкова олія", amount: 1, unit: "tbsp" },
      { name: "Лимонний сік", amount: 1, unit: "tsp" },
      { name: "Сіль", amount: 0.5, unit: "tsp" },
    ],
    steps: [
      {
        instruction:
          "Натріть огірок на крупній тертці, посоліть і через 5 хвилин добре відтисніть зайву рідину руками.",
        timerSeconds: 300,
      },
      {
        instruction:
          "Змішайте йогурт, відтиснутий огірок, подрібнений часник, кріп, лимонний сік та оливкову олію.",
      },
    ],
  },
  {
    slug: "domashnii-tomatnyi-sous-marynara",
    title: "Італійський томатний соус Маринара",
    description:
      "Універсальний насичений томатний соус із часником та орегано для піци, пасти й фрикадельок.",
    baseServings: 4,
    prepTimeMin: 5,
    cookTimeMin: 20,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["sauces"],
    tags: [
      { slug: "italian", name: "Італійська кухня" },
      { slug: "vegan", name: "Веганське" },
    ],
    ingredients: [
      { name: "Перетерті томати (пассата)", amount: 500, unit: "g" },
      { name: "Часник", amount: 3, unit: "pcs", note: "зубчики" },
      { name: "Оливкова олія", amount: 2, unit: "tbsp" },
      { name: "Сушений орегано", amount: 1, unit: "tsp" },
      { name: "Цукор", amount: 0.5, unit: "tsp" },
      { name: "Сіль та перець", amount: null, unit: "to_taste", isScalable: false },
    ],
    steps: [
      {
        instruction:
          "Злегка обсмажте подрібнений часник в оливковій олії 1 хвилину (не підрум'янюйте занадто сильно).",
        timerSeconds: 60,
      },
      {
        instruction:
          "Влийте томати, додайте орегано, цукор, сіль та перець. Тушкуйте на слабкому вогні 15–20 хвилин до загустіння.",
        timerSeconds: 1050,
      },
    ],
  },
  {
    slug: "chasnykovyi-sous-zi-smetany",
    title: "Універсальний часниковий соус зі сметаною",
    description: "Швидкий домашній соус до дерунів, запеченої картоплі, м'яса та овочів.",
    baseServings: 4,
    prepTimeMin: 5,
    cookTimeMin: 0,
    difficulty: "easy",
    locale: "uk",
    categorySlugs: ["sauces"],
    tags: [
      { slug: "quick", name: "Швидко" },
      { slug: "ukrainian", name: "Українська кухня" },
    ],
    ingredients: [
      { name: "Сметана 20%", amount: 200, unit: "g" },
      { name: "Часник", amount: 2, unit: "pcs", note: "зубчики" },
      { name: "Свіжий кріп", amount: 15, unit: "g" },
      { name: "Гірчиця м'яка", amount: 1, unit: "tsp" },
      { name: "Сіль та чорний перець", amount: null, unit: "to_taste", isScalable: false },
    ],
    steps: [
      {
        instruction: "Дрібно посічіть кріп, пропустіть часник через прес.",
      },
      {
        instruction:
          "Змішайте сметану з часником, кропом, гірчицею, сіллю та перцем. Дайте настоятися 10 хвилин.",
        timerSeconds: 600,
      },
    ],
  },
];
