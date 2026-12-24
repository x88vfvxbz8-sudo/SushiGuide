export const CATEGORIES = [
  {
    id: 'philadelphia',
    name: { eng: 'Philadelphia', ua: 'Філадельфія' },
    subtitle: {
      eng: 'Silky salmon draped over cream cheese and crisp cucumber.',
      ua: 'Ніжний лосось поверх крем-сиру та хрусткого огірка.',
    },
  },
  {
    id: 'baked',
    name: { eng: 'Baked', ua: 'Запечені' },
    subtitle: {
      eng: 'Warm oven-finished rolls topped with savory umami sauces.',
      ua: 'Теплі запечені роли під пікантними умамі-соусами.',
    },
  },
  {
    id: 'fried',
    name: { eng: 'Fried', ua: 'Смажені' },
    subtitle: {
      eng: 'Golden panko and tempura crunch with a warm, tender center.',
      ua: 'Золотистий кранч темпури та панко з теплою начинкою.',
    },
  },
  {
    id: 'california',
    name: { eng: 'California', ua: 'Каліфорнія' },
    subtitle: {
      eng: 'Inside-out uramaki finished with sesame or bright tobiko.',
      ua: 'Урамакі навиворіт із кунжутом або хрусткою ікрою тобіко.',
    },
  },
  {
    id: 'futomaki',
    name: { eng: 'Futomaki', ua: 'Футомакі' },
    subtitle: {
      eng: 'Generous thick-cut rolls packed with layered textures.',
      ua: 'Щільні товсті роли з багатошаровим поєднанням текстур.',
    },
  },
  {
    id: 'maki',
    name: { eng: 'Maki', ua: 'Макі' },
    subtitle: {
      eng: 'Minimalist hosomaki focused on a single pure ingredient.',
      ua: 'Мінімалістичні хосомакі з акцентом на одному чистому інгредієнті.',
    },
  },
];

export const ROLLS = [
  // PHILADELPHIA
  {
    id: 'philadelphia-classic',
    category: 'philadelphia',
    name: { eng: 'Classic Philadelphia', ua: 'Класична Філадельфія' },
    description: {
      eng: 'Chilled Atlantic salmon wrapped around velvety cream cheese and cucumber.',
      ua: 'Охолоджений атлантичний лосось навколо ніжного крем-сиру та свіжого огірка.',
    },
    prepTime: 25,
    difficulty: 'medium',
    basePortions: 1,
    pieces: 8,
    image:
      'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      { id: 'rice', name: { eng: 'Seasoned sushi rice', ua: 'Заправлений рис для суші' }, amount: 130, unit: { eng: 'g', ua: 'г' } },
      { id: 'nori', name: { eng: 'Nori sheet (half cut)', ua: 'Лист норі (половина)' }, amount: 0.5, unit: { eng: 'sheet', ua: 'лист' } },
      { id: 'salmon', name: { eng: 'Fresh salmon fillet', ua: 'Філе свіжого лосося' }, amount: 70, unit: { eng: 'g', ua: 'г' } },
      { id: 'cream-cheese', name: { eng: 'Cream cheese', ua: 'Крем-сир' }, amount: 45, unit: { eng: 'g', ua: 'г' } },
      { id: 'cucumber', name: { eng: 'Fresh cucumber', ua: 'Свіжий огірок' }, amount: 30, unit: { eng: 'g', ua: 'г' } },
    ],
    steps: {
      eng: [
        'Place half a nori sheet rough-side up on a plastic-wrapped bamboo mat.',
        'Spread seasoned sushi rice evenly across the nori, leaving a slight overhang on the far edge.',
        'Flip the sheet carefully so the rice faces down against the mat.',
        'Pipe a clean line of cream cheese and arrange julienned cucumber strips beside it.',
        'Roll tightly into a uniform cylinder using the bamboo mat.',
        'Lay thin, even slices of chilled salmon over the top and press gently through the mat.',
        'Slice into 8 clean pieces with a dampened sharp knife.',
      ],
      ua: [
        'Покладіть половину листа норі шорсткою стороною догори на килимок, обгорнутий плівкою.',
        'Рівномірно розподіліть рис по поверхні норі, злегка виступаючи за дальній край.',
        'Акуратно переверніть лист рисом донизу.',
        'Викладіть рівну смужку крем-сиру та додайте тонкі брусочки огірка.',
        'Щільно скрутіть рол за допомогою бамбукового килимка.',
        'Накрийте верх рола тонкими слайсами охолодженого лосося та злегка притисніть килимком.',
        'Наріжте на 8 рівних шматочків вологим гострим ножем.',
      ],
    },
  },
  {
    id: 'philadelphia-avocado',
    category: 'philadelphia',
    name: { eng: 'Philadelphia Avocado', ua: 'Філадельфія з авокадо' },
    description: {
      eng: 'Rich salmon and cream cheese balanced with buttery ripe avocado.',
      ua: 'Насичений лосось і крем-сир, збалансовані маслянистим стиглим авокадо.',
    },
    prepTime: 25,
    difficulty: 'medium',
    basePortions: 1,
    pieces: 8,
    image:
      'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      { id: 'rice', name: { eng: 'Seasoned sushi rice', ua: 'Заправлений рис для суші' }, amount: 130, unit: { eng: 'g', ua: 'г' } },
      { id: 'nori', name: { eng: 'Nori sheet (half cut)', ua: 'Лист норі (половина)' }, amount: 0.5, unit: { eng: 'sheet', ua: 'лист' } },
      { id: 'salmon', name: { eng: 'Fresh salmon fillet', ua: 'Філе свіжого лосося' }, amount: 65, unit: { eng: 'g', ua: 'г' } },
      { id: 'cream-cheese', name: { eng: 'Cream cheese', ua: 'Крем-сир' }, amount: 45, unit: { eng: 'g', ua: 'г' } },
      { id: 'avocado', name: { eng: 'Ripe avocado', ua: 'Стигле авокадо' }, amount: 40, unit: { eng: 'g', ua: 'г' } },
    ],
    steps: {
      eng: [
        'Spread sushi rice evenly onto the rough side of the half nori sheet.',
        'Flip the sheet so the rice rests on the wrapped bamboo mat.',
        'Place cream cheese and sliced ripe avocado along the center line.',
        'Roll tightly into a firm rectangular-round shape.',
        'Drape thin salmon slices across the top and shape gently with the mat.',
        'Cut into 8 pieces, wiping the knife blade clean between cuts.',
      ],
      ua: [
        'Рівномірно розподіліть рис по шорсткій стороні половини листа норі.',
        'Переверніть лист так, щоб рис опинився на плівці килимка.',
        'Викладіть крем-сир і тонкі скибочки стиглого авокадо вздовж центру.',
        'Щільно скрутіть рол у рівну форму.',
        'Викладіть слайси лосося зверху та злегка обіжміть килимком.',
        'Наріжте на 8 частин, протираючи лезо ножа після кожного розрізу.',
      ],
    },
  },
  {
    id: 'philadelphia-smoked',
    category: 'philadelphia',
    name: { eng: 'Smoked Salmon Phil', ua: 'Копчена Філадельфія' },
    description: {
      eng: 'Subtle wood-smoked salmon paired with scallions and cream cheese.',
      ua: 'Делікатний лосось холодного копчення з зеленою цибулею та крем-сиром.',
    },
    prepTime: 20,
    difficulty: 'easy',
    basePortions: 1,
    pieces: 8,
    image:
      'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      { id: 'rice', name: { eng: 'Seasoned sushi rice', ua: 'Заправлений рис для суші' }, amount: 125, unit: { eng: 'g', ua: 'г' } },
      { id: 'nori', name: { eng: 'Nori sheet (half cut)', ua: 'Лист норі (половина)' }, amount: 0.5, unit: { eng: 'sheet', ua: 'лист' } },
      { id: 'smoked-salmon', name: { eng: 'Cold-smoked salmon', ua: 'Лосось холодного копчення' }, amount: 65, unit: { eng: 'g', ua: 'г' } },
      { id: 'cream-cheese', name: { eng: 'Cream cheese', ua: 'Крем-сир' }, amount: 40, unit: { eng: 'g', ua: 'г' } },
      { id: 'scallion', name: { eng: 'Scallion stems', ua: 'Стебла зеленої цибулі' }, amount: 10, unit: { eng: 'g', ua: 'г' } },
    ],
    steps: {
      eng: [
        'Coat half a nori sheet with seasoned rice and flip onto the mat.',
        'Add cream cheese and finely trimmed scallion stems in the center.',
        'Roll snugly and press into a clean shape.',
        'Layer cold-smoked salmon over the top and trim edges neatly.',
        'Slice into 8 bite-sized pieces and serve chilled.',
      ],
      ua: [
        'Покрийте половину листа норі рисом та переверніть на килимок.',
        'Додайте крем-сир і тонко нарізану зелену цибулю в центр.',
        'Щільно скрутіть рол та надайте йому охайної форми.',
        'Накрийте верх слайсами копченого лосося й підрівняйте краї.',
        'Наріжте на 8 рівних шматочків та подавайте охолодженим.',
      ],
    },
  },

  // BAKED
  {
    id: 'baked-salmon-cheese',
    category: 'baked',
    name: { eng: 'Baked Salmon & Cheese', ua: 'Запечений з лососем' },
    description: {
      eng: 'Warm roll crowned with a bubbling parmesan-mayo and tobiko cap.',
      ua: 'Теплий рол під румʼяною шапочкою з пармезану, соусу та тобіко.',
    },
    prepTime: 30,
    difficulty: 'medium',
    basePortions: 1,
    pieces: 8,
    image:
      'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      { id: 'rice', name: { eng: 'Seasoned sushi rice', ua: 'Заправлений рис для суші' }, amount: 130, unit: { eng: 'g', ua: 'г' } },
      { id: 'nori', name: { eng: 'Nori sheet (half cut)', ua: 'Лист норі (половина)' }, amount: 0.5, unit: { eng: 'sheet', ua: 'лист' } },
      { id: 'salmon', name: { eng: 'Salmon fillet', ua: 'Філе лосося' }, amount: 55, unit: { eng: 'g', ua: 'г' } },
      { id: 'cream-cheese', name: { eng: 'Cream cheese', ua: 'Крем-сир' }, amount: 35, unit: { eng: 'g', ua: 'г' } },
      { id: 'mayo', name: { eng: 'Japanese mayo', ua: 'Японський майонез' }, amount: 25, unit: { eng: 'g', ua: 'г' } },
      { id: 'parmesan', name: { eng: 'Grated parmesan', ua: 'Тертий пармезан' }, amount: 20, unit: { eng: 'g', ua: 'г' } },
      { id: 'tobiko', name: { eng: 'Tobiko roe', ua: 'Ікра тобіко' }, amount: 15, unit: { eng: 'g', ua: 'г' } },
    ],
    steps: {
      eng: [
        'Assemble an inside-out roll filled with diced salmon and cream cheese.',
        'Slice the roll into 8 pieces and arrange upright on a parchment-lined tray.',
        'Mix Japanese mayo, grated parmesan, and tobiko until thick and glossy.',
        'Spoon a generous dome of the sauce onto each piece.',
        'Bake under a hot broiler at 220°C for 5–7 minutes until lightly golden.',
        'Serve immediately while warm.',
      ],
      ua: [
        'Сформуйте рол навиворіт із кубиками лосося та крем-сиром усередині.',
        'Наріжте рол на 8 шматочків і поставте вертикально на деко з пергаментом.',
        'Змішайте японський майонез, тертий пармезан і тобіко до густої консистенції.',
        'Викладіть щедру шапочку соусу на кожен шматочок.',
        'Запікайте при 220°C протягом 5–7 хвилин до легкої золотистої скоринки.',
        'Подавайте одразу гарячими.',
      ],
    },
  },
  {
    id: 'baked-unagi-spicy',
    category: 'baked',
    name: { eng: 'Baked Spicy Unagi', ua: 'Запечений гострий вугор' },
    description: {
      eng: 'Caramelized eel and cucumber beneath a warm, lightly spiced miso glaze.',
      ua: 'Карамелізований вугор та огірок під теплою пікантною місо-глазурʼю.',
    },
    prepTime: 30,
    difficulty: 'medium',
    basePortions: 1,
    pieces: 8,
    image:
      'https://images.unsplash.com/photo-1563612116625-3012372fccce?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      { id: 'rice', name: { eng: 'Seasoned sushi rice', ua: 'Заправлений рис для суші' }, amount: 130, unit: { eng: 'g', ua: 'г' } },
      { id: 'nori', name: { eng: 'Nori sheet (half cut)', ua: 'Лист норі (половина)' }, amount: 0.5, unit: { eng: 'sheet', ua: 'лист' } },
      { id: 'unagi', name: { eng: 'Roasted eel (unagi)', ua: 'Копчений вугор (унагі)' }, amount: 60, unit: { eng: 'g', ua: 'г' } },
      { id: 'cucumber', name: { eng: 'Fresh cucumber', ua: 'Свіжий огірок' }, amount: 30, unit: { eng: 'g', ua: 'г' } },
      { id: 'spicy-mayo', name: { eng: 'Spicy mayo sauce', ua: 'Гострий соус спайсі' }, amount: 30, unit: { eng: 'g', ua: 'г' } },
      { id: 'unagi-sauce', name: { eng: 'Unagi glaze', ua: 'Соус унагі' }, amount: 15, unit: { eng: 'ml', ua: 'мл' } },
    ],
    steps: {
      eng: [
        'Roll seasoned rice, nori, sliced unagi, and cucumber into a tight cylinder.',
        'Cut into 8 even pieces and place on a baking tray.',
        'Top each piece with spicy mayo.',
        'Bake at 220°C for 6 minutes until bubbling and fragrant.',
        'Finish with a thin drizzle of unagi glaze before serving.',
      ],
      ua: [
        'Скрутіть щільний рол із рису, норі, шматочків вугра та огірка.',
        'Наріжте на 8 рівних шматочків і викладіть на деко.',
        'Нанесіть зверху соус спайсі на кожну порцію.',
        'Запікайте при 220°C 6 хвилин до румʼяності та аромату.',
        'Полийте тонкою цівкою соусу унагі перед подачею.',
      ],
    },
  },

  // FRIED
  {
    id: 'fried-tempura-shrimp',
    category: 'fried',
    name: { eng: 'Crispy Tempura Roll', ua: 'Смажений темпура-рол' },
    description: {
      eng: 'Whole roll dipped in airy tempura batter and crisp panko crumbs.',
      ua: 'Цілий рол у повітряному клярі темпура та хрусткій паніровці панко.',
    },
    prepTime: 35,
    difficulty: 'hard',
    basePortions: 1,
    pieces: 8,
    image:
      'https://images.unsplash.com/photo-1615361200141-f45040f367be?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      { id: 'rice', name: { eng: 'Seasoned sushi rice', ua: 'Заправлений рис для суші' }, amount: 130, unit: { eng: 'g', ua: 'г' } },
      { id: 'nori', name: { eng: 'Nori sheet (whole)', ua: 'Лист норі (цілий)' }, amount: 1, unit: { eng: 'sheet', ua: 'лист' } },
      { id: 'shrimp', name: { eng: 'Cooked tiger shrimp', ua: 'Тигрові креветки' }, amount: 65, unit: { eng: 'g', ua: 'г' } },
      { id: 'cream-cheese', name: { eng: 'Cream cheese', ua: 'Крем-сир' }, amount: 35, unit: { eng: 'g', ua: 'г' } },
      { id: 'tempura-flour', name: { eng: 'Tempura flour', ua: 'Борошно темпура' }, amount: 40, unit: { eng: 'g', ua: 'г' } },
      { id: 'panko', name: { eng: 'Panko breadcrumbs', ua: 'Сухарі панко' }, amount: 50, unit: { eng: 'g', ua: 'г' } },
      { id: 'water', name: { eng: 'Ice-cold water', ua: 'Крижана вода' }, amount: 60, unit: { eng: 'ml', ua: 'мл' } },
    ],
    steps: {
      eng: [
        'Place the whole nori sheet rough-side up and spread rice, leaving a 2 cm border.',
        'Fill with shrimp and cream cheese, then roll tightly so the seam seals cleanly.',
        'Whisk tempura flour and ice-cold water into a light batter.',
        'Dip the whole uncut roll in batter, then coat evenly in panko breadcrumbs.',
        'Deep-fry at 180°C for 90 seconds until deeply golden and crisp.',
        'Rest for 1 minute on a wire rack, then slice cleanly into 8 pieces.',
      ],
      ua: [
        'Покладіть цілий лист норі шорсткою стороною догори та розподіліть рис із відступом 2 см.',
        'Викладіть креветки й крем-сир, щільно скрутіть рол до повного запечатування краю.',
        'Змішайте борошно темпура з крижаною водою до стану рідкого кляру.',
        'Занурте цілий рол у кляр, потім ретельно обваляйте в сухарях панко.',
        'Обсмажуйте у фритюрі при 180°C протягом 90 секунд до золотистої скоринки.',
        'Дайте стекти олії 1 хвилину на решітці, потім наріжте на 8 частин.',
      ],
    },
  },
  {
    id: 'fried-salmon-panko',
    category: 'fried',
    name: { eng: 'Panko Salmon Crunch', ua: 'Лосось у панко' },
    description: {
      eng: 'Savory salmon and avocado encased in a shattering golden crust.',
      ua: 'Соковитий лосось та авокадо у хрусткій золотистій скоринці.',
    },
    prepTime: 30,
    difficulty: 'medium',
    basePortions: 1,
    pieces: 8,
    image:
      'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      { id: 'rice', name: { eng: 'Seasoned sushi rice', ua: 'Заправлений рис для суші' }, amount: 125, unit: { eng: 'g', ua: 'г' } },
      { id: 'nori', name: { eng: 'Nori sheet (whole)', ua: 'Лист норі (цілий)' }, amount: 1, unit: { eng: 'sheet', ua: 'лист' } },
      { id: 'salmon', name: { eng: 'Fresh salmon fillet', ua: 'Філе свіжого лосося' }, amount: 60, unit: { eng: 'g', ua: 'г' } },
      { id: 'avocado', name: { eng: 'Ripe avocado', ua: 'Стигле авокадо' }, amount: 35, unit: { eng: 'g', ua: 'г' } },
      { id: 'panko', name: { eng: 'Panko breadcrumbs', ua: 'Сухарі панко' }, amount: 50, unit: { eng: 'g', ua: 'г' } },
      { id: 'egg', name: { eng: 'Egg (beaten)', ua: 'Яйце (збите)' }, amount: 1, unit: { eng: 'pc', ua: 'шт' } },
    ],
    steps: {
      eng: [
        'Assemble a firm nori-out roll with salmon and ripe avocado.',
        'Brush or dip the roll in beaten egg.',
        'Press panko firmly around the entire surface.',
        'Fry at 180°C for 60–80 seconds until crisp.',
        'Slice into 8 pieces with a serrated or sharp wet blade.',
      ],
      ua: [
        'Скрутіть щільний рол норі назовні з лососем та стиглим авокадо.',
        'Змастіть або занурте рол у збите яйце.',
        'Обваляйте всю поверхню в сухарях панко, злегка притискаючи.',
        'Обсмажте при 180°C протягом 60–80 секунд до хрусткості.',
        'Наріжте на 8 рівних шматочків гострим ножем.',
      ],
    },
  },

  // CALIFORNIA
  {
    id: 'california-classic',
    category: 'california',
    name: { eng: 'Classic Tobiko California', ua: 'Класична Каліфорнія тобіко' },
    description: {
      eng: 'Snow crab, crisp cucumber, and avocado rolled in bright tobiko roe.',
      ua: 'Сніжний краб, хрусткий огірок та авокадо в яскравій ікрі тобіко.',
    },
    prepTime: 20,
    difficulty: 'easy',
    basePortions: 1,
    pieces: 8,
    image:
      'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      { id: 'rice', name: { eng: 'Seasoned sushi rice', ua: 'Заправлений рис для суші' }, amount: 130, unit: { eng: 'g', ua: 'г' } },
      { id: 'nori', name: { eng: 'Nori sheet (half cut)', ua: 'Лист норі (половина)' }, amount: 0.5, unit: { eng: 'sheet', ua: 'лист' } },
      { id: 'crab', name: { eng: 'Snow crab mix', ua: 'Мʼясо сніжного краба' }, amount: 55, unit: { eng: 'g', ua: 'г' } },
      { id: 'avocado', name: { eng: 'Ripe avocado', ua: 'Стигле авокадо' }, amount: 30, unit: { eng: 'g', ua: 'г' } },
      { id: 'cucumber', name: { eng: 'Fresh cucumber', ua: 'Свіжий огірок' }, amount: 25, unit: { eng: 'g', ua: 'г' } },
      { id: 'tobiko', name: { eng: 'Tobiko roe', ua: 'Ікра тобіко' }, amount: 20, unit: { eng: 'g', ua: 'г' } },
    ],
    steps: {
      eng: [
        'Spread sushi rice evenly onto the half nori sheet.',
        'Scatter tobiko roe across the rice and flip the sheet over.',
        'Arrange crab mix, cucumber, and avocado neatly in a line.',
        'Roll tightly with the bamboo mat into an even cylinder.',
        'Slice into 8 clean pieces and serve with soy sauce.',
      ],
      ua: [
        'Рівномірно розподіліть рис по половині листа норі.',
        'Розсипте ікру тобіко поверх рису та переверніть лист.',
        'Викладіть краба, огірок та авокадо рівною лінією.',
        'Щільно скрутіть рол килимком у рівну форму.',
        'Наріжте на 8 частин і подавайте з соєвим соусом.',
      ],
    },
  },
  {
    id: 'california-sesame',
    category: 'california',
    name: { eng: 'Toasted Sesame California', ua: 'Каліфорнія в кунжуті' },
    description: {
      eng: 'Subtle nutty aroma of toasted white and black sesame seeds.',
      ua: 'Тонкий горіховий аромат обсмаженого білого та чорного кунжуту.',
    },
    prepTime: 20,
    difficulty: 'easy',
    basePortions: 1,
    pieces: 8,
    image:
      'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      { id: 'rice', name: { eng: 'Seasoned sushi rice', ua: 'Заправлений рис для суші' }, amount: 130, unit: { eng: 'g', ua: 'г' } },
      { id: 'nori', name: { eng: 'Nori sheet (half cut)', ua: 'Лист норі (половина)' }, amount: 0.5, unit: { eng: 'sheet', ua: 'лист' } },
      { id: 'shrimp', name: { eng: 'Boiled shrimp', ua: 'Відварна креветка' }, amount: 55, unit: { eng: 'g', ua: 'г' } },
      { id: 'avocado', name: { eng: 'Ripe avocado', ua: 'Стигле авокадо' }, amount: 30, unit: { eng: 'g', ua: 'г' } },
      { id: 'sesame', name: { eng: 'Toasted sesame mix', ua: 'Суміш обсмаженого кунжуту' }, amount: 15, unit: { eng: 'g', ua: 'г' } },
    ],
    steps: {
      eng: [
        'Coat half a nori sheet with seasoned sushi rice.',
        'Sprinkle toasted white and black sesame evenly over the rice.',
        'Flip the sheet, add shrimp and avocado, and roll tightly.',
        'Slice into 8 uniform pieces.',
      ],
      ua: [
        'Рівномірно нанесіть рис на половину листа норі.',
        'Посипте поверхню сумішшю білого та чорного кунжуту.',
        'Переверніть лист, викладіть креветку й авокадо, щільно скрутіть.',
        'Наріжте на 8 рівних шматочків.',
      ],
    },
  },
  {
    id: 'california-salmon',
    category: 'california',
    name: { eng: 'Salmon California', ua: 'Каліфорнія з лососем' },
    description: {
      eng: 'Fresh salmon cubes paired with avocado and crisp Japanese mayo.',
      ua: 'Кубики свіжого лосося в поєднанні з авокадо та ніжним соусом.',
    },
    prepTime: 20,
    difficulty: 'easy',
    basePortions: 1,
    pieces: 8,
    image:
      'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      { id: 'rice', name: { eng: 'Seasoned sushi rice', ua: 'Заправлений рис для суші' }, amount: 130, unit: { eng: 'g', ua: 'г' } },
      { id: 'nori', name: { eng: 'Nori sheet (half cut)', ua: 'Лист норі (половина)' }, amount: 0.5, unit: { eng: 'sheet', ua: 'лист' } },
      { id: 'salmon', name: { eng: 'Fresh salmon', ua: 'Свіжий лосось' }, amount: 55, unit: { eng: 'g', ua: 'г' } },
      { id: 'avocado', name: { eng: 'Ripe avocado', ua: 'Стигле авокадо' }, amount: 30, unit: { eng: 'g', ua: 'г' } },
      { id: 'tobiko', name: { eng: 'Tobiko roe', ua: 'Ікра тобіко' }, amount: 20, unit: { eng: 'g', ua: 'г' } },
    ],
    steps: {
      eng: [
        'Spread sushi rice over the half nori sheet and flip onto the mat.',
        'Fill with salmon strips and avocado.',
        'Roll tightly into a clean uramaki cylinder.',
        'Coat the exterior evenly with tobiko roe and slice into 8 pieces.',
      ],
      ua: [
        'Розподіліть рис по листу норі та переверніть на килимок.',
        'Викладіть брусочки лосося та авокадо.',
        'Щільно скрутіть рол урамакі.',
        'Обваляйте зовнішню сторону в ікрі тобіко та наріжте на 8 шматочків.',
      ],
    },
  },

  // FUTOMAKI
  {
    id: 'futomaki-garden',
    category: 'futomaki',
    name: { eng: 'Garden Futomaki', ua: 'Футомакі з овочами та тамаго' },
    description: {
      eng: 'Traditional thick roll filled with sweet tamago, avocado, and cucumber.',
      ua: 'Традиційний товстий рол із ніжним омлетом тамаго, авокадо та огірком.',
    },
    prepTime: 25,
    difficulty: 'medium',
    basePortions: 1,
    pieces: 6,
    image:
      'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      { id: 'rice', name: { eng: 'Seasoned sushi rice', ua: 'Заправлений рис для суші' }, amount: 170, unit: { eng: 'g', ua: 'г' } },
      { id: 'nori', name: { eng: 'Nori sheet (whole)', ua: 'Лист норі (цілий)' }, amount: 1, unit: { eng: 'sheet', ua: 'лист' } },
      { id: 'tamago', name: { eng: 'Tamago omelette', ua: 'Омлет тамаго' }, amount: 45, unit: { eng: 'g', ua: 'г' } },
      { id: 'cucumber', name: { eng: 'Fresh cucumber', ua: 'Свіжий огірок' }, amount: 35, unit: { eng: 'g', ua: 'г' } },
      { id: 'avocado', name: { eng: 'Ripe avocado', ua: 'Стигле авокадо' }, amount: 35, unit: { eng: 'g', ua: 'г' } },
      { id: 'bell-pepper', name: { eng: 'Red bell pepper', ua: 'Солодкий перець' }, amount: 25, unit: { eng: 'g', ua: 'г' } },
    ],
    steps: {
      eng: [
        'Lay a whole nori sheet shiny-side down on the bamboo mat.',
        'Spread rice across 85% of the sheet, leaving the far strip bare to seal.',
        'Stack tamago, cucumber, avocado, and bell pepper firmly in the center.',
        'Fold the mat over the filling and roll with steady, even pressure.',
        'Dampen the bare nori edge slightly to seal, then cut into 6 thick slices.',
      ],
      ua: [
        'Покладіть цілий лист норі глянцевою стороною донизу на килимок.',
        'Розподіліть рис на 85% поверхні, залишивши вільний край для склеювання.',
        'Викладіть тамаго, огірок, авокадо та перець щільно в центр.',
        'Підгорніть килимок і скрутіть рол із рівномірним тиском.',
        'Злегка зволожте край норі для фіксації та наріжте на 6 товстих шматочків.',
      ],
    },
  },
  {
    id: 'futomaki-salmon',
    category: 'futomaki',
    name: { eng: 'Salmon House Futomaki', ua: 'Фірмовий футомакі з лососем' },
    description: {
      eng: 'Generous thick roll layering salmon, cream cheese, cucumber, and lettuce.',
      ua: 'Щільний великий рол із лососем, крем-сиром, огірком і хрустким листям салату.',
    },
    prepTime: 25,
    difficulty: 'medium',
    basePortions: 1,
    pieces: 6,
    image:
      'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      { id: 'rice', name: { eng: 'Seasoned sushi rice', ua: 'Заправлений рис для суші' }, amount: 170, unit: { eng: 'g', ua: 'г' } },
      { id: 'nori', name: { eng: 'Nori sheet (whole)', ua: 'Лист норі (цілий)' }, amount: 1, unit: { eng: 'sheet', ua: 'лист' } },
      { id: 'salmon', name: { eng: 'Fresh salmon', ua: 'Свіжий лосось' }, amount: 75, unit: { eng: 'g', ua: 'г' } },
      { id: 'cream-cheese', name: { eng: 'Cream cheese', ua: 'Крем-сир' }, amount: 35, unit: { eng: 'g', ua: 'г' } },
      { id: 'cucumber', name: { eng: 'Fresh cucumber', ua: 'Свіжий огірок' }, amount: 30, unit: { eng: 'g', ua: 'г' } },
      { id: 'lettuce', name: { eng: 'Crisp lettuce leaf', ua: 'Лист салату' }, amount: 15, unit: { eng: 'g', ua: 'г' } },
    ],
    steps: {
      eng: [
        'Spread sushi rice over a whole nori sheet leaving a 2 cm seal border.',
        'Arrange salmon, cream cheese, cucumber, and lettuce cleanly in the center.',
        'Roll tightly into a thick, symmetrical cylinder.',
        'Slice into 6 substantial pieces using a wet blade.',
      ],
      ua: [
        'Розподіліть рис по цілому листу норі, залишивши край 2 см.',
        'Викладіть лосось, крем-сир, огірок та листя салату по центру.',
        'Щільно скрутіть у великий симетричний рол.',
        'Наріжте на 6 великих шматочків вологим ножем.',
      ],
    },
  },

  // MAKI
  {
    id: 'maki-salmon',
    category: 'maki',
    name: { eng: 'Sake Maki (Salmon)', ua: 'Макі з лососем' },
    description: {
      eng: 'Clean hosomaki celebrating pure, chilled Atlantic salmon.',
      ua: 'Лаконічні хосомакі з акцентом на чистому смаку свіжого лосося.',
    },
    prepTime: 15,
    difficulty: 'easy',
    basePortions: 1,
    pieces: 6,
    image:
      'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      { id: 'rice', name: { eng: 'Seasoned sushi rice', ua: 'Заправлений рис для суші' }, amount: 85, unit: { eng: 'g', ua: 'г' } },
      { id: 'nori', name: { eng: 'Nori sheet (half cut)', ua: 'Лист норі (половина)' }, amount: 0.5, unit: { eng: 'sheet', ua: 'лист' } },
      { id: 'salmon', name: { eng: 'Fresh salmon strip', ua: 'Брусочок свіжого лосося' }, amount: 40, unit: { eng: 'g', ua: 'г' } },
    ],
    steps: {
      eng: [
        'Place half a nori sheet rough-side up and spread a thin layer of rice.',
        'Lay a single neat strip of salmon straight down the middle.',
        'Roll tightly in one confident motion using the bamboo mat.',
        'Cut into 6 neat bite-sized pieces.',
      ],
      ua: [
        'Покладіть половину листа норі шорсткою стороною догори та нанесіть тонкий шар рису.',
        'Викладіть одну рівну смужку лосося точно по центру.',
        'Щільно скрутіть рол одним впевненим рухом за допомогою килимка.',
        'Наріжте на 6 охайних шматочків.',
      ],
    },
  },
  {
    id: 'maki-cucumber',
    category: 'maki',
    name: { eng: 'Kappa Maki (Cucumber)', ua: 'Макі з огірком' },
    description: {
      eng: 'Refreshing, crisp cucumber center wrapped in toasted nori.',
      ua: 'Освіжаючий хрусткий огірок, загорнутий у духмяний лист норі.',
    },
    prepTime: 10,
    difficulty: 'easy',
    basePortions: 1,
    pieces: 6,
    image:
      'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      { id: 'rice', name: { eng: 'Seasoned sushi rice', ua: 'Заправлений рис для суші' }, amount: 85, unit: { eng: 'g', ua: 'г' } },
      { id: 'nori', name: { eng: 'Nori sheet (half cut)', ua: 'Лист норі (половина)' }, amount: 0.5, unit: { eng: 'sheet', ua: 'лист' } },
      { id: 'cucumber', name: { eng: 'Cucumber (seeded)', ua: 'Огірок (без насіння)' }, amount: 35, unit: { eng: 'g', ua: 'г' } },
      { id: 'sesame', name: { eng: 'Toasted sesame', ua: 'Обсмажений кунжут' }, amount: 5, unit: { eng: 'g', ua: 'г' } },
    ],
    steps: {
      eng: [
        'Spread a thin, even layer of rice on half a nori sheet.',
        'Place seeded cucumber batons in the center and sprinkle lightly with sesame.',
        'Roll snugly into a compact cylinder.',
        'Halve the roll, then cut each half into 3 even pieces.',
      ],
      ua: [
        'Нанесіть тонкий рівний шар рису на половину листа норі.',
        'Викладіть брусочки огірка без насіння по центру й злегка посипте кунжутом.',
        'Щільно скрутіть компактний рол.',
        'Розріжте рол навпіл, потім кожну половину на 3 рівні частини.',
      ],
    },
  },
  {
    id: 'maki-tuna',
    category: 'maki',
    name: { eng: 'Tekka Maki (Tuna)', ua: 'Макі з тунцем' },
    description: {
      eng: 'Deep ruby yellowfin tuna in a classic, balanced hosomaki.',
      ua: 'Насичений тунець у класичному, ідеально збалансованому хосомакі.',
    },
    prepTime: 15,
    difficulty: 'easy',
    basePortions: 1,
    pieces: 6,
    image:
      'https://images.unsplash.com/photo-1563612116625-3012372fccce?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      { id: 'rice', name: { eng: 'Seasoned sushi rice', ua: 'Заправлений рис для суші' }, amount: 85, unit: { eng: 'g', ua: 'г' } },
      { id: 'nori', name: { eng: 'Nori sheet (half cut)', ua: 'Лист норі (половина)' }, amount: 0.5, unit: { eng: 'sheet', ua: 'лист' } },
      { id: 'tuna', name: { eng: 'Fresh tuna strip', ua: 'Брусочок свіжого тунця' }, amount: 40, unit: { eng: 'g', ua: 'г' } },
    ],
    steps: {
      eng: [
        'Spread seasoned rice thinly over the half nori sheet.',
        'Center a clean strip of chilled tuna.',
        'Roll firmly with the bamboo mat to keep the square-round shape.',
        'Slice cleanly into 6 pieces.',
      ],
      ua: [
        'Тонко розподіліть заправлений рис по половині листа норі.',
        'Викладіть рівний брусочок охолодженого тунця по центру.',
        'Щільно скрутіть килимком, зберігаючи чітку форму.',
        'Акуратно наріжте на 6 частин.',
      ],
    },
  },
];
