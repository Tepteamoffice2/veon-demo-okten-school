// Facts for the homepage. Source: veon/client.json (ids in comments) and the client's current homepage texts (audit/screens).
// Do not add numbers that are not in client.json (I-001, R-001).

export const SOON = "Розділ у розробці";

export const telegram = {
  href: "https://telegram.me/oktenschool", // company.contacts.messengers[0]
  handle: "@oktenschool",
};

export interface Phone { display: string; href: string; city: string; }
export const phones: Phone[] = [
  { display: "067 338 12 12", href: "tel:+380673381212", city: "Львів і загальні питання" }, // contacts.phones[0]
  { display: "063 338 12 12", href: "tel:+380633381212", city: "Київ" }, // contacts.phones[1]
];

export const email = { display: "info@owu.com.ua", href: "mailto:info@owu.com.ua" }; // contacts.emails[0]

export const campuses = [
  { city: "Львів", address: "вул. Лазаренка, 1, 5-й поверх" }, // geography[0]
  { city: "Київ", address: "вул. Перемоги, 57, каб. 607" }, // geography[1]
];

export const legalName = "ФОП Журавльов С.С."; // company.legal_name

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/okten.school/" },
  { name: "Facebook", href: "https://www.facebook.com/OktenSchool" },
  { name: "YouTube", href: "https://www.youtube.com/@oktenschool" },
  { name: "TikTok", href: "https://www.tiktok.com/@oktenschool" },
];

export const nav = [
  { label: "Формати та ціни", href: "#formats" },
  { label: "Напрями", href: "#directions" },
  { label: "Результати", href: "#results" },
  { label: "Відгуки", href: "#stories" },
  { label: "Контакти", href: "#contacts" },
];

export interface Direction {
  name: string;
  stack: string;
  fast: { term: string; note: string };
  calm: { term: string; note: string };
}
// products_services[0–5]; stack lines — client's homepage course cards (audit/screens/home-desktop-s04.png)
export const directions: Direction[] = [
  { name: "Fullstack", stack: "React, Node.js, бази даних та повний цикл розробки продукту з нуля. Бекенд на вибір: Node.js, Java або Python.",
    fast: { term: "4 міс.", note: "близько 8 год на день" }, calm: { term: "6–8 міс.", note: "4 год на день" } },
  { name: "JavaScript", stack: "Frontend, React, Node.js та практична розробка web-продуктів.",
    fast: { term: "4 міс.", note: "близько 8 год на день" }, calm: { term: "6–8 міс.", note: "4 год на день" } },
  { name: "Java", stack: "Backend-екосистема Java, Spring, Hibernate та архітектура enterprise-рішень.",
    fast: { term: "4 міс.", note: "близько 8 год на день" }, calm: { term: "6–8 міс.", note: "4 год на день" } },
  { name: "Python", stack: "Django, backend, frontend та практична робота з сучасними інструментами.",
    fast: { term: "4 міс.", note: "близько 8 год на день" }, calm: { term: "6–8 міс.", note: "4 год на день" } },
  { name: "Frontend", stack: "React, TypeScript та сучасна розробка користувацьких інтерфейсів.",
    fast: { term: "4 міс.", note: "близько 8 год на день" }, calm: { term: "6–8 міс.", note: "4 год на день" } },
  { name: "QA/QC", stack: "Manual та Automation testing, тест-дизайн, інструменти контролю якості і практика.",
    fast: { term: "3 міс.", note: "Manual або Automation" }, calm: { term: "6 міс.", note: "Complex" } },
];

// C-011: hired graduates by company (as stated on the client's homepage)
export const hires: { company: string; count: number }[] = [
  { company: "Rolique", count: 48 },
  { company: "Bettery.io", count: 34 },
  { company: "Binariks", count: 23 },
  { company: "Visarsoft", count: 18 },
  { company: "Incora", count: 12 },
  { company: "Loonars", count: 11 },
  { company: "JetSoft Pro", count: 11 },
  { company: "Scelex", count: 10 },
  { company: "CodeSeek", count: 6 },
  { company: "NerdySoft", count: 6 },
];

// Four steps from the client's homepage (audit/screens/home-desktop-full.png)
export const stations = [
  { name: "Консультація", text: "Визначаємо стартовий рівень, формат навчання і напрям, який підходить під цілі." },
  { name: "Навчання", text: "Рухаємося модулями, закріплюємо практикою та підтримуємо регулярним фідбеком." },
  { name: "Стажування", text: "Переносимо навички у близькі до production задачі та командну взаємодію." },
  { name: "Офер", text: "Готуємо до співбесід: CV, LinkedIn, soft skills. Допомагаємо з позиціонуванням і супроводжуємо до результату." },
];

// Video stories titles from the client's homepage (audit/screens/home-desktop-full.png)
export const stories = [
  { name: "Олександр", title: "Fullstack-розробник після навчання" },
  { name: "Володимир", title: "Перше працевлаштування після Okten" },
  { name: "Анатолій", title: "Шлях до першого найму" },
  { name: "Тетяна", title: "Історія працевлаштування після Okten" },
  { name: "Андрій", title: "Відгук про навчання і перше працевлаштування" },
  { name: "Микита", title: "Працевлаштування в SysGears" },
];

export interface Faq { q: string; a: string[]; }
export const faq: Faq[] = [
  { q: "Скільки коштує навчання?",
    a: ["Онлайн у своєму темпі: Trial 3 000 грн на перший місяць, Premium 27 000 грн, VIP 32 000 грн. Ціни для Fullstack, JavaScript, Java, Python і Frontend.",
        "QA/QC: Manual або Automation 9 000 грн, Complex 16 000 грн. Повний день: 52 000 або 63 000 грн залежно від напряму, оплата після працевлаштування."] },
  { q: "Скільки триває навчання?",
    a: ["Онлайн: 4 місяці, якщо вчитися близько 8 годин на день, або 6–8 місяців по 4 години на день. QA/QC: 3 або 6 місяців.",
        "Повний день: 4 місяці, 960 навчальних годин, щонайменше 8 годин на день."] },
  { q: "Як працює оплата після працевлаштування?",
    a: ["Це формат «Повний день». Ви навчаєтесь 4 місяці, а платите після працевлаштування фіксовану суму, 52 000 або 63 000 грн залежно від напряму, з розтермінуванням і без відсотків від зарплати.",
        "Умови договору консультант пояснить у Telegram або телефоном."] },
  { q: "Якщо я невірно визначу напрям, чи можна його потім змінити?",
    a: ["Так. В онлайн-форматі змінити напрям можна безкоштовно."] },
  { q: "Кому потрібні комплексні курси програмування?",
    a: ["Якщо ваша мета працевлаштування, тоді потрібно вивчати програмування саме в комплексному форматі, з набором кількох суміжних технологій. Якщо на меті немає працевлаштування розробником, можна проходити окремі курси та напрями."] },
];
