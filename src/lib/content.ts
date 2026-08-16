import type { Plan, SiteConfig, UserData, Section, PlanId } from './types';
import { PLAN_LABELS } from './types';

export const SITE: SiteConfig = {
  name: 'Кризисный калькулятор пары',
  domain: 'test-pary.online',
  url: 'https://test-pary.online',
  accent: '#6366F1',
  theme: 'dark',
  pdfFont: 'PTSans',
};

export const STORAGE_KEY = 'crisis_calculator_data';

export const PLANS: Plan[] = [
  {
    id: 'basic',
    name: 'До 3 лет',
    price: 350,
    oldPrice: 1190,
    tagline: 'Первый отрезок таймлайна',
    features: [
      'Разбор первых трёх лет',
      'Статус текущего года',
      'Главная точка напряжения',
    ],
  },
  {
    id: 'full',
    name: 'До 10 лет',
    price: 650,
    oldPrice: 2490,
    tagline: 'Основной отрезок — где ломается большинство',
    featured: true,
    features: [
      'Всё из «До 3 лет»',
      'Карта кризисов до 10 лет',
      'Руководство выживания для каждого кризиса',
      'Динамика стихий вашей пары',
      'Прогноз на 2026 год',
    ],
  },
  {
    id: 'premium',
    name: 'До 20 лет',
    price: 1290,
    oldPrice: 3990,
    tagline: 'Весь горизонт отношений',
    features: [
      'Всё из «До 10 лет»',
      'Полная карта до 20 лет',
      'Помесячный план на сложные периоды',
      'Аудиоразбор пары',
    ],
  },
];

export const SIGNS = [
  'Овен',
  'Телец',
  'Близнецы',
  'Рак',
  'Лев',
  'Дева',
  'Весы',
  'Скорпион',
  'Стрелец',
  'Козерог',
  'Водолей',
  'Рыбы',
] as const;

export type Sign = (typeof SIGNS)[number];

export const ELEMENT_OF: Record<Sign, 'Огонь' | 'Земля' | 'Воздух' | 'Вода'> = {
  Овен: 'Огонь',
  Лев: 'Огонь',
  Стрелец: 'Огонь',
  Телец: 'Земля',
  Дева: 'Земля',
  Козерог: 'Земля',
  Близнецы: 'Воздух',
  Весы: 'Воздух',
  Водолей: 'Воздух',
  Рак: 'Вода',
  Скорпион: 'Вода',
  Рыбы: 'Вода',
};

export type ElementRelation = 'same' | 'compatible' | 'opposing';

export function elementRelation(a: Sign, b: Sign): ElementRelation {
  const e1 = ELEMENT_OF[a];
  const e2 = ELEMENT_OF[b];
  if (e1 === e2) return 'same';
  const compatible =
    (e1 === 'Огонь' && e2 === 'Воздух') ||
    (e1 === 'Воздух' && e2 === 'Огонь') ||
    (e1 === 'Земля' && e2 === 'Вода') ||
    (e1 === 'Вода' && e2 === 'Земля');
  return compatible ? 'compatible' : 'opposing';
}

/** Нумерологическое число даты — сумма всех цифр до одного разряда. */
export function dateNumber(iso: string): number {
  const digits = iso.replace(/\D/g, '');
  let sum = digits.split('').reduce((acc, d) => acc + Number(d), 0);
  while (sum > 9) {
    sum = String(sum).split('').reduce((acc, d) => acc + Number(d), 0);
  }
  return sum || 1;
}

export const CRISIS_TEXT: Record<number, string> = {
  1: 'Первый год — притирка. Иллюзии рассеиваются, привычки партнёра перестают умилять и начинают раздражать. Кризис проявляется как бытовые конфликты и первые сомнения «а тот ли это человек». Решение: установите правила совместного быта в первые три месяца — кто что делает, как тратятся деньги, сколько времени каждый проводит отдельно.',
  3: 'Третий год — кризис новизны. Романтика стала привычкой, и обоим хочется ярких эмоций. Именно на этом году чаще всего появляется интерес к кому-то на стороне — не от недостатка любви, а от недостатка нового. Решение: одна новая совместная активность каждый месяц, обязательно вне дома и вне привычного круга.',
  5: 'Пятый год — кризис одинаковости. Одна стихия на двоих усыпляет: вы срослись настолько, что перестали развиваться в разные стороны, и говорить стало не о чем. Решение: у каждого должно появиться своё дело, в котором второй не участвует вообще. Парадокс, но именно раздельное пространство возвращает интерес друг к другу.',
  7: 'Седьмой год — кризис смысла. Вопрос «зачем мы вместе» звучит громче быта. К этому моменту первичные цели достигнуты, а новых не поставлено. Решение: составьте общий список целей на следующие пять лет и повесьте его на видное место. Пара без общего будущего распадается тише, чем пара со скандалами.',
  9: 'Девятый год — кризис неравного вклада. Совместимые стихии дают долгую спокойную фазу, но к девятому году накапливается усталость у того, кто вкладывал больше. Решение: честно пересчитайте, кто что несёт — деньги, быт, эмоциональную работу, отношения с роднёй — и перераспределите вслух.',
  14: 'Четырнадцатый год — кризис середины. Дети выросли или планы исполнились, и пара впервые за много лет остаётся наедине друг с другом. Часто выясняется, что общими были только задачи, а не интересы. Решение: начните что-то новое вдвоём прямо сейчас, не откладывая на пенсию.',
  21: 'Двадцать первый год — кризис итога. Оба подводят черту и спрашивают себя, туда ли шли все эти годы. Решение: этот кризис проходится только разговором — длинным, честным и, скорее всего, неприятным. Молчание на этом этапе разводит пары чаще, чем измены.',
};

export interface CrisisResult {
  start: string;
  sign1: Sign;
  sign2: Sign;
  relation: ElementRelation;
  yearsTogether: number;
  crisisYears: number[];
  currentStatus: string;
  elementText: string;
  forecast2026: string;
  survival: string;
  monthly: string;
}

export function parseSign(value: string | undefined): Sign | null {
  return SIGNS.includes(value as Sign) ? (value as Sign) : null;
}

export function computeCrisis(userData: UserData): CrisisResult | null {
  const start = (userData.startDate || '').trim();
  const sign1 = parseSign(userData.sign1);
  const sign2 = parseSign(userData.sign2);
  if (!start || !sign1 || !sign2) return null;

  const startDate = new Date(start);
  if (Number.isNaN(startDate.getTime())) return null;

  const relation = elementRelation(sign1, sign2);
  const num = dateNumber(start);

  let crisisYears = [1, 3, 7, 14, 21];
  if (relation === 'same') crisisYears = [...crisisYears, 5];
  if (relation === 'opposing') crisisYears = crisisYears.filter((y) => y !== 14);
  if (relation === 'compatible') crisisYears = crisisYears.map((y) => (y === 7 ? 9 : y));
  crisisYears = Array.from(new Set(crisisYears)).sort((a, b) => a - b);

  const yearsTogether = Math.max(
    0,
    Math.floor((Date.now() - startDate.getTime()) / (365.25 * 24 * 3600 * 1000))
  );

  const nearest = crisisYears.find((y) => y >= yearsTogether);
  const currentStatus = crisisYears.includes(yearsTogether)
    ? `Вы сейчас в кризисной точке: идёт ${yearsTogether}-й год отношений. Это не поломка — это предсказуемый этап, и он проходится.`
    : nearest
      ? `Сейчас идёт ${yearsTogether}-й год — спокойный отрезок. Ближайшая точка напряжения приходится на ${nearest}-й год, то есть примерно через ${nearest - yearsTogether} год(а).`
      : `Сейчас идёт ${yearsTogether}-й год. Основные кризисные точки вы уже прошли — дальше отношения держатся на договорённостях, а не на этапах.`;

  const elementText =
    relation === 'same'
      ? `У вас одна стихия — ${ELEMENT_OF[sign1]}. Это даёт глубокое взаимопонимание и одинаковую скорость жизни, но добавляет в календарь кризис пятого года: слишком похожие партнёры перестают удивлять друг друга.`
      : relation === 'compatible'
        ? `Ваши стихии поддерживают друг друга: ${ELEMENT_OF[sign1]} и ${ELEMENT_OF[sign2]}. Такие пары проходят кризис смысла позже большинства — он смещается с седьмого года на девятый, потому что запас доверия больше.`
        : `Ваши стихии противоположны: ${ELEMENT_OF[sign1]} и ${ELEMENT_OF[sign2]}. Это даёт сильное притяжение и частые столкновения. Хорошая новость: такие пары обычно проскакивают кризис четырнадцатого года — к нему они уже научились договариваться, потому что иначе не выжили бы.`;

  const forecast2026 =
    num <= 3
      ? 'Число вашей пары относится к группе начала: 2026 год благоприятен для новых совместных проектов — переезда, ремонта, ребёнка, общего дела. Первое полугодие сильнее второго. Не начинайте крупных обязательств в сентябре и октябре.'
      : num <= 6
        ? 'Число вашей пары относится к группе равновесия: 2026 год потребует наведения порядка в договорённостях — деньги, обязанности, границы с роднёй. Весна хороша для честных разговоров, осень — для решений. Лето лучше провести отдельно хотя бы неделю.'
        : 'Число вашей пары относится к группе завершения: 2026 год закрывает старый цикл. Всё, что вы откладывали годами, потребует ответа именно сейчас. Это неприятно, но продуктивно: пары, прошедшие такой год честно, дальше живут заметно спокойнее.';

  const survival =
    'Три правила для любого вашего кризисного года. Первое: разговор о проблеме назначается заранее и не позже 21:00 — усталость превращает обсуждение в ссору. Второе: тот, кто начал разговор, первым формулирует, чего он хочет, а не то, что его не устраивает. Третье: в кризисный год запрещены необратимые решения в первые 30 дней после конфликта — переезды, разъезды, заявления. Почти всё выглядит иначе через месяц.';

  const monthly =
    'Январь и февраль — планирование, не действие. Март и апрель — лучшее окно года для общих вложений и переезда. Май — время примирения и восстановления после зимних претензий. Июнь благоприятен для свадьбы и знакомства с семьями. Июль и август — период повышенной раздражительности: планируйте отдых, в том числе раздельный, и не назначайте на них важных разговоров. Сентябрь и октябрь — работа и деньги, не отношения. Ноябрь — лучший месяц года для длинного честного разговора. Декабрь — итоги и обещания, которые стоит записать.';

  return {
    start,
    sign1,
    sign2,
    relation,
    yearsTogether,
    crisisYears,
    currentStatus,
    elementText,
    forecast2026,
    survival,
    monthly,
  };
}

export function pdfTitle(userData: UserData): string {
  const r = computeCrisis(userData);
  if (!r) return SITE.name;
  return `Кризисы пары — ${r.sign1} и ${r.sign2}`;
}

export function buildSections(userData: UserData, plan: PlanId): Section[] {
  const r = computeCrisis(userData);

  if (!r) {
    return [
      {
        title: 'Данные не распознаны',
        content:
          'Не удалось прочитать дату начала отношений или знаки зодиака. Вернитесь на сайт и заполните форму заново.',
      },
    ];
  }

  const sections: Section[] = [];
  const limit = plan === 'basic' ? 3 : plan === 'full' ? 10 : 21;
  const shown = r.crisisYears.filter((y) => y <= limit);

  sections.push({
    title: 'Ваша пара',
    content: `${r.sign1} (${ELEMENT_OF[r.sign1]}) и ${r.sign2} (${ELEMENT_OF[r.sign2]}).\nОтношения начались: ${r.start}.\nВместе лет: ${r.yearsTogether}.`,
  });

  sections.push({ title: 'Текущий год отношений', content: r.currentStatus });

  sections.push({
    title: `Кризисные точки до ${limit} лет`,
    content:
      `Расчёт для вашей пары: ${shown.join(', ')}.\n\n` +
      shown.map((y) => CRISIS_TEXT[y]).filter(Boolean).join('\n\n'),
  });

  if (plan === 'full' || plan === 'premium') {
    sections.push({ title: 'Динамика стихий', content: r.elementText });
    sections.push({ title: 'Руководство выживания в кризис', content: r.survival });
    sections.push({ title: 'Прогноз на 2026 год', content: r.forecast2026 });
  }

  if (plan === 'premium') {
    sections.push({ title: 'Помесячный план на сложные периоды', content: r.monthly });
    sections.push({
      title: 'Аудиоразбор пары',
      content:
        'Аудиоверсия разбора записывается индивидуально и приходит отдельным письмом в течение 6 часов.',
    });
  }

  sections.push({
    title: 'О документе',
    content: `Тариф: ${PLAN_LABELS[plan]}. Материал носит развлекательный характер и не является семейной или психологической консультацией.`,
  });

  return sections;
}
