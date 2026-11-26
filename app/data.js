// Harbor Ledger seed data — the Marlowe household, November 2026.
// All figures are realistic USD amounts for a two-income family of four.
// Stored in localStorage under HARBOR_LEDGER_V1; editing the site updates it.
export const HOUSEHOLD = {
  name: "The Marlowe Household",
  members: ["Maya Marlowe", "Daniel Marlowe", "June (9)", "Theo (6)"],
  month: "2026-11",
  monthLabel: "November 2026",
};

export const CATEGORIES = [
  { id: "housing", name: "Housing", color: "#334155" },
  { id: "groceries", name: "Groceries", color: "#166534" },
  { id: "utilities", name: "Utilities", color: "#92400e" },
  { id: "transport", name: "Transport", color: "#3730a3" },
  { id: "dining", name: "Dining out", color: "#9f1239" },
  { id: "entertainment", name: "Entertainment", color: "#5b21b6" },
  { id: "health", name: "Health", color: "#155e75" },
  { id: "kids", name: "Kids & school", color: "#9d174d" },
  { id: "clothing", name: "Clothing", color: "#57534e" },
  { id: "savings", name: "Savings", color: "#1e40af" },
  { id: "income", name: "Income", color: "#1f6f4a" },
  { id: "other", name: "Other", color: "#57534e" },
];

// Monthly budget limits per category (November 2026).
export const BUDGETS = [
  { category: "housing", limit: 1850 },
  { category: "groceries", limit: 650 },
  { category: "utilities", limit: 340 },
  { category: "transport", limit: 450 },
  { category: "dining", limit: 250 },
  { category: "entertainment", limit: 150 },
  { category: "health", limit: 300 },
  { category: "kids", limit: 400 },
  { category: "clothing", limit: 150 },
  { category: "savings", limit: 1400 },
];

// Income lines for the month.
export const INCOME = [
  { id: "inc-1", date: "2026-11-01", description: "Maya Marlowe — salary (Riverbend Clinic)", category: "income", amount: 4200 },
  { id: "inc-2", date: "2026-11-01", description: "Daniel Marlowe — salary (Northgate Logistics)", category: "income", amount: 2650 },
];

// Spending transactions, newest first within the month.
export const TRANSACTIONS = [
  { id: "t-01", date: "2026-11-25", description: "Harbor Market — weekly groceries", category: "groceries", amount: 132.40 },
  { id: "t-02", date: "2026-11-24", description: "Bluebird Cafe — family dinner", category: "dining", amount: 64.80 },
  { id: "t-03", date: "2026-11-23", description: "City Power & Light — electricity", category: "utilities", amount: 148.20 },
  { id: "t-04", date: "2026-11-22", description: "Sunoco — petrol, Daniel's car", category: "transport", amount: 52.10 },
  { id: "t-05", date: "2026-11-21", description: "StreamBox — monthly subscription", category: "entertainment", amount: 15.99 },
  { id: "t-06", date: "2026-11-20", description: "Kids' Corner — Theo's school shoes", category: "kids", amount: 58.00 },
  { id: "t-07", date: "2026-11-19", description: "Harbor Market — weekly groceries", category: "groceries", amount: 141.75 },
  { id: "t-08", date: "2026-11-18", description: "Maple Pharmacy — June's inhaler refill", category: "health", amount: 42.50 },
  { id: "t-09", date: "2026-11-17", description: "Noodle House — takeaway Tuesday", category: "dining", amount: 38.60 },
  { id: "t-10", date: "2026-11-16", description: "Metro Transit — monthly bus passes", category: "transport", amount: 96.00 },
  { id: "t-11", date: "2026-11-15", description: "Harbor Market — weekly groceries", category: "groceries", amount: 158.90 },
  { id: "t-12", date: "2026-11-14", description: "Cineplex — Saturday family film", category: "entertainment", amount: 47.50 },
  { id: "t-13", date: "2026-11-13", description: "Aqua & Co — water bill", category: "utilities", amount: 64.30 },
  { id: "t-14", date: "2026-11-12", description: "Sunoco — petrol, Maya's car", category: "transport", amount: 48.75 },
  { id: "t-15", date: "2026-11-11", description: "Thread & Needle — Maya's winter coat", category: "clothing", amount: 89.00 },
  { id: "t-16", date: "2026-11-10", description: "Harbor Market — weekly groceries", category: "groceries", amount: 127.30 },
  { id: "t-17", date: "2026-11-09", description: "Bright Smiles Dental — Theo's check-up", category: "health", amount: 85.00 },
  { id: "t-18", date: "2026-11-08", description: "Pizza Corner — Friday night pizza", category: "dining", amount: 41.20 },
  { id: "t-19", date: "2026-11-07", description: "Book Nook — June's reading list", category: "kids", amount: 36.40 },
  { id: "t-20", date: "2026-11-06", description: "Harbor Market — weekly groceries", category: "groceries", amount: 119.60 },
  { id: "t-21", date: "2026-11-05", description: "GameZone — Theo's birthday game", category: "entertainment", amount: 59.99 },
  { id: "t-22", date: "2026-11-04", description: "City Internet — broadband", category: "utilities", amount: 79.00 },
  { id: "t-23", date: "2026-11-03", description: "Sunoco — petrol, Daniel's car", category: "transport", amount: 54.30 },
  { id: "t-24", date: "2026-11-02", description: "Harbor Market — weekly groceries", category: "groceries", amount: 143.85 },
  { id: "t-25", date: "2026-11-01", description: "Riverside Apartments — November rent", category: "housing", amount: 1850.00 },
  { id: "t-26", date: "2026-11-01", description: "Transfer to emergency fund", category: "savings", amount: 800.00 },
  { id: "t-27", date: "2026-11-01", description: "Transfer to vacation fund", category: "savings", amount: 350.00 },
  { id: "t-28", date: "2026-11-01", description: "Transfer to car fund", category: "savings", amount: 250.00 },
  { id: "t-29", date: "2026-11-15", description: "Riverside PTA — school fundraiser", category: "kids", amount: 25.00 },
  { id: "t-30", date: "2026-11-21", description: "Corner Bakery — Theo's class cupcakes", category: "kids", amount: 18.50 },
];

// October 2026, so the month switcher shows a real second month.
export const OCTOBER = {
  month: "2026-10",
  monthLabel: "October 2026",
  income: 6850,
  transactions: [
    { id: "o-01", date: "2026-10-28", description: "Harbor Market — weekly groceries", category: "groceries", amount: 139.20 },
    { id: "o-02", date: "2026-10-24", description: "Bluebird Cafe — anniversary dinner", category: "dining", amount: 112.40 },
    { id: "o-03", date: "2026-10-20", description: "City Power & Light — electricity", category: "utilities", amount: 161.10 },
    { id: "o-04", date: "2026-10-15", description: "Harbor Market — weekly groceries", category: "groceries", amount: 152.60 },
    { id: "o-05", date: "2026-10-10", description: "Cineplex — movie night", category: "entertainment", amount: 44.00 },
    { id: "o-06", date: "2026-10-08", description: "Maple Pharmacy — flu shots", category: "health", amount: 60.00 },
    { id: "o-07", date: "2026-10-05", description: "Sunoco — petrol", category: "transport", amount: 58.40 },
    { id: "o-08", date: "2026-10-01", description: "Riverside Apartments — October rent", category: "housing", amount: 1850.00 },
    { id: "o-09", date: "2026-10-01", description: "Transfer to emergency fund", category: "savings", amount: 800.00 },
    { id: "o-10", date: "2026-10-01", description: "Transfer to vacation fund", category: "savings", amount: 350.00 },
    { id: "o-11", date: "2026-10-26", description: "Pizza Corner — Friday night pizza", category: "dining", amount: 39.40 },
    { id: "o-12", date: "2026-10-22", description: "Harbor Market — weekly groceries", category: "groceries", amount: 148.30 },
    { id: "o-13", date: "2026-10-18", description: "Noodle House — takeaway Tuesday", category: "dining", amount: 36.80 },
    { id: "o-14", date: "2026-10-14", description: "Sunoco — petrol, Maya's car", category: "transport", amount: 51.20 },
    { id: "o-15", date: "2026-10-12", description: "Aqua & Co — water bill", category: "utilities", amount: 62.90 },
    { id: "o-16", date: "2026-10-09", description: "Book Nook — June's reading list", category: "kids", amount: 28.75 },
    { id: "o-17", date: "2026-10-06", description: "Thread & Needle — Theo's jacket", category: "clothing", amount: 74.50 },
    { id: "o-18", date: "2026-10-03", description: "StreamBox — monthly subscription", category: "entertainment", amount: 15.99 },
  ],
};

// Monthly totals for the last six months (spending excluding savings transfers).
export const MONTHLY_HISTORY = [
  { month: "Jun 2026", spent: 5120 },
  { month: "Jul 2026", spent: 5340 },
  { month: "Aug 2026", spent: 5210 },
  { month: "Sep 2026", spent: 5480 },
  { month: "Oct 2026", spent: 3036 },
  { month: "Nov 2026", spent: 3839 },
];

export const GOALS = [
  { id: "g-1", name: "Emergency fund", target: 12000, saved: 8400, note: "Six months of rent and bills, for the unexpected." },
  { id: "g-2", name: "Family vacation — Bali", target: 3500, saved: 2150, note: "Flights and a week by the sea, planned for June 2027." },
  { id: "g-3", name: "New car fund", target: 9000, saved: 5600, note: "Replace Daniel's 2011 hatchback before it gives up." },
  { id: "g-4", name: "Kids' college fund", target: 20000, saved: 3300, note: "A little every month, starting early for June and Theo." },
];
