import type { Catalog, Choice, Localized } from '../catalog';
import publishedDecisions from './commercial-decisions.json' with { type: 'json' };

type Approval = { status: 'verified'; variants: [Choice, ...Choice[]]; extras?: Choice[] }
  | { status: 'unavailable' };
type Entry = [id: string, fr: string, ar: string, en: string];
type Group = { id: string; name: Localized; items: Entry[] };

// Provisional transcription. Source prices and conflict evidence stay in the internal CSV.
const groups: Group[] = [
  {
    id: "bubble-waffles",
    name: { fr: "Bubble Waffles", ar: "وافل الفقاعات", en: "Bubble Waffles" },
    items: [
      ["bubble-waffles-pistache-kunafa", "Pistache Kunafa", "فستق وكنافة", "Pistachio Kunafa"],
      ["bubble-waffles-lotus", "Lotus", "لوتس", "Lotus"],
      ["bubble-waffles-fruity", "Fruity", "فروتي", "Fruity"],
      ["bubble-waffles-oreo", "Oreo", "أوريو", "Oreo"],
    ],
  },
  {
    id: "dubai-chocolate-cups",
    name: { fr: "Dubai Chocolate Cups", ar: "أكواب شوكولاتة دبي", en: "Dubai Chocolate Cups" },
    items: [
      ["dubai-chocolate-cups-fresh-berry-belgian-chocolate-rice-crispy", "Fraise ou framboise fraîche, chocolat belge, Rice Crispy", "فراولة أو توت العليق طازج، شوكولاتة بلجيكية، رايس كريسبي", "Fresh strawberry or raspberry, Belgian chocolate, Rice Crispy"],
      ["dubai-chocolate-cups-kinder-bueno-rice-crispy", "Kinder Bueno Rice Crispy", "كيندر بوينو رايس كريسبي", "Kinder Bueno Rice Crispy"],
      ["dubai-chocolate-cups-pistache-chocolate-rice-crispy-a", "Pistache Chocolate Rice Crispy", "فستق وشوكولاتة رايس كريسبي", "Pistachio Chocolate Rice Crispy"],
      ["dubai-chocolate-cups-pistache-chocolate-rice-crispy-b", "Pistache Chocolate Rice Crispy", "فستق وشوكولاتة رايس كريسبي", "Pistachio Chocolate Rice Crispy"],
    ],
  },
  {
    id: "crepes-sucrees",
    name: { fr: "Crêpes sucrées", ar: "كريب حلو", en: "Sweet Crêpes" },
    items: [
      ["crepes-sucrees-brownie-glace-vanille", "Brownie glace vanille", "براوني مع آيس كريم الفانيليا", "Brownie with vanilla ice cream"],
      ["crepes-sucrees-ferrero-rocher-blanc", "Ferrero Rocher blanc", "فيريرو روشيه أبيض", "White Ferrero Rocher"],
      ["crepes-sucrees-brownie", "Brownie", "براوني", "Brownie"],
      ["crepes-sucrees-trio-chocolat", "Trio chocolat", "ثلاثي الشوكولاتة", "Chocolate Trio"],
      ["crepes-sucrees-oreo-glace-roulee", "Oreo glace roulée", "أوريو مع آيس كريم ملفوف", "Oreo with rolled ice cream"],
      ["crepes-sucrees-lotus", "Lotus", "لوتس", "Lotus"],
      ["crepes-sucrees-fruity", "Fruity", "فروتي", "Fruity"],
      ["crepes-sucrees-kinder-bueno", "Kinder Bueno", "كيندر بوينو", "Kinder Bueno"],
      ["crepes-sucrees-creme-cheese-fruits-rouges", "Crème cheese fruits rouges", "جبنة كريمية وفواكه حمراء", "Cream cheese and red berries"],
      ["crepes-sucrees-berries", "Berries", "بيريز", "Berries"],
      ["crepes-sucrees-kunafa-pistache", "Kunafa pistache", "كنافة بالفستق", "Pistachio Kunafa"],
      ["crepes-sucrees-pistache-framboise", "Pistache framboise", "فستق وتوت العليق", "Pistachio and raspberry"],
      ["crepes-sucrees-nature", "Nature", "سادة", "Plain"],
      ["crepes-sucrees-nutella", "Nutella", "نوتيلا", "Nutella"],
      ["crepes-sucrees-sushi-crepe", "Sushi crêpe", "سوشي كريب", "Sushi crêpe"],
      ["crepes-sucrees-nutella-banane", "Nutella banane", "نوتيلا وموز", "Nutella and banana"],
    ],
  },
  {
    id: "pancakes",
    name: { fr: "Pancakes", ar: "بان كيك", en: "Pancakes" },
    items: [
      ["pancakes-pistache-kunafa", "Pistache Kunafa", "فستق وكنافة", "Pistachio Kunafa"],
      ["pancakes-brownie", "Brownie", "براوني", "Brownie"],
      ["pancakes-lotus", "Lotus", "لوتس", "Lotus"],
      ["pancakes-fruity", "Fruity", "فروتي", "Fruity"],
    ],
  },
  {
    id: "crepes-salees",
    name: { fr: "Crêpes salées", ar: "كريب مالح", en: "Savory Crêpes" },
    items: [
      ["crepes-salees-quatre-fromages", "4 fromages", "أربعة أنواع من الجبن", "Four Cheese"],
      ["crepes-salees-jambon-oeuf-fromage", "Jambon œuf fromage", "جامبون وبيض وجبن", "Ham, egg and cheese"],
      ["crepes-salees-poulet-fromage-champignons", "Poulet fromage champignons", "دجاج وجبن وفطر", "Chicken, cheese and mushrooms"],
      ["crepes-salees-norvegienne-saumon-poireaux", "Norvégienne saumon poireaux", "نرويجي بالسلمون والكراث", "Norwegian-style salmon and leeks"],
      ["crepes-salees-bolognaise-champignons-mozzarella", "Bolognaise champignons mozzarella", "بولونيز بالفطر والموزاريلا", "Bolognese, mushrooms and mozzarella"],
      ["crepes-salees-italienne-creme-cheese-ricotta-parmesan", "Italienne crème cheese ricotta parmesan", "إيطالي بالجبنة الكريمية والريكوتا والبارميزان", "Italian-style cream cheese, ricotta and Parmesan"],
      ["crepes-salees-gambas-pesto-fromage", "Gambas pesto fromage", "روبيان وبيستو وجبن", "Prawns, pesto and cheese"],
      ["crepes-salees-tagliatelle-fruits-de-mer", "Tagliatelle fruits de mer", "تالياتيلي بالمأكولات البحرية", "Seafood tagliatelle"],
      ["crepes-salees-pepperoni-fromage", "Pepperoni fromage", "بيبروني وجبن", "Pepperoni and cheese"],
      ["crepes-salees-chawarma", "Chawarma", "شاورما", "Shawarma"],
    ],
  },
  {
    id: "churros",
    name: { fr: "Churros", ar: "تشوروز", en: "Churros" },
    items: [
      ["churros-pistache-fraise-ou-framboise", "Pistache fraise ou framboise", "فستق وفراولة أو توت العليق", "Pistachio and strawberry or raspberry"],
      ["churros-banane-lotus", "Banane Lotus", "موز ولوتس", "Banana and Lotus"],
      ["churros-choco-banane", "Choco banane", "شوكولاتة وموز", "Chocolate and banana"],
      ["churros-glace", "Glace", "آيس كريم", "Ice cream"],
      ["churros-original", "Original", "أصلي", "Original"],
      ["churros-espagnol", "Espagnol", "إسباني", "Spanish-style"],
    ],
  },
  {
    id: "box-panda",
    name: { fr: "Box Panda", ar: "بوكس باندا", en: "Panda Boxes" },
    items: [
      ["box-panda-couple", "Box Couple — 2 personnes", "بوكس للثنائي — لشخصين", "Couple Box — 2 people"],
      ["box-panda-familiale", "Box Familiale — 5 personnes", "بوكس عائلي — لـ5 أشخاص", "Family Box — 5 people"],
    ],
  },
  {
    id: "brunch",
    name: { fr: "Brunch", ar: "برانش", en: "Brunch" },
    items: [
      ["brunch-dejeuner-express-plus", "Déjeuner Express Plus", "ديجونيه إكسبريس بلس", "Déjeuner Express Plus"],
      ["brunch-english-breakfast", "English Breakfast", "فطور إنجليزي", "English Breakfast"],
      ["brunch-istanbul", "Istanbul", "إسطنبول", "Istanbul"],
      ["brunch-americain-pancakes", "Américain Pancakes", "بان كيك أمريكي", "American Pancakes"],
      ["brunch-smoothie-bowl", "Smoothie Bowl", "سموذي بول", "Smoothie Bowl"],
      ["brunch-panda-breakfast", "Panda Breakfast", "فطور باندا", "Panda Breakfast"],
      ["brunch-marocain", "Marocain", "مغربي", "Moroccan"],
      ["brunch-brazilian-breakfast", "Brazilian Breakfast", "فطور برازيلي", "Brazilian Breakfast"],
      ["brunch-norwegian-breakfast", "Norwegian Breakfast", "فطور نرويجي", "Norwegian Breakfast"],
      ["brunch-menu-enfant", "Menu Enfant", "وجبة الأطفال", "Kids’ menu"],
      ["brunch-come-parfum-espagne", "Come parfum d'Espagne", "كوم بارفان ديسباني", "Come parfum d’Espagne"],
    ],
  },
  {
    id: "cocktails",
    name: { fr: "Cocktails", ar: "كوكتيلات", en: "Cocktails" },
    items: [
      ["cocktails-virgin", "Virgin", "فيرجن", "Virgin"],
      ["cocktails-mojito-vip", "Mojito VIP", "موهيتو في آي بي", "Mojito VIP"],
      ["cocktails-pina-colada", "Pina Colada", "بينا كولادا", "Pina Colada"],
      ["cocktails-blue-pina", "Blue Pina", "بلو بينا", "Blue Pina"],
      ["cocktails-bora-bora", "Bora Bora", "بورا بورا", "Bora Bora"],
      ["cocktails-rainbow", "Rainbow", "رينبو", "Rainbow"],
      ["cocktails-sangria", "Sangria", "سانغريا", "Sangria"],
    ],
  },
  {
    id: "smoothies",
    name: { fr: "Smoothies", ar: "سموذي", en: "Smoothies" },
    items: [
      ["smoothies-kidney-detox", "Kidney Detox", "كيدني ديتوكس", "Kidney Detox"],
      ["smoothies-sportif-passion", "Sportif Passion", "سبورتيف باسيون", "Sportif Passion"],
      ["smoothies-rose-paradis", "Rose Paradis", "روز بارادي", "Rose Paradis"],
      ["smoothies-healthy-panda", "Healthy Panda", "هيلثي باندا", "Healthy Panda"],
      ["smoothies-vitamine", "Vitamine", "فيتامين", "Vitamine"],
    ],
  },
  {
    id: "milkshakes",
    name: { fr: "Milkshakes", ar: "ميلك شيك", en: "Milkshakes" },
    items: [
      ["milkshakes-kinder-bueno", "Kinder Bueno", "كيندر بوينو", "Kinder Bueno"],
      ["milkshakes-milka-chocolat", "Milka chocolat", "شوكولاتة ميلكا", "Milka chocolate"],
      ["milkshakes-caramel-beurre-sale", "Caramel beurre salé", "كراميل بالزبدة المملحة", "Salted butter caramel"],
      ["milkshakes-brownies", "Brownies", "براونيز", "Brownies"],
      ["milkshakes-salted-caramel-pretzel", "Salted Caramel Pretzel", "بريتزل بالكراميل المملح", "Salted Caramel Pretzel"],
      ["milkshakes-bubble-shake-panda", "Bubble Shake Panda", "بابل شيك باندا", "Bubble Shake Panda"],
    ],
  },
  {
    id: "jus",
    name: { fr: "Jus", ar: "عصائر", en: "Juices" },
    items: [
      ["jus-orange", "Orange", "برتقال", "Orange"],
      ["jus-citron", "Citron", "ليمون", "Lemon"],
      ["jus-carotte", "Carotte", "جزر", "Carrot"],
      ["jus-fraise", "Fraise", "فراولة", "Strawberry"],
      ["jus-pomme", "Pomme", "تفاح", "Apple"],
      ["jus-banane", "Banane", "موز", "Banana"],
      ["jus-avocat", "Avocat", "أفوكادو", "Avocado"],
      ["jus-mix-fruits-base-orange", "Mix fruits base orange", "مزيج فواكه بقاعدة البرتقال", "Mixed fruit with an orange base"],
      ["jus-peche", "Pêche", "خوخ", "Peach"],
      ["jus-ananas", "Ananas", "أناناس", "Pineapple"],
    ],
  },
  {
    id: "cafes",
    name: { fr: "Cafés", ar: "قهوة", en: "Coffee" },
    items: [
      ["cafes-espresso", "Espresso", "إسبريسو", "Espresso"],
      ["cafes-americano", "Americano", "أمريكانو", "Americano"],
      ["cafes-double-espresso", "Double espresso", "إسبريسو مزدوج", "Double espresso"],
      ["cafes-cafe-separe", "Café séparé", "قهوة منفصلة", "Café séparé"],
      ["cafes-cafe-latte", "Café latte", "كافيه لاتيه", "Café latte"],
      ["cafes-latte-macchiato", "Latte macchiato", "لاتيه ماكياتو", "Latte macchiato"],
      ["cafes-cappuccino", "Cappuccino", "كابتشينو", "Cappuccino"],
      ["cafes-cappuccino-viennois", "Cappuccino viennois", "كابتشينو فيينا", "Viennese cappuccino"],
      ["cafes-chocolat-chaud-viennois", "Chocolat chaud viennois", "شوكولاتة ساخنة على طريقة فيينا", "Viennese hot chocolate"],
      ["cafes-mocaccino", "Mocaccino", "موكاتشينو", "Mocaccino"],
      ["cafes-affogato", "Affogato", "أفوغاتو", "Affogato"],
      ["cafes-lotus-biscuit-latte", "Lotus biscuit latte", "لاتيه ببسكويت لوتس", "Lotus biscuit latte"],
      ["cafes-orientale-latte", "Orientale latte", "لاتيه شرقي", "Oriental latte"],
      ["cafes-capsule", "Capsule", "كبسولة", "Capsule"],
      ["cafes-ice-coffee-glace", "Ice coffee glace", "آيس كوفي غلاس", "Ice coffee glace"],
    ],
  },
  {
    id: "thes",
    name: { fr: "Thés", ar: "شاي", en: "Tea" },
    items: [
      ["thes-the-vert", "Thé vert", "شاي أخضر", "Green tea"],
      ["thes-the-noir", "Thé noir", "شاي أسود", "Black tea"],
      ["thes-verveine", "Verveine", "لويزة", "Verbena"],
      ["thes-masala-chai", "Masala Chai", "ماسالا تشاي", "Masala Chai"],
      ["thes-the-vert-mojito", "Thé vert Mojito", "شاي أخضر موهيتو", "Mojito green tea"],
      ["thes-the-fruits-rouges", "Thé fruits rouges", "شاي بالفواكه الحمراء", "Red berry tea"],
      ["thes-pacific-sun", "Pacific Sun", "باسيفيك صن", "Pacific Sun"],
      ["thes-bubble-tea", "Bubble Tea", "بابل تي", "Bubble Tea"],
      ["thes-ice-tea", "Ice Tea", "شاي مثلج", "Iced tea"],
    ],
  },
  {
    id: "sodas-et-eaux",
    name: { fr: "Sodas et eaux", ar: "مشروبات غازية ومياه", en: "Soft Drinks and Water" },
    items: [
      ["sodas-et-eaux-coca-cola", "Coca-Cola", "كوكا كولا", "Coca-Cola"],
      ["sodas-et-eaux-hawai", "Hawaï", "هاواي", "Hawaï"],
      ["sodas-et-eaux-poms", "Pom's", "بومز", "Pom's"],
      ["sodas-et-eaux-sprite", "Sprite", "سبرايت", "Sprite"],
      ["sodas-et-eaux-fanta-citron", "Fanta citron", "فانتا ليمون", "Fanta Lemon"],
      ["sodas-et-eaux-fanta-orange", "Fanta orange", "فانتا برتقال", "Fanta Orange"],
      ["sodas-et-eaux-schweppes-citron", "Schweppes citron", "شويبس ليمون", "Schweppes Lemon"],
      ["sodas-et-eaux-schweppes-tonic", "Schweppes tonic", "شويبس تونيك", "Schweppes Tonic"],
      ["sodas-et-eaux-orangina", "Orangina", "أورانجينا", "Orangina"],
      ["sodas-et-eaux-red-bull", "Red Bull", "ريد بول", "Red Bull"],
      ["sodas-et-eaux-oulmes-050-l", "Oulmès 0,5 L", "أولماس 0.5 لتر", "Oulmès 0.5 L"],
      ["sodas-et-eaux-eau-minerale-050-l", "Eau minérale 0,5 L", "مياه معدنية 0.5 لتر", "Mineral water 0.5 L"],
      ["sodas-et-eaux-eau-minerale-33-cl", "Eau minérale 33 cl", "مياه معدنية 33 سل", "Mineral water 33 cl"],
    ],
  },
];

export const provisionalCatalog: Catalog = {
  categories: groups.map(({ id, name }) => ({ id, name })),
  products: groups.flatMap(group => group.items.map(([id, fr, ar, en]) => ({
    id, categoryId: group.id, name: { fr, ar, en },
    status: 'pending', variants: [],
  }))),
};

// This derivative contains only explicitly published commercial fields.
const decisions: Partial<Record<string, Approval>> = publishedDecisions;
export const catalog: Catalog = {
  categories: provisionalCatalog.categories,
  products: provisionalCatalog.products.map(product => {
    const decision = decisions[product.id];
    return decision ? { ...product, ...decision } : product;
  }),
};
