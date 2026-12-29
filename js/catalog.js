// Comprehensive Polish Product Reference Catalog (Generic Product Types — No Brands)
// Organized by Polish supermarket aisles with realistic default units, PLN price estimates, and search aliases.

export const CATEGORIES = [
  { id: 'produce',    pl: 'Warzywa i Owoce',       en: 'Fruits & Vegetables', icon: '🥬', color: '#16a34a' },
  { id: 'bakery',     pl: 'Pieczywo',              en: 'Bakery',              icon: '🥖', color: '#d97706' },
  { id: 'dairy',      pl: 'Nabiał i Jaja',         en: 'Dairy & Eggs',        icon: '🧀', color: '#eab308' },
  { id: 'meat',       pl: 'Mięso i Wędliny',       en: 'Meat & Deli',         icon: '🥩', color: '#dc2626' },
  { id: 'fish',       pl: 'Ryby i Owoce morza',    en: 'Fish & Seafood',      icon: '🐟', color: '#0284c7' },
  { id: 'pantry',     pl: 'Produkty sypkie',       en: 'Dry Goods & Grains',  icon: '🌾', color: '#b45309' },
  { id: 'spices',     pl: 'Oleje, Sosy, Przyprawy',en: 'Oils, Sauces, Spices',icon: '🫒', color: '#65a30d' },
  { id: 'canned',     pl: 'Konserwy i Przetwory',  en: 'Canned & Jars',       icon: '🥫', color: '#ea580c' },
  { id: 'frozen',     pl: 'Mrożonki i Gotowe',     en: 'Frozen & Ready',      icon: '❄️', color: '#0ea5e9' },
  { id: 'beverages',  pl: 'Napoje',                en: 'Beverages',           icon: '🥤', color: '#2563eb' },
  { id: 'snacks',     pl: 'Słodycze i Przekąski',  en: 'Sweets & Snacks',     icon: '🍫', color: '#9333ea' },
  { id: 'household',  pl: 'Chemia i Dom',          en: 'Household & Cleaning',icon: '🧹', color: '#0d9488' },
  { id: 'personal',   pl: 'Higiena i Kosmetyki',   en: 'Personal Care',       icon: '🧴', color: '#ec4899' },
  { id: 'pets',       pl: 'Dla Zwierząt',          en: 'Pet Supplies',        icon: '🐾', color: '#7c3aed' },
  { id: 'other',      pl: 'Apteczka i Inne',       en: 'Pharmacy & Other',    icon: '📦', color: '#64748b' },
];

export const UNITS = [
  'szt.', 'kg', 'g', 'dag', 'l', 'ml', 'opak.', 'pęczek', 'bochenek', 'kostka', 'słoik', 'puszka', 'but.', 'plaster'
];

// Helper to build compact catalog entries
// [id, pl, en, category, defaultQty, defaultUnit, estPricePLN, icon, aliases]
const RAW_PRODUCTS = [
  // === WARZYWA I OWOCE (produce) ===
  ['ziemniaki', 'Ziemniaki', 'Potatoes', 'produce', 2, 'kg', 7.00, '🥔', 'kartofle pyry'],
  ['cebula', 'Cebula', 'Onion', 'produce', 1, 'kg', 4.50, '🧅', 'cebula żółta'],
  ['cebula-czerwona', 'Cebula czerwona', 'Red onion', 'produce', 0.5, 'kg', 3.50, '🧅', ''],
  ['czosnek', 'Czosnek', 'Garlic', 'produce', 1, 'szt.', 2.50, '🧄', 'główka czosnku'],
  ['marchewka', 'Marchewka', 'Carrots', 'produce', 1, 'kg', 4.50, '🥕', 'marchew'],
  ['pietruszka-korzen', 'Pietruszka (korzeń)', 'Parsley root', 'produce', 0.5, 'kg', 5.00, '🥕', 'włoszczyzna'],
  ['wloszczyzna', 'Włoszczyzna', 'Soup vegetables mix', 'produce', 1, 'pęczek', 7.50, '🥬', 'zupa rosół'],
  ['seler', 'Seler korzeniowy', 'Celeriac', 'produce', 1, 'szt.', 4.50, '🥬', ''],
  ['seler-naciowy', 'Seler naciowy', 'Celery stalks', 'produce', 1, 'szt.', 6.00, '🥬', ''],
  ['por', 'Por', 'Leek', 'produce', 1, 'szt.', 3.50, '🥬', ''],
  ['pomidory', 'Pomidory', 'Tomatoes', 'produce', 1, 'kg', 10.00, '🍅', 'pomidor malinowy'],
  ['pomidorki-koktajlowe', 'Pomidorki koktajlowe', 'Cherry tomatoes', 'produce', 1, 'opak.', 8.00, '🍅', 'cherry'],
  ['ogorki-swieze', 'Ogórki świeże', 'Cucumbers', 'produce', 2, 'szt.', 6.00, '🥒', 'ogórek szklarniowy gruntowy'],
  ['ogorki-kiszone', 'Ogórki kiszone', 'Pickled cucumbers', 'produce', 1, 'opak.', 7.50, '🥒', 'kiszonki'],
  ['papryka-czerwona', 'Papryka czerwona', 'Red bell pepper', 'produce', 2, 'szt.', 8.00, '🫑', 'papryka'],
  ['papryka-zolta', 'Papryka żółta', 'Yellow bell pepper', 'produce', 1, 'szt.', 4.50, '🫑', ''],
  ['papryka-ostra', 'Papryczka chili', 'Chili pepper', 'produce', 1, 'opak.', 4.00, '🌶️', 'ostra papryka'],
  ['kapusta-biala', 'Kapusta biała', 'White cabbage', 'produce', 1, 'szt.', 6.00, '🥬', 'młoda kapusta'],
  ['kapusta-kiszona', 'Kapusta kiszona', 'Sauerkraut', 'produce', 1, 'kg', 8.00, '🥬', 'bigos'],
  ['kapusta-pekinska', 'Kapusta pekińska', 'Napa cabbage', 'produce', 1, 'szt.', 6.50, '🥬', ''],
  ['salata', 'Sałata', 'Lettuce', 'produce', 1, 'szt.', 5.00, '🥬', 'sałata masłowa lodowa'],
  ['rukola', 'Rukola', 'Arugula', 'produce', 1, 'opak.', 5.50, '🥬', 'mix sałat'],
  ['szpinak', 'Szpinak świeży', 'Fresh spinach', 'produce', 1, 'opak.', 6.00, '🥬', 'baby spinach'],
  ['brokuly', 'Brokuły', 'Broccoli', 'produce', 1, 'szt.', 6.50, '🥦', 'brokuł'],
  ['kalafior', 'Kalafior', 'Cauliflower', 'produce', 1, 'szt.', 8.00, '🥦', ''],
  ['cukinia', 'Cukinia', 'Zucchini', 'produce', 2, 'szt.', 7.00, '🥒', 'kabaczek'],
  ['baklazan', 'Bakłażan', 'Eggplant', 'produce', 1, 'szt.', 5.50, '🍆', ''],
  ['buraki', 'Buraki', 'Beetroot', 'produce', 1, 'kg', 4.50, '🍠', 'buraczki barszcz'],
  ['rzodkiewka', 'Rzodkiewka', 'Radish', 'produce', 1, 'pęczek', 3.50, '🥕', ''],
  ['pieczarki', 'Pieczarki', 'Button mushrooms', 'produce', 0.5, 'kg', 7.50, '🍄', 'grzyby'],
  ['szczypiorek', 'Szczypiorek', 'Chives', 'produce', 1, 'pęczek', 3.00, '🌿', 'dymka'],
  ['koperek', 'Koperek', 'Dill', 'produce', 1, 'pęczek', 3.00, '🌿', 'koper'],
  ['natka-pietruszki', 'Natka pietruszki', 'Fresh parsley', 'produce', 1, 'pęczek', 3.00, '🌿', ''],
  ['bazylia', 'Bazylia świeża', 'Fresh basil', 'produce', 1, 'szt.', 6.00, '🌿', 'zioła w doniczce'],
  ['imbir', 'Imbir świeży', 'Fresh ginger', 'produce', 100, 'g', 4.00, '🫚', ''],
  ['jablka', 'Jabłka', 'Apples', 'produce', 1, 'kg', 5.50, '🍎', 'jabłko'],
  ['banany', 'Banany', 'Bananas', 'produce', 1, 'kg', 7.00, '🍌', 'banan'],
  ['gruszki', 'Gruszki', 'Pears', 'produce', 1, 'kg', 8.50, '🍐', 'gruszka'],
  ['pomarancze', 'Pomarańcze', 'Oranges', 'produce', 1, 'kg', 7.50, '🍊', ''],
  ['mandarynki', 'Mandarynki', 'Tangerines', 'produce', 1, 'kg', 8.50, '🍊', 'klementynki'],
  ['cytryny', 'Cytryny', 'Lemons', 'produce', 2, 'szt.', 4.00, '🍋', 'cytryna'],
  ['limonki', 'Limonki', 'Limes', 'produce', 2, 'szt.', 4.50, '🍋', ''],
  ['winogrona', 'Winogrona', 'Grapes', 'produce', 0.5, 'kg', 9.00, '🍇', ''],
  ['truskawki', 'Truskawki', 'Strawberries', 'produce', 0.5, 'kg', 12.00, '🍓', ''],
  ['maliny', 'Maliny', 'Raspberries', 'produce', 1, 'opak.', 9.00, '🫐', ''],
  ['borowki', 'Borówki amerykańskie', 'Blueberries', 'produce', 1, 'opak.', 10.00, '🫐', 'jagody'],
  ['sliwki', 'Śliwki', 'Plums', 'produce', 0.5, 'kg', 6.00, '🍑', ''],
  ['brzoskwinie', 'Brzoskwinie', 'Peaches', 'produce', 0.5, 'kg', 7.50, '🍑', 'nektarynki'],
  ['kiwi', 'Kiwi', 'Kiwi', 'produce', 4, 'szt.', 6.00, '🥝', ''],
  ['awokado', 'Awokado', 'Avocado', 'produce', 2, 'szt.', 10.00, '🥑', ''],
  ['arbuz', 'Arbuz', 'Watermelon', 'produce', 1, 'szt.', 14.00, '🍉', ''],
  ['ananas', 'Ananas', 'Pineapple', 'produce', 1, 'szt.', 10.00, '🍍', ''],
  ['bataty', 'Bataty', 'Sweet potatoes', 'produce', 1, 'kg', 9.50, '🍠', 'słodkie ziemniaki'],
  ['dynia', 'Dynia', 'Pumpkin', 'produce', 1, 'szt.', 9.00, '🎃', 'hokkaido'],

  // === PIECZYWO (bakery) ===
  ['chleb', 'Chleb', 'Bread', 'bakery', 1, 'bochenek', 6.00, '🍞', 'chleb zwykły pszenno-żytni'],
  ['chleb-zytni', 'Chleb żytni', 'Rye bread', 'bakery', 1, 'bochenek', 7.00, '🍞', 'na zakwasie'],
  ['chleb-razowy', 'Chleb razowy', 'Wholemeal bread', 'bakery', 1, 'bochenek', 7.50, '🍞', 'pełnoziarnisty'],
  ['chleb-tostowy', 'Chleb tostowy', 'Toast bread', 'bakery', 1, 'opak.', 6.00, '🍞', 'tosty'],
  ['bulki', 'Bułki', 'Bread rolls', 'bakery', 4, 'szt.', 4.00, '🥖', 'bułka kajzerki'],
  ['kajzerki', 'Kajzerki', 'Kaiser rolls', 'bakery', 4, 'szt.', 3.20, '🥖', 'bułki'],
  ['grahamki', 'Bułki grahamki', 'Whole wheat rolls', 'bakery', 4, 'szt.', 5.00, '🥖', 'graham'],
  ['bagietka', 'Bagietka', 'Baguette', 'bakery', 1, 'szt.', 4.50, '🥖', 'bagietka czosnkowa'],
  ['rogaliki', 'Rogaliki / Croissanty', 'Croissants', 'bakery', 2, 'szt.', 6.00, '🥐', 'rogal'],
  ['chalka', 'Chałka', 'Challah bread', 'bakery', 1, 'szt.', 7.00, '🍞', ''],
  ['paczki', 'Pączki', 'Donuts', 'bakery', 2, 'szt.', 6.00, '🍩', 'pączek'],
  ['drozdzowki', 'Drożdżówki', 'Sweet buns', 'bakery', 2, 'szt.', 7.00, '🥐', 'drożdżówka'],
  ['tortilla', 'Tortilla / Placki', 'Tortilla wraps', 'bakery', 1, 'opak.', 7.00, '🫓', 'wrapy'],
  ['chleb-chrupki', 'Pieczywo chrupkie', 'Crispbread', 'bakery', 1, 'opak.', 6.50, '🍘', 'wafle ryżowe'],
  ['bulka-tarta', 'Bułka tarta', 'Breadcrumbs', 'bakery', 1, 'opak.', 4.50, '🍞', 'panierka'],

  // === NABIAŁ I JAJA (dairy) ===
  ['mleko', 'Mleko', 'Milk', 'dairy', 1, 'l', 4.20, '🥛', 'mleko 2% 3.2% uht świeże'],
  ['mleko-bez-laktozy', 'Mleko bez laktozy', 'Lactose-free milk', 'dairy', 1, 'l', 5.00, '🥛', ''],
  ['mleko-roslinne', 'Napój roślinny (owsiany/sojowy)', 'Plant milk (oat/soy)', 'dairy', 1, 'l', 7.50, '🥛', 'mleko owsiane migdałowe sojowe'],
  ['maslo', 'Masło', 'Butter', 'dairy', 1, 'kostka', 8.50, '🧈', 'masło ekstra 82%'],
  ['margaryna', 'Margaryna', 'Margarine', 'dairy', 1, 'opak.', 6.00, '🧈', 'do pieczenia smarowania'],
  ['jajka', 'Jajka', 'Eggs', 'dairy', 10, 'szt.', 11.00, '🥚', 'jaja wolny wybieg ściółkowe'],
  ['ser-zolty', 'Ser żółty', 'Yellow cheese', 'dairy', 1, 'opak.', 9.00, '🧀', 'ser gouda edamski cheddar plastry kawałek'],
  ['twarog', 'Twaróg / Ser biały', 'Curd cheese / Quark', 'dairy', 1, 'kostka', 6.50, '🧀', 'ser biały półtłusty chudy tłusty'],
  ['serek-wiejski', 'Serek wiejski', 'Cottage cheese', 'dairy', 1, 'opak.', 3.80, '🧀', 'grani'],
  ['serek-smietankowy', 'Serek śmietankowy', 'Cream cheese', 'dairy', 1, 'opak.', 5.50, '🧀', 'do smarowania kanapkowy'],
  ['serek-topiony', 'Serek topiony', 'Processed cheese', 'dairy', 1, 'opak.', 4.50, '🧀', ''],
  ['mozzarella', 'Mozzarella', 'Mozzarella', 'dairy', 1, 'opak.', 5.00, '🧀', 'ser mozzarella kulka tarta'],
  ['ser-feta', 'Ser feta / sałatkowy', 'Feta cheese', 'dairy', 1, 'opak.', 7.50, '🧀', 'ser grecki'],
  ['parmezan', 'Ser twardy (Parmezan / Grana)', 'Parmesan / Hard cheese', 'dairy', 1, 'opak.', 12.00, '🧀', 'ser tarty włoski'],
  ['ser-plesniowy', 'Ser pleśniowy', 'Blue / Brie / Camembert cheese', 'dairy', 1, 'opak.', 8.50, '🧀', 'camembert brie rokpol'],
  ['ser-kozi', 'Ser kozi', 'Goat cheese', 'dairy', 1, 'opak.', 9.50, '🧀', ''],
  ['mascarpone', 'Ser mascarpone', 'Mascarpone', 'dairy', 1, 'opak.', 8.50, '🧀', 'tiramisu deser'],
  ['smietana-18', 'Śmietana 18%', 'Sour cream 18%', 'dairy', 1, 'opak.', 4.00, '🥛', 'śmietana 12% do zupy'],
  ['smietanka-30', 'Śmietanka 30% (kremówka)', 'Heavy cream 30%', 'dairy', 1, 'opak.', 5.50, '🥛', 'śmietana słodka do ubijania'],
  ['jogurt-naturalny', 'Jogurt naturalny', 'Plain yogurt', 'dairy', 1, 'opak.', 3.50, '🥛', 'jogurt'],
  ['jogurt-grecki', 'Jogurt grecki', 'Greek yogurt', 'dairy', 1, 'opak.', 5.00, '🥛', ''],
  ['jogurt-owocowy', 'Jogurt owocowy', 'Fruit yogurt', 'dairy', 2, 'szt.', 5.50, '🥛', ''],
  ['kefir', 'Kefir', 'Kefir', 'dairy', 1, 'opak.', 3.50, '🥛', ''],
  ['maslanka', 'Maślanka', 'Buttermilk', 'dairy', 1, 'l', 5.00, '🥛', ''],
  ['skyr', 'Skyr', 'Skyr yogurt', 'dairy', 2, 'szt.', 7.00, '🥛', 'białkowy'],
  ['drozdze', 'Drożdże', 'Yeast', 'dairy', 1, 'kostka', 2.00, '🧈', 'drożdże świeże suche'],

  // === MIĘSO I WĘDLINY (meat) ===
  ['piers-z-kurczaka', 'Pierś z kurczaka', 'Chicken breast', 'meat', 0.5, 'kg', 13.00, '🍗', 'filet z kurczaka drób'],
  ['udka-z-kurczaka', 'Udka z kurczaka', 'Chicken thighs / drumsticks', 'meat', 1, 'kg', 12.00, '🍗', 'pałki ćwiartki'],
  ['mieso-mielone', 'Mięso mielone', 'Ground meat / Mince', 'meat', 0.5, 'kg', 12.50, '🥩', 'wieprzowe wołowe indycze'],
  ['schab', 'Schab wieprzowy', 'Pork loin', 'meat', 0.5, 'kg', 12.00, '🥩', 'schabowy kotlety'],
  ['karkowka', 'Karkówka', 'Pork neck', 'meat', 1, 'kg', 22.00, '🥩', 'grill'],
  ['poledwiczka', 'Polędwiczka wieprzowa', 'Pork tenderloin', 'meat', 0.5, 'kg', 16.00, '🥩', ''],
  ['wolowina', 'Wołowina', 'Beef', 'meat', 0.5, 'kg', 24.00, '🥩', 'stek gulasz'],
  ['indyk', 'Mięso z indyka', 'Turkey meat', 'meat', 0.5, 'kg', 15.00, '🍗', 'filet z indyka'],
  ['kielbasa', 'Kiełbasa', 'Sausage', 'meat', 0.5, 'kg', 14.00, '🌭', 'śląska podwawelska biała'],
  ['parowki', 'Parówki', 'Frankfurters / Hot dogs', 'meat', 1, 'opak.', 7.50, '🌭', ''],
  ['szynka', 'Szynka (wędlina)', 'Ham (sliced)', 'meat', 200, 'g', 9.00, '🥓', 'wędlina polędwica sopocka'],
  ['boczek', 'Boczek', 'Bacon', 'meat', 200, 'g', 9.50, '🥓', 'boczek wędzony surowy'],
  ['salami', 'Salami', 'Salami', 'meat', 1, 'opak.', 8.50, '🥓', ''],
  ['kabanosy', 'Kabanosy', 'Kabanos sausages', 'meat', 1, 'opak.', 9.00, '🌭', ''],
  ['pasztet', 'Pasztet', 'Pâté', 'meat', 1, 'opak.', 6.00, '🥩', ''],
  ['zeberka', 'Żeberka', 'Pork ribs', 'meat', 1, 'kg', 20.00, '🍖', ''],

  // === RYBY I OWOCE MORZA (fish) ===
  ['losos', 'Łosoś', 'Salmon', 'fish', 1, 'opak.', 18.00, '🐟', 'łosoś świeży wędzony filet'],
  ['dorsz', 'Dorsz (filet)', 'Cod fillet', 'fish', 0.5, 'kg', 22.00, '🐟', 'ryba biała'],
  ['makrela', 'Makrela wędzona', 'Smoked mackerel', 'fish', 1, 'szt.', 10.00, '🐟', 'pasta rybna'],
  ['sledzie', 'Śledzie', 'Herring', 'fish', 1, 'opak.', 11.00, '🐟', 'matjas w oleju w śmietanie'],
  ['tunczyk', 'Tuńczyk w puszce', 'Canned tuna', 'fish', 1, 'puszka', 8.50, '🐟', 'w sosie własnym w oleju'],
  ['pstrag', 'Pstrąg', 'Trout', 'fish', 1, 'szt.', 14.00, '🐟', ''],
  ['krewetki', 'Krewetki', 'Shrimp / Prawns', 'fish', 1, 'opak.', 20.00, '🦐', ''],
  ['paluszki-rybne', 'Paluszki rybne', 'Fish sticks', 'fish', 1, 'opak.', 12.00, '🐟', ''],

  // === PRODUKTY SYPKIE (pantry) ===
  ['maka-pszenna', 'Mąka pszenna', 'Wheat flour', 'pantry', 1, 'kg', 4.00, '🌾', 'mąka tortowa typ 450 500'],
  ['maka-zytnia', 'Mąka żytnia / pełnoziarnista', 'Rye / Wholemeal flour', 'pantry', 1, 'kg', 5.00, '🌾', ''],
  ['maka-ziemniaczana', 'Mąka ziemniaczana (skrobia)', 'Potato starch', 'pantry', 1, 'opak.', 4.50, '🌾', ''],
  ['cukier', 'Cukier', 'Sugar', 'pantry', 1, 'kg', 4.50, '🍚', 'cukier biały trzcinowy'],
  ['cukier-puder', 'Cukier puder', 'Powdered sugar', 'pantry', 1, 'opak.', 4.00, '🍚', ''],
  ['cukier-wanilinowy', 'Cukier wanilinowy / waniliowy', 'Vanilla sugar', 'pantry', 2, 'szt.', 3.00, '🍚', ''],
  ['sol', 'Sól', 'Salt', 'pantry', 1, 'kg', 3.00, '🧂', 'sól kamienna morska kłodawska'],
  ['ryz', 'Ryż biały', 'White rice', 'pantry', 1, 'opak.', 5.50, '🍚', 'ryż parboiled'],
  ['ryz-basmati', 'Ryż basmati / jaśminowy', 'Basmati / Jasmine rice', 'pantry', 1, 'opak.', 8.00, '🍚', ''],
  ['kasza-gryczana', 'Kasza gryczana', 'Buckwheat groats', 'pantry', 1, 'opak.', 6.00, '🌾', ''],
  ['kasza-jaglana', 'Kasza jaglana', 'Millet groats', 'pantry', 1, 'opak.', 6.00, '🌾', ''],
  ['kasza-jeczmienna', 'Kasza jęczmienna / pęczak', 'Barley groats', 'pantry', 1, 'opak.', 4.50, '🌾', ''],
  ['kasza-manna', 'Kasza manna', 'Semolina', 'pantry', 1, 'opak.', 4.00, '🌾', ''],
  ['kasza-kuskus', 'Kuskus', 'Couscous', 'pantry', 1, 'opak.', 5.50, '🌾', ''],
  ['makaron-spaghetti', 'Makaron spaghetti', 'Spaghetti pasta', 'pantry', 1, 'opak.', 5.50, '🍝', 'makaron'],
  ['makaron-penne', 'Makaron penne / rurki', 'Penne pasta', 'pantry', 1, 'opak.', 5.50, '🍝', ''],
  ['makaron-swiderki', 'Makaron świderki / kokardki', 'Fusilli / Farfalle pasta', 'pantry', 1, 'opak.', 5.50, '🍝', ''],
  ['makaron-nitki', 'Makaron nitki (do rosołu)', 'Vermicelli soup pasta', 'pantry', 1, 'opak.', 4.50, '🍝', ''],
  ['platki-owsiane', 'Płatki owsiane', 'Oatmeal / Rolled oats', 'pantry', 1, 'opak.', 5.00, '🥣', 'owsianka górskie'],
  ['platki-kukurydziane', 'Płatki śniadaniowe / kukurydziane', 'Cornflakes / Cereal', 'pantry', 1, 'opak.', 8.00, '🥣', 'musli granola'],
  ['proszek-do-pieczenia', 'Proszek do pieczenia', 'Baking powder', 'pantry', 2, 'szt.', 2.50, '🧁', ''],
  ['soda-oczyszczona', 'Soda oczyszczona', 'Baking soda', 'pantry', 1, 'opak.', 2.50, '🧁', ''],
  ['kakao', 'Kakao', 'Cocoa powder', 'pantry', 1, 'opak.', 7.00, '🍫', ''],
  ['budyn', 'Budyń / Kisiel', 'Pudding / Jelly mix', 'pantry', 2, 'szt.', 4.00, '🍮', 'galaretka'],
  ['orzechy-wloskie', 'Orzechy włoskie / laskowe', 'Walnuts / Hazelnuts', 'pantry', 1, 'opak.', 11.00, '🥜', 'bakalie'],
  ['migdaly', 'Migdały', 'Almonds', 'pantry', 1, 'opak.', 10.00, '🥜', ''],
  ['rodzynki', 'Rodzynki / Żurawina suszona', 'Raisins / Dried cranberries', 'pantry', 1, 'opak.', 6.50, '🍇', ''],
  ['pestki', 'Pestki słonecznika / dyni', 'Sunflower / Pumpkin seeds', 'pantry', 1, 'opak.', 6.00, '🌻', 'siemię lniane chia'],
  ['soczewica', 'Soczewica', 'Lentils', 'pantry', 1, 'opak.', 6.50, '🫘', 'czerwona zielona'],

  // === OLEJE, SOSY I PRZYPRAWY (spices) ===
  ['olej-rzepakowy', 'Olej rzepakowy', 'Rapeseed oil', 'spices', 1, 'l', 8.50, '🫒', 'olej do smażenia słonecznikowy'],
  ['oliwa-z-oliwek', 'Oliwa z oliwek', 'Olive oil', 'spices', 1, 'but.', 26.00, '🫒', 'extra virgin'],
  ['ocet', 'Ocet spirytusowy / jabłkowy', 'Vinegar', 'spices', 1, 'but.', 5.00, '🍶', 'ocet balsamiczny'],
  ['ketchup', 'Ketchup', 'Ketchup', 'spices', 1, 'but.', 7.50, '🍅', 'łagodny pikantny'],
  ['majonez', 'Majonez', 'Mayonnaise', 'spices', 1, 'słoik', 9.00, '🫙', ''],
  ['musztarda', 'Musztarda', 'Mustard', 'spices', 1, 'słoik', 4.50, '🫙', 'sarepska delikatesowa'],
  ['chrzan', 'Chrzan tarty', 'Horseradish', 'spices', 1, 'słoik', 5.00, '🫙', ''],
  ['koncentrat-pomidorowy', 'Koncentrat pomidorowy', 'Tomato paste', 'spices', 1, 'słoik', 4.50, '🍅', 'przecier'],
  ['passata', 'Passata pomidorowa', 'Tomato passata', 'spices', 1, 'but.', 6.50, '🍅', 'sos pomidorowy'],
  ['sos-sojowy', 'Sos sojowy', 'Soy sauce', 'spices', 1, 'but.', 9.00, '🍶', ''],
  ['pesto', 'Pesto', 'Pesto sauce', 'spices', 1, 'słoik', 8.50, '🌿', 'zielone czerwone'],
  ['pieprz', 'Pieprz czarny', 'Black pepper', 'spices', 1, 'opak.', 4.00, '🧂', 'ziarnisty mielony'],
  ['papryka-przyprawa', 'Papryka słodka / wędzona', 'Sweet / Smoked paprika', 'spices', 1, 'opak.', 3.50, '🌶️', 'przyprawa'],
  ['oregano', 'Oregano / Bazylia suszona', 'Dried oregano / Basil', 'spices', 1, 'opak.', 3.00, '🌿', 'zioła prowansalskie'],
  ['majeranek', 'Majeranek', 'Marjoram', 'spices', 1, 'opak.', 3.00, '🌿', ''],
  ['cynamon', 'Cynamon', 'Cinnamon', 'spices', 1, 'opak.', 3.50, '🍂', ''],
  ['lisc-laurowy', 'Liść laurowy i ziele angielskie', 'Bay leaf & Allspice', 'spices', 1, 'opak.', 3.50, '🌿', ''],
  ['bulion', 'Kostki rosołowe / Bulion', 'Bouillon / Stock cubes', 'spices', 1, 'opak.', 5.00, '🍲', 'przyprawa do zup'],
  ['curry', 'Curry / Kurkuma', 'Curry / Turmeric', 'spices', 1, 'opak.', 3.50, '🧂', ''],

  // === KONSERWY I PRZETWORY (canned) ===
  ['pomidory-puszka', 'Pomidory w puszce (krojone/pelati)', 'Canned tomatoes', 'canned', 2, 'puszka', 9.00, '🥫', ''],
  ['kukurydza', 'Kukurydza konserwowa', 'Canned sweetcorn', 'canned', 1, 'puszka', 5.00, '🌽', ''],
  ['groszek', 'Groszek konserwowy', 'Canned green peas', 'canned', 1, 'puszka', 4.50, '🥫', ''],
  ['fasola', 'Fasola czerwona / biała (puszka)', 'Canned beans', 'canned', 1, 'puszka', 4.50, '🫘', ''],
  ['ciecierzyca', 'Ciecierzyca (puszka/słoik)', 'Canned chickpeas', 'canned', 1, 'puszka', 5.00, '🫘', ''],
  ['oliwki', 'Oliwki', 'Olives', 'canned', 1, 'słoik', 7.00, '🫒', 'zielone czarne'],
  ['dzem', 'Dżem / Konfitura', 'Jam / Preserve', 'canned', 1, 'słoik', 7.50, '🍓', 'truskawkowy malinowy powidła'],
  ['miod', 'Miód', 'Honey', 'canned', 1, 'słoik', 22.00, '🍯', 'wielokwiatowy lipowy'],
  ['maslo-orzechowe', 'Masło orzechowe', 'Peanut butter', 'canned', 1, 'słoik', 12.00, '🥜', ''],
  ['krem-czekoladowy', 'Krem czekoladowo-orzechowy', 'Chocolate hazelnut spread', 'canned', 1, 'słoik', 13.00, '🍫', ''],
  ['ogorki-konserwowe', 'Ogórki konserwowe', 'Pickled gherkins', 'canned', 1, 'słoik', 7.50, '🥒', 'korniszony'],
  ['mleczko-kokosowe', 'Mleczko kokosowe', 'Coconut milk', 'canned', 1, 'puszka', 7.50, '🥥', ''],

  // === MROŻONKI I GOTOWE (frozen) ===
  ['pierogi', 'Pierogi', 'Pierogi (dumplings)', 'frozen', 1, 'opak.', 11.00, '🥟', 'ruskie z mięsem z kapustą'],
  ['frytki', 'Frytki mrożone', 'Frozen fries', 'frozen', 1, 'opak.', 9.50, '🍟', ''],
  ['warzywa-mrozone', 'Warzywa na patelnię / mrożonki', 'Frozen vegetables mix', 'frozen', 1, 'opak.', 7.50, '🥦', 'mieszanka warzywna groszek'],
  ['owoce-mrozone', 'Owoce mrożone', 'Frozen berries / fruits', 'frozen', 1, 'opak.', 10.00, '🫐', 'truskawki maliny'],
  ['pizza-mrozona', 'Pizza mrożona', 'Frozen pizza', 'frozen', 1, 'szt.', 13.00, '🍕', ''],
  ['lody', 'Lody', 'Ice cream', 'frozen', 1, 'opak.', 14.00, '🍨', ''],
  ['hummus', 'Hummus', 'Hummus', 'frozen', 1, 'opak.', 6.50, '🥣', 'pasta kanapkowa'],
  ['tofu', 'Tofu', 'Tofu', 'frozen', 1, 'opak.', 6.00, '🧊', 'naturalne wędzone'],
  ['kopytka-kluski', 'Kopytka / Kluski śląskie', 'Potato dumplings', 'frozen', 1, 'opak.', 8.00, '🥟', 'gnocchi'],

  // === NAPOJE (beverages) ===
  ['woda-niegazowana', 'Woda niegazowana', 'Still water', 'beverages', 6, 'but.', 12.00, '💧', 'zgrzewka wody'],
  ['woda-gazowana', 'Woda gazowana', 'Sparkling water', 'beverages', 2, 'but.', 5.00, '🫧', ''],
  ['sok-pomaranczowy', 'Sok pomarańczowy', 'Orange juice', 'beverages', 1, 'l', 7.00, '🍊', 'sok'],
  ['sok-jablkowy', 'Sok jabłkowy', 'Apple juice', 'beverages', 1, 'l', 5.50, '🍎', ''],
  ['herbata-czarna', 'Herbata czarna', 'Black tea', 'beverages', 1, 'opak.', 10.00, '🍵', 'herbata'],
  ['herbata-zielona', 'Herbata zielona / ziołowa', 'Green / Herbal tea', 'beverages', 1, 'opak.', 8.50, '🍵', 'mięta rumianek melisa'],
  ['herbata-owocowa', 'Herbata owocowa', 'Fruit tea', 'beverages', 1, 'opak.', 7.50, '🍵', ''],
  ['kawa-ziarnista', 'Kawa ziarnista', 'Coffee beans', 'beverages', 1, 'opak.', 38.00, '☕', 'kawa'],
  ['kawa-mielona', 'Kawa mielona', 'Ground coffee', 'beverages', 1, 'opak.', 22.00, '☕', ''],
  ['kawa-rozpuszczalna', 'Kawa rozpuszczalna', 'Instant coffee', 'beverages', 1, 'słoik', 26.00, '☕', ''],
  ['napoj-gazowany', 'Napój gazowany / Lemoniada', 'Soda / Lemonade', 'beverages', 1, 'but.', 6.50, '🥤', 'cola tonik'],
  ['piwo', 'Piwo', 'Beer', 'beverages', 2, 'but.', 9.00, '🍺', 'bezalkoholowe'],
  ['wino', 'Wino', 'Wine', 'beverages', 1, 'but.', 28.00, '🍷', 'białe czerwone wytrawne'],

  // === SŁODYCZE I PRZEKĄSKI (snacks) ===
  ['czekolada-mleczna', 'Czekolada mleczna', 'Milk chocolate', 'snacks', 1, 'szt.', 6.00, '🍫', 'czekolada'],
  ['czekolada-gorzka', 'Czekolada gorzka', 'Dark chocolate', 'snacks', 1, 'szt.', 6.50, '🍫', ''],
  ['ciastka', 'Ciastka / Herbatniki', 'Cookies / Biscuits', 'snacks', 1, 'opak.', 7.00, '🍪', 'biszkopty'],
  ['wafelki', 'Wafelki / Batony', 'Wafers / Candy bars', 'snacks', 2, 'szt.', 6.00, '🍫', 'batonik'],
  ['zelki', 'Żelki / Cukierki', 'Gummies / Candies', 'snacks', 1, 'opak.', 6.00, '🍬', ''],
  ['chipsy', 'Chipsy', 'Potato chips', 'snacks', 1, 'opak.', 8.50, '🥔', 'czipsy'],
  ['paluszki', 'Paluszki / Krakersy', 'Pretzel sticks / Crackers', 'snacks', 1, 'opak.', 5.00, '🥨', 'precelki'],
  ['orzeszki', 'Orzeszki solone / Pistacje', 'Salted peanuts / Pistachios', 'snacks', 1, 'opak.', 9.00, '🥜', ''],
  ['popcorn', 'Popcorn', 'Popcorn', 'snacks', 1, 'opak.', 4.50, '🍿', ''],

  // === CHEMIA I DOM (household) ===
  ['papier-toaletowy', 'Papier toaletowy', 'Toilet paper', 'household', 1, 'opak.', 16.00, '🧻', 'rolki'],
  ['reczniki-papierowe', 'Ręczniki papierowe', 'Paper towels', 'household', 1, 'opak.', 10.00, '🧻', 'ręcznik kuchenny'],
  ['chusteczki-higieniczne', 'Chusteczki higieniczne', 'Tissues', 'household', 1, 'opak.', 6.00, '🤧', ''],
  ['plyn-do-naczyn', 'Płyn do mycia naczyń', 'Dish soap', 'household', 1, 'but.', 8.50, '🧼', ''],
  ['tabletki-zmywarka', 'Tabletki / Kapsułki do zmywarki', 'Dishwasher tablets', 'household', 1, 'opak.', 35.00, '🫧', 'sól nabłyszczacz'],
  ['proszek-pranie', 'Proszek / Żel / Kapsułki do prania', 'Laundry detergent', 'household', 1, 'opak.', 32.00, '🧺', 'pranie'],
  ['plyn-plukanie', 'Płyn do płukania tkanin', 'Fabric softener', 'household', 1, 'but.', 15.00, '🧺', ''],
  ['plyn-podlogi', 'Płyn do mycia podłóg', 'Floor cleaner', 'household', 1, 'but.', 12.00, '🧹', ''],
  ['plyn-szyby', 'Płyn do szyb', 'Glass cleaner', 'household', 1, 'but.', 9.00, '🪟', ''],
  ['srodek-wc', 'Żel / Kostka do WC', 'Toilet cleaner', 'household', 1, 'szt.', 10.00, '🚽', 'łazienka'],
  ['worki-smieci', 'Worki na śmieci', 'Trash bags', 'household', 1, 'opak.', 7.50, '🗑️', '35l 60l 120l'],
  ['gabki', 'Gąbki / Zmywaki do naczyń', 'Dish sponges', 'household', 1, 'opak.', 5.50, '🧽', 'ścierki'],
  ['folia-aluminiowa', 'Folia aluminiowa', 'Aluminum foil', 'household', 1, 'szt.', 8.00, '🧻', ''],
  ['folia-spozywcza', 'Folia spożywcza', 'Cling film / Plastic wrap', 'household', 1, 'szt.', 6.50, '🧻', ''],
  ['papier-pieczenia', 'Papier do pieczenia', 'Parchment / Baking paper', 'household', 1, 'szt.', 6.50, '📄', ''],
  ['baterie', 'Baterie (AA / AAA)', 'Batteries', 'household', 1, 'opak.', 12.00, '🔋', 'paluszki'],
  ['zarowki', 'Żarówka LED', 'LED Light bulb', 'household', 1, 'szt.', 12.00, '💡', ''],

  // === HIGIENA I KOSMETYKI (personal) ===
  ['mydlo', 'Mydło (w płynie / w kostce)', 'Hand soap', 'personal', 1, 'szt.', 7.50, '🧼', ''],
  ['zel-prysznic', 'Żel pod prysznic', 'Shower gel', 'personal', 1, 'but.', 12.00, '🚿', ''],
  ['szampon', 'Szampon do włosów', 'Shampoo', 'personal', 1, 'but.', 15.00, '🧴', ''],
  ['odzywka-wlosy', 'Odżywka do włosów', 'Hair conditioner', 'personal', 1, 'but.', 15.00, '🧴', ''],
  ['pasta-zebow', 'Pasta do zębów', 'Toothpaste', 'personal', 1, 'szt.', 10.00, '🪥', ''],
  ['szczoteczka', 'Szczoteczka do zębów', 'Toothbrush', 'personal', 1, 'szt.', 10.00, '🪥', ''],
  ['nic-dentystyczna', 'Nić dentystyczna / Płyn do płukania', 'Dental floss / Mouthwash', 'personal', 1, 'szt.', 12.00, '🪥', ''],
  ['dezodorant', 'Dezodorant / Antyperspirant', 'Deodorant', 'personal', 1, 'szt.', 15.00, '🧴', ''],
  ['krem-rak', 'Krem do rąk / twarzy', 'Hand / Face cream', 'personal', 1, 'szt.', 14.00, '🧴', 'balsam'],
  ['maszynki-golenia', 'Maszynki / Pianka do golenia', 'Razors / Shaving foam', 'personal', 1, 'opak.', 18.00, '🪒', ''],
  ['platki-kosmetyczne', 'Płatki kosmetyczne / Patyczki', 'Cotton pads / Swabs', 'personal', 1, 'opak.', 6.00, '☁️', ''],
  ['podpaski-tampony', 'Podpaski / Tampony / Wkładki', 'Sanitary pads / Tampons', 'personal', 1, 'opak.', 10.00, '🩺', ''],
  ['pieluchy', 'Pieluchy / Chusteczki nawilżane', 'Diapers / Wet wipes', 'personal', 1, 'opak.', 35.00, '👶', 'dla dziecka'],

  // === DLA ZWIERZĄT (pets) ===
  ['karma-psa', 'Karma dla psa', 'Dog food', 'pets', 1, 'opak.', 22.00, '🐶', 'sucha mokra'],
  ['karma-kota', 'Karma dla kota', 'Cat food', 'pets', 4, 'szt.', 12.00, '🐱', 'saszetki puszki sucha'],
  ['zwirek-kota', 'Żwirek dla kota', 'Cat litter', 'pets', 1, 'opak.', 20.00, '🐱', ''],
  ['przysmaki-zwierzat', 'Przysmaki dla zwierząt', 'Pet treats', 'pets', 1, 'opak.', 10.00, '🦴', ''],
  ['worki-odchody', 'Worki na psie odchody', 'Dog waste bags', 'pets', 1, 'opak.', 8.00, '🐶', ''],

  // === APTECZKA I INNE (other) ===
  ['plastry', 'Plastry opatrunkowe', 'Bandages / Plasters', 'other', 1, 'opak.', 8.00, '🩹', 'apteczka'],
  ['leki-przeciwbolowe', 'Leki przeciwbólowe', 'Painkillers', 'other', 1, 'opak.', 14.00, '💊', 'tabletki'],
  ['witaminy', 'Witaminy / Elektrolity', 'Vitamins / Electrolytes', 'other', 1, 'opak.', 18.00, '💊', 'witamina d c magnez'],
  ['kwiaty', 'Kwiaty cięte', 'Fresh flowers', 'other', 1, 'pęczek', 20.00, '💐', 'bukiet'],
  ['swieczki', 'Świeczki / Podgrzewacze', 'Candles / Tealights', 'other', 1, 'opak.', 10.00, '🕯️', ''],
];

export const CATALOG = RAW_PRODUCTS.map(([id, pl, en, category, defaultQty, defaultUnit, estPrice, icon, aliases]) => ({
  id,
  pl,
  en,
  category,
  defaultQty,
  defaultUnit,
  estPrice,
  icon,
  aliases: aliases || '',
  _search: normalizePolish(`${pl} ${en} ${aliases || ''}`),
}));

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));

// Pre-built Polish quick-start templates
export const TEMPLATES = [
  {
    id: 'tpl-weekly',
    pl: 'Podstawowe zakupy tygodniowe',
    en: 'Weekly Polish Essentials',
    icon: '🛒',
    items: ['chleb', 'maslo', 'mleko', 'jajka', 'ser-zolty', 'szynka', 'pomidory', 'ogorki-swieze', 'ziemniaki', 'cebula', 'jablka', 'banany', 'piers-z-kurczaka', 'woda-niegazowana', 'papier-toaletowy'],
  },
  {
    id: 'tpl-breakfast',
    pl: 'Śniadanie (klasyczne)',
    en: 'Classic Breakfast',
    icon: '🥐',
    items: ['bulki', 'maslo', 'jajka', 'twarog', 'szczypiorek', 'rzodkiewka', 'pomidory', 'ser-zolty', 'dzem', 'kawa-mielona', 'mleko'],
  },
  {
    id: 'tpl-rosol',
    pl: 'Rosół niedzielny',
    en: 'Sunday Broth (Rosół)',
    icon: '🍲',
    items: ['udka-z-kurczaka', 'wloszczyzna', 'cebula', 'natka-pietruszki', 'makaron-nitki', 'lisc-laurowy', 'pieprz', 'sol'],
  },
  {
    id: 'tpl-grill',
    pl: 'Grill ze znajomymi',
    en: 'BBQ / Grill Party',
    icon: '🔥',
    items: ['kielbasa', 'karkowka', 'chleb', 'musztarda', 'ketchup', 'ogorki-kiszone', 'papryka-czerwona', 'cukinia', 'cebula', 'piwo', 'woda-gazowana', 'reczniki-papierowe'],
  },
  {
    id: 'tpl-pasta',
    pl: 'Makaron po włosku',
    en: 'Italian Pasta Night',
    icon: '🍝',
    items: ['makaron-spaghetti', 'passata', 'mieso-mielone', 'czosnek', 'cebula', 'parmezan', 'bazylia', 'oliwa-z-oliwek'],
  },
];

/**
 * Strip Polish diacritics and lowercase for fast forgiving search.
 * e.g. "Żółty ser" -> "zolty ser", "Mąka" -> "maka"
 */
export function normalizePolish(str) {
  if (!str) return '';
  const map = {
    'ą': 'a', 'ć': 'c', 'ę': 'e', 'ł': 'l', 'ń': 'n', 'ó': 'o', 'ś': 's', 'ź': 'z', 'ż': 'z',
    'Ą': 'a', 'Ć': 'c', 'Ę': 'e', 'Ł': 'l', 'Ń': 'n', 'Ó': 'o', 'Ś': 's', 'Ź': 'z', 'Ż': 'z',
  };
  return str
    .toLowerCase()
    .replace(/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/g, ch => map[ch] || ch)
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Search Polish product reference catalog with diacritic-insensitive matching & smart scoring.
 */
export function searchCatalog(query, limit = 8, freqMap = {}) {
  const q = normalizePolish(query);
  if (!q) return [];
  const tokens = q.split(' ').filter(Boolean);
  const scored = [];

  for (const item of CATALOG) {
    const plNorm = normalizePolish(item.pl);
    const enNorm = normalizePolish(item.en);
    let score = 0;

    if (plNorm === q || enNorm === q) {
      score = 100;
    } else if (plNorm.startsWith(q) || enNorm.startsWith(q)) {
      score = 80;
    } else if (tokens.every(t => item._search.includes(t))) {
      score = plNorm.includes(q) ? 60 : 40;
    }

    if (score > 0) {
      const freqBoost = Math.min((freqMap[item.id] || 0) * 3, 25);
      scored.push({ item, score: score + freqBoost });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.item.pl.localeCompare(b.item.pl, 'pl'));
  return scored.slice(0, limit).map(s => s.item);
}

/**
 * Find best catalog match for a raw product name (for auto-categorizing typed or pasted items).
 */
export function matchCatalogProduct(name) {
  const q = normalizePolish(name);
  if (!q) return null;

  // 1. Exact or prefix match
  const exact = CATALOG.find(p => normalizePolish(p.pl) === q || normalizePolish(p.en) === q);
  if (exact) return exact;

  // 2. Best search match if strong
  const results = searchCatalog(q, 1);
  if (results.length > 0) {
    const best = results[0];
    const plNorm = normalizePolish(best.pl);
    const enNorm = normalizePolish(best.en);
    if (plNorm.includes(q) || q.includes(plNorm) || enNorm.includes(q) || q.includes(enNorm) || best._search.includes(q)) {
      return best;
    }
  }

  // 3. Keyword fallback by category
  return null;
}

/**
 * Natural Language Input Parser for Polish & English shopping lines.
 * Supports:
 * - "2 kg ziemniaki"
 * - "ser żółty 200g"
 * - "mleko x2"
 * - "3 bułki 4.50zł"
 * - "2x jogurt naturalny"
 * - "1,5 l woda niegazowana"
 */
export function parseNaturalInput(raw) {
  let text = raw.trim();
  if (!text) return null;

  let qty = null;
  let unit = null;
  let price = null;

  // Extract price e.g. "12zł", "12.50 zł", "12,50zl", "12pln"
  const priceRegex = /(?:^|\s)(\d+(?:[.,]\d{1,2})?)\s*(?:zł|zl|pln)\b/i;
  const priceMatch = text.match(priceRegex);
  if (priceMatch) {
    price = parseFloat(priceMatch[1].replace(',', '.'));
    text = text.replace(priceMatch[0], ' ').trim();
  }

  // Known unit tokens
  const unitPattern = '(kg|g|dag|dkg|l|ml|szt\\.?|opak\\.?|pęczek|peczek|bochenek|kostka|kostki|słoik|sloik|puszka|puszki|but\\.?|plaster|plastry|pcs|pack)';

  // Pattern A: Leading quantity + optional unit: "2 kg ziemniaki", "2x mleko", "3 bułki"
  const leadRegex = new RegExp(`^(\\d+(?:[.,]\\d+)?)\\s*(?:x\\s*|${unitPattern}\\s+)?(.+)$`, 'i');
  // Pattern B: Trailing quantity + optional unit: "ziemniaki 2 kg", "mleko x2", "ser 200g"
  const trailRegex = new RegExp(`^(.+?)\\s+(?:x\\s*(\\d+(?:[.,]\\d+)?)|(\\d+(?:[.,]\\d+)?)\\s*${unitPattern}?)$`, 'i');

  const leadMatch = text.match(leadRegex);
  if (leadMatch && leadMatch[1]) {
    qty = parseFloat(leadMatch[1].replace(',', '.'));
    unit = normalizeUnit(leadMatch[2]);
    text = leadMatch[3].trim();
  } else {
    const trailMatch = text.match(trailRegex);
    if (trailMatch) {
      text = trailMatch[1].trim();
      qty = parseFloat((trailMatch[2] || trailMatch[3]).replace(',', '.'));
      unit = normalizeUnit(trailMatch[4]);
    }
  }

  // Clean up leading punctuation or bullet characters (for pasted recipes)
  text = text.replace(/^[-•*·\d.)]+\s*/, '').trim();
  if (!text) return null;

  const catalogMatch = matchCatalogProduct(text);

  return {
    name: capitalizeFirst(text),
    catalogId: catalogMatch ? catalogMatch.id : null,
    category: catalogMatch ? catalogMatch.category : guessCategoryFromKeywords(text),
    qty: qty ?? (catalogMatch ? catalogMatch.defaultQty : 1),
    unit: unit ?? (catalogMatch ? catalogMatch.defaultUnit : 'szt.'),
    price: price ?? (catalogMatch ? catalogMatch.estPrice : 0),
    icon: catalogMatch ? catalogMatch.icon : (CATEGORY_MAP[guessCategoryFromKeywords(text)]?.icon || '📦'),
  };
}

function normalizeUnit(rawUnit) {
  if (!rawUnit) return null;
  const u = normalizePolish(rawUnit).replace(/\.$/, '');
  const map = {
    'kg': 'kg', 'g': 'g', 'dag': 'dag', 'dkg': 'dag',
    'l': 'l', 'ml': 'ml',
    'szt': 'szt.', 'pcs': 'szt.',
    'opak': 'opak.', 'pack': 'opak.',
    'peczek': 'pęczek', 'bochenek': 'bochenek',
    'kostka': 'kostka', 'kostki': 'kostka',
    'sloik': 'słoik', 'puszka': 'puszka', 'puszki': 'puszka',
    'but': 'but.', 'plaster': 'plaster', 'plastry': 'plaster',
  };
  return map[u] || null;
}

function capitalizeFirst(s) {
  if (!s) return s;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function guessCategoryFromKeywords(text) {
  const n = normalizePolish(text);
  const rules = [
    ['produce', /(warzyw|owoc|salat|pomidor|ogor|jablk|banan|ziemni|cebul|czosn|marchew|papryk|kapust|grzyb|ziol|cytryn|borowk|truskaw)/],
    ['bakery', /(chleb|bulk|bagiet|rogal|paczek|ciasto|tortill|pieczyw)/],
    ['dairy', /(ser|mlek|masl|jaj|jogurt|smietan|kefir|twarog|mozzarell|feta|nabial)/],
    ['meat', /(mies|kurczak|schab|szynk|kielbas|parowk|boczek|wolow|wieprz|indyk|wedlin|kabanos|salami)/],
    ['fish', /(ryb|losos|dorsz|sledz|tunczyk|makrel|krewetk|pstrag)/],
    ['pantry', /(mak|cukier|sol|ryz|kasz|makaron|platk|orzech|migdal|pestk|proszek do piecz)/],
    ['spices', /(olej|oliw|ocet|ketchup|majonez|musztard|sos|pieprz|przypraw|passat|koncentrat|pesto|bulion)/],
    ['canned', /(puszk|sloik|dzem|miod|konfitur|fasol|kukurydz|groszek|ciecierzyc|oliwk)/],
    ['frozen', /(mroz|pierog|frytk|pizz|lody|hummus|tofu)/],
    ['beverages', /(wod|sok|herbat|kaw|napoj|piw|win|lemoniad|cola)/],
    ['snacks', /(czekolad|ciastk|wafel|baton|chips|paluszk|zelk|cukierk|popcorn|slodycz)/],
    ['household', /(papier|recznik|plyn|proszek|kapsulk|tabletk|worki|gabk|foli|bateri|zarowk|zmywar|prani)/],
    ['personal', /(mydl|szampon|past|szczoteczk|dezodorant|krem|zel pod|maszynk|podpask|pieluch|kosmetyk)/],
    ['pets', /(karm|zwirek|pies|kot|zwierz)/],
  ];
  for (const [cat, regex] of rules) {
    if (regex.test(n)) return cat;
  }
  return 'other';
}
