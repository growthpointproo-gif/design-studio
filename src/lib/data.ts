export type Rarity = "common" | "uncommon" | "rare" | "epic" | "legendary";
export type TaskCategory =
  | "eco"
  | "elderly"
  | "children"
  | "animals"
  | "culture"
  | "emergency"
  | "education"
  | "health";

export type StatusTier =
  | "jooker"
  | "baatyr"
  | "tarlan"
  | "specialist"
  | "master"
  | "legend"
  | "semetey"
  | "seytek"
  | "manas";

export interface Task {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  location: string;
  region: string;
  distanceKm: number;
  duration: string;
  reward: number;
  urgency: "normal" | "hot" | "critical";
  difficulty: 1 | 2 | 3 | 4 | 5;
  participants: number;
  maxParticipants: number;
  organizer: string;
  deadline: string;
  // lat/lng on a relative 0–100 coordinate grid used by our SVG map
  x: number;
  y: number;
  tags: string[];
}

export interface Guild {
  id: string;
  name: string;
  motto: string;
  members: number;
  rank: number;
  region: string;
  focus: TaskCategory[];
  totalToktogul: number;
  leader: string;
  level: number;
  open: boolean;
}

export interface StatusInfo {
  tier: StatusTier;
  name: string;
  kg: string;
  stars: number;
  color: string;
  glow: string;
  description: string;
  required: number;
  quote: string;
  unlocked: boolean;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  rarity: Rarity;
}

export interface CurrentUser {
  id: string;
  name: string;
  handle: string;
  city: string;
  status: StatusTier;
  statusName: string;
  statusKg: string;
  toktogul: number;
  hoursTotal: number;
  peopleHelped: number;
  tasksDone: number;
  guild?: string;
  guildRank?: string;
  levelProgress: number;
  levelNext: number;
  rankNational: number;
  rankCity: number;
  streakDays: number;
  archetype: "warrior" | "sage" | "builder" | "healer";
  unlockedStatuses: StatusTier[];
}

export const CURRENT_USER: CurrentUser = {
  id: "u_0001",
  name: "Айбек Куванычбек",
  handle: "@aibek_baatyr",
  city: "Бишкек",
  status: "baatyr",
  statusName: "Баатыр",
  statusKg: "Герой клана",
  toktogul: 2840,
  hoursTotal: 146,
  peopleHelped: 72,
  tasksDone: 28,
  guild: "Ала-Тоо Арбактары",
  guildRank: "Правая рука лидера",
  levelProgress: 2840,
  levelNext: 4500,
  rankNational: 214,
  rankCity: 42,
  streakDays: 17,
  archetype: "warrior",
  unlockedStatuses: ["jooker", "baatyr"],
};

export const STATUS_LADDER: StatusInfo[] = [
  {
    tier: "jooker",
    name: "Жоокер",
    kg: "Начинающий воин",
    stars: 0,
    color: "#6B8DD6",
    glow: "rgba(107,141,214,0.35)",
    description: "Первый шаг на пути. Учишься, слушаешь, помогаешь рядом.",
    required: 0,
    quote: "Каждый легендарный батыр начинал с одного шага.",
    unlocked: true,
  },
  {
    tier: "baatyr",
    name: "Баатыр",
    kg: "Герой",
    stars: 1,
    color: "#D4A574",
    glow: "rgba(212,165,116,0.45)",
    description: "Твоё имя знают соседи. Духи предков касаются плеча.",
    required: 1000,
    quote: "Добро, сделанное рядом, делает тебя Батыром.",
    unlocked: true,
  },
  {
    tier: "tarlan",
    name: "Тарлан",
    kg: "Витязь в седле",
    stars: 2,
    color: "#C084FC",
    glow: "rgba(192,132,252,0.45)",
    description: "Ты ведёшь за собой. Копьё поднято — справедливость рядом.",
    required: 4500,
    quote: "Ты больше не один — за тобой следуют другие.",
    unlocked: false,
  },
  {
    tier: "specialist",
    name: "Специалист",
    kg: "Мастер ремесла",
    stars: 3,
    color: "#3AA4C9",
    glow: "rgba(58,164,201,0.45)",
    description: "Ты выбрал стезю — эко, старшие, дети, культура или другое.",
    required: 12000,
    quote: "Путь сужается, но становится глубже.",
    unlocked: false,
  },
  {
    tier: "master",
    name: "Мастер",
    kg: "Хранитель знаний",
    stars: 4,
    color: "#10B981",
    glow: "rgba(16,185,129,0.45)",
    description: "Ты обучаешь других. Твоё слово — огонь, закалённый делом.",
    required: 30000,
    quote: "Учитель рождается, когда делится всем.",
    unlocked: false,
  },
  {
    tier: "legend",
    name: "Легенда",
    kg: "Эпический герой",
    stars: 5,
    color: "#F0C787",
    glow: "rgba(240,199,135,0.55)",
    description: "Твою историю рассказывают у костра. Аура вокруг видна всем.",
    required: 75000,
    quote: "Легенды не живут. Они отражают свет на других.",
    unlocked: false,
  },
  {
    tier: "semetey",
    name: "Семетей",
    kg: "Сын Манаса",
    stars: 6,
    color: "#C084FC",
    glow: "rgba(192,132,252,0.65)",
    description: "Один из трёх. Дух молодого героя — посох света в руке.",
    required: 180000,
    quote: "Три сияния над страной. Ты — одно из них.",
    unlocked: false,
  },
  {
    tier: "seytek",
    name: "Сейтек",
    kg: "Хранитель миров",
    stars: 7,
    color: "#E06868",
    glow: "rgba(224,104,104,0.65)",
    description: "Один из двух. 40 батыров следуют за твоей тенью.",
    required: 400000,
    quote: "Северное сияние окружает твой путь.",
    unlocked: false,
  },
  {
    tier: "manas",
    name: "МАНАС",
    kg: "Великодушный",
    stars: 8,
    color: "#FFD700",
    glow: "rgba(255,215,0,0.85)",
    description: "Один на всю страну. Ты — живой символ Кыргызстана.",
    required: 1000000,
    quote: "Не живут Манасы. Живёт то, что они оставили после себя.",
    unlocked: false,
  },
];

export const CATEGORIES: {
  id: TaskCategory;
  name: string;
  icon: string;
  color: string;
}[] = [
  { id: "eco", name: "Эко", icon: "🌿", color: "#10B981" },
  { id: "elderly", name: "Аксакалы", icon: "🏺", color: "#D4A574" },
  { id: "children", name: "Дети", icon: "🪁", color: "#5BD0F0" },
  { id: "animals", name: "Животные", icon: "🐎", color: "#E06868" },
  { id: "culture", name: "Культура", icon: "🎭", color: "#C084FC" },
  { id: "emergency", name: "Срочная", icon: "⚡", color: "#FF5252" },
  { id: "education", name: "Образование", icon: "📚", color: "#3AA4C9" },
  { id: "health", name: "Здоровье", icon: "💠", color: "#F0C787" },
];

export const TASKS: Task[] = [
  {
    id: "t_001",
    title: "Субботник в парке Ататюрка",
    description:
      "Уборка мусора вдоль аллеи, посадка молодых саженцев карагача. Возьми перчатки — всё остальное выдаст бригадир.",
    category: "eco",
    location: "парк Ататюрка",
    region: "Бишкек",
    distanceKm: 1.4,
    duration: "3 часа",
    reward: 320,
    urgency: "hot",
    difficulty: 2,
    participants: 14,
    maxParticipants: 30,
    organizer: "Ала-Тоо Арбактары",
    deadline: "Сегодня · 15:00",
    x: 42,
    y: 58,
    tags: ["группа", "открытый воздух", "саженцы"],
  },
  {
    id: "t_002",
    title: "Помощь аксакалу с дровами",
    description:
      "Апа Калыйпа живёт одна, нужно перенести и уложить дрова на зиму, прибрать двор.",
    category: "elderly",
    location: "ул. Жибек-Жолу 142",
    region: "Бишкек",
    distanceKm: 2.1,
    duration: "2 часа",
    reward: 260,
    urgency: "normal",
    difficulty: 2,
    participants: 1,
    maxParticipants: 3,
    organizer: "Муниципалитет",
    deadline: "Завтра · 10:00",
    x: 46,
    y: 54,
    tags: ["один", "физический труд"],
  },
  {
    id: "t_003",
    title: "Мастер-класс по комузу для детей",
    description:
      "Проведи 1.5 часа с ребятами из детского дома — покажи пару нот на комузе. Инструменты предоставим.",
    category: "children",
    location: "Детский дом №3",
    region: "Бишкек",
    distanceKm: 5.2,
    duration: "1.5 часа",
    reward: 380,
    urgency: "normal",
    difficulty: 3,
    participants: 2,
    maxParticipants: 4,
    organizer: "Фонд Айтматов",
    deadline: "Сб · 14:00",
    x: 38,
    y: 62,
    tags: ["культура", "дети", "музыка"],
  },
  {
    id: "t_004",
    title: "Спасение собак на Орто-Сай",
    description:
      "Приют переполнен. Нужны руки: кормление, прогулка, фотосессия для соцсетей.",
    category: "animals",
    location: "Приют «Манжи»",
    region: "Бишкек",
    distanceKm: 8.7,
    duration: "4 часа",
    reward: 450,
    urgency: "hot",
    difficulty: 2,
    participants: 6,
    maxParticipants: 10,
    organizer: "Манжи Dogs",
    deadline: "Вс · 09:00",
    x: 62,
    y: 66,
    tags: ["животные", "соцсети"],
  },
  {
    id: "t_005",
    title: "Реставрация петроглифов на Иссык-Куле",
    description:
      "Экспедиция по восстановлению петроглифов. Дорога, проживание — включено. Нужен физический уровень средний.",
    category: "culture",
    location: "с. Чолпон-Ата",
    region: "Иссык-Куль",
    distanceKm: 256,
    duration: "3 дня",
    reward: 2600,
    urgency: "normal",
    difficulty: 4,
    participants: 12,
    maxParticipants: 20,
    organizer: "НИИ Культурного наследия",
    deadline: "След. неделя",
    x: 78,
    y: 44,
    tags: ["экспедиция", "история", "группа"],
  },
  {
    id: "t_006",
    title: "Срочно: паводок в Нарыне",
    description:
      "Дом семьи из 6 человек затоплен. Нужны руки для разгрузки вещей и временного жилья.",
    category: "emergency",
    location: "с. Кочкор",
    region: "Нарын",
    distanceKm: 190,
    duration: "12 часов",
    reward: 1800,
    urgency: "critical",
    difficulty: 5,
    participants: 8,
    maxParticipants: 15,
    organizer: "МЧС КР",
    deadline: "Сейчас",
    x: 68,
    y: 72,
    tags: ["критично", "выезд", "группа"],
  },
  {
    id: "t_007",
    title: "Онлайн-репетитор по математике",
    description:
      "Школьники из села Арстанбап готовятся к ОРТ. Нужны 2 часа математики в Zoom.",
    category: "education",
    location: "Онлайн",
    region: "Джалал-Абад",
    distanceKm: 0,
    duration: "2 часа",
    reward: 280,
    urgency: "normal",
    difficulty: 3,
    participants: 1,
    maxParticipants: 3,
    organizer: "EduKG",
    deadline: "Чт · 19:00",
    x: 22,
    y: 72,
    tags: ["онлайн", "образование"],
  },
  {
    id: "t_008",
    title: "Донорство крови — центр Бишкек",
    description:
      "Крови не хватает после сезонных аварий. Приди, сдай 450 мл, получи +500 Токтогул и печеньки.",
    category: "health",
    location: "Центр переливания, Анкара 17",
    region: "Бишкек",
    distanceKm: 3.5,
    duration: "1 час",
    reward: 500,
    urgency: "hot",
    difficulty: 2,
    participants: 34,
    maxParticipants: 60,
    organizer: "Минздрав КР",
    deadline: "Пн · 11:00",
    x: 50,
    y: 56,
    tags: ["здоровье", "один"],
  },
  {
    id: "t_009",
    title: "Сбор книг для сельской библиотеки",
    description:
      "Собираем фонд для библиотеки в с. Сары-Моголь (7 класс+). Приноси или организуй пункт сбора.",
    category: "education",
    location: "с. Сары-Моголь",
    region: "Ош",
    distanceKm: 420,
    duration: "1 неделя",
    reward: 650,
    urgency: "normal",
    difficulty: 2,
    participants: 22,
    maxParticipants: 50,
    organizer: "Фонд Айтматов",
    deadline: "30 дней",
    x: 14,
    y: 82,
    tags: ["книги", "сбор"],
  },
  {
    id: "t_010",
    title: "Очистка берега Ысык-Көл",
    description:
      "После туристического сезона нужны руки — пляжи завалены пластиком. Автобус из Бишкека — бесплатный.",
    category: "eco",
    location: "Бостери",
    region: "Иссык-Куль",
    distanceKm: 265,
    duration: "1 день",
    reward: 900,
    urgency: "hot",
    difficulty: 3,
    participants: 45,
    maxParticipants: 80,
    organizer: "Save Issyk-Kul",
    deadline: "Сб · 07:00",
    x: 82,
    y: 42,
    tags: ["выезд", "экология"],
  },
  {
    id: "t_011",
    title: "Организация турнира по ордо",
    description:
      "Нужен помощник организатора на детский чемпионат. Навыки — коммуникации, Excel, улыбка.",
    category: "culture",
    location: "Спорткомплекс Каба",
    region: "Бишкек",
    distanceKm: 6.0,
    duration: "6 часов",
    reward: 420,
    urgency: "normal",
    difficulty: 2,
    participants: 3,
    maxParticipants: 5,
    organizer: "Ордо Федерация",
    deadline: "Сб · 10:00",
    x: 44,
    y: 64,
    tags: ["организация"],
  },
  {
    id: "t_012",
    title: "Обучение бабушек Smart-Aidar",
    description:
      "Помоги пожилым жителям пользоваться порталом гос. услуг. 4 человека, терпение обязательно.",
    category: "elderly",
    location: "МФЦ Октябрьский",
    region: "Бишкек",
    distanceKm: 3.0,
    duration: "2 часа",
    reward: 240,
    urgency: "normal",
    difficulty: 2,
    participants: 1,
    maxParticipants: 2,
    organizer: "Smart-Aidar",
    deadline: "Пт · 15:00",
    x: 48,
    y: 60,
    tags: ["цифровая грамотность"],
  },
];

export const GUILDS: Guild[] = [
  {
    id: "g_001",
    name: "Ала-Тоо Арбактары",
    motto: "Духи гор защищают своих",
    members: 184,
    rank: 2,
    region: "Бишкек",
    focus: ["eco", "emergency"],
    totalToktogul: 284000,
    leader: "Тынчтыкбек",
    level: 14,
    open: true,
  },
  {
    id: "g_002",
    name: "Кырк Чоро Nova",
    motto: "Сорок сердец — одна цель",
    members: 312,
    rank: 1,
    region: "Бишкек",
    focus: ["eco", "culture", "emergency"],
    totalToktogul: 412000,
    leader: "Айнура",
    level: 16,
    open: false,
  },
  {
    id: "g_003",
    name: "Семетей — Жылдыз",
    motto: "Молодые звёзды зажигают старые горы",
    members: 87,
    rank: 7,
    region: "Ош",
    focus: ["children", "education"],
    totalToktogul: 148000,
    leader: "Рустам",
    level: 9,
    open: true,
  },
  {
    id: "g_004",
    name: "Сан Жыра",
    motto: "Древо памяти не горит",
    members: 56,
    rank: 14,
    region: "Иссык-Куль",
    focus: ["culture", "education"],
    totalToktogul: 96000,
    leader: "Бегимай",
    level: 7,
    open: true,
  },
  {
    id: "g_005",
    name: "Манжи",
    motto: "Каждая лапа — чья-то жизнь",
    members: 128,
    rank: 5,
    region: "Бишкек",
    focus: ["animals"],
    totalToktogul: 182000,
    leader: "Бекзат",
    level: 11,
    open: true,
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "a_001",
    name: "Первый шаг",
    description: "Выполнена первая задача",
    icon: "🥚",
    unlocked: true,
    rarity: "common",
  },
  {
    id: "a_002",
    name: "Друг аксакала",
    description: "10 задач для старшего поколения",
    icon: "🏺",
    unlocked: true,
    rarity: "uncommon",
  },
  {
    id: "a_003",
    name: "Зелёный батыр",
    description: "Посажено 100 саженцев",
    icon: "🌿",
    unlocked: true,
    rarity: "uncommon",
  },
  {
    id: "a_004",
    name: "Голос Манаса",
    description: "Поделился 5 задачами в соцсетях",
    icon: "📢",
    unlocked: true,
    rarity: "common",
  },
  {
    id: "a_005",
    name: "Полночный конь",
    description: "Задача после 22:00",
    icon: "🌙",
    unlocked: true,
    rarity: "rare",
  },
  {
    id: "a_006",
    name: "Седьмое чудо",
    description: "Помощь в 7 регионах",
    icon: "🗻",
    unlocked: false,
    rarity: "rare",
  },
  {
    id: "a_007",
    name: "Арбак",
    description: "100 дней подряд активности",
    icon: "⚡",
    unlocked: false,
    rarity: "epic",
  },
  {
    id: "a_008",
    name: "Тундук сияющий",
    description: "Все категории пройдены",
    icon: "☀️",
    unlocked: false,
    rarity: "epic",
  },
  {
    id: "a_009",
    name: "Голос страны",
    description: "ТОП-10 Кыргызстана",
    icon: "💎",
    unlocked: false,
    rarity: "legendary",
  },
];

export const LEADERBOARD = [
  { rank: 1, name: "Нурбек Т.", city: "Бишкек", toktogul: 982500, status: "manas" as StatusTier },
  { rank: 2, name: "Чолпон Ж.", city: "Ош", toktogul: 641200, status: "seytek" as StatusTier },
  { rank: 3, name: "Айнура С.", city: "Бишкек", toktogul: 598700, status: "seytek" as StatusTier },
  { rank: 4, name: "Тынчтыкбек А.", city: "Бишкек", toktogul: 482100, status: "semetey" as StatusTier },
  { rank: 5, name: "Бегимай К.", city: "Каракол", toktogul: 421600, status: "semetey" as StatusTier },
  { rank: 6, name: "Рустам О.", city: "Ош", toktogul: 380100, status: "semetey" as StatusTier },
  { rank: 7, name: "Гулзат М.", city: "Нарын", toktogul: 312000, status: "legend" as StatusTier },
];

export const ARBAK_QUOTES: string[] = [
  "Тот, кто помогает старшим — делает тропу легче молодым.",
  "Сорок батыров стоят за твоей тенью. Оглянись — и ты увидишь их.",
  "Таза Мурас не в камне, а в том, что ты оставил после себя.",
  "Молчание гор — громче крика. Но действия — громче молчания.",
  "Каждое доброе дело — это искра Манаса в твоём сердце.",
];

export function getStatus(tier: StatusTier): StatusInfo {
  return STATUS_LADDER.find((s) => s.tier === tier) ?? STATUS_LADDER[0];
}

export function getCategory(id: TaskCategory) {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
}

export function nextStatus(tier: StatusTier): StatusInfo | null {
  const idx = STATUS_LADDER.findIndex((s) => s.tier === tier);
  return STATUS_LADDER[idx + 1] ?? null;
}
