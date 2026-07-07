const MONTH_LABELS_FR = [
  "Jan",
  "Fev",
  "Mar",
  "Avr",
  "Mai",
  "Jun",
  "Jul",
  "Aou",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const MONTH_OPTIONS = [
  { value: "1", label: "Janvier" },
  { value: "2", label: "Fevrier" },
  { value: "3", label: "Mars" },
  { value: "4", label: "Avril" },
  { value: "5", label: "Mai" },
  { value: "6", label: "Juin" },
  { value: "7", label: "Juillet" },
  { value: "8", label: "Aout" },
  { value: "9", label: "Septembre" },
  { value: "10", label: "Octobre" },
  { value: "11", label: "Novembre" },
  { value: "12", label: "Decembre" },
];

export const TRANSACTION_CATEGORIES = [
  "domiciliation",
  "location",
  "sous location",
  "formation",
  "declarations financieres",
  "autre",
];

export const PAYMENT_METHODS = ["espece", "carte bancaire", "autre"];

export const formatCurrency = (value) =>
  new Intl.NumberFormat("fr-MA", {
    style: "currency",
    currency: "MAD",
    maximumFractionDigits: 0,
  }).format(Number(value ?? 0));

export const formatDate = (value) => {
  if (!value) return "-";

  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) return value;

  return new Intl.DateTimeFormat("fr-MA", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  }).format(parsed);
};

export const normalizeTransaction = (item, fallbackType) => ({
  ...item,
  id: item.id ?? item._id,
  description: item.description ?? "",
  montant: Number(item.montant ?? item.amount ?? 0),
  category: item.category ?? "autre",
  payement: item.payement ?? item.payementType ?? item.paymentType ?? "autre",
  date: item.date ?? item.created_at ?? null,
  type: item.type ?? fallbackType ?? "reccet",
});

export const getCurrentMonthYear = () => {
  const now = new Date();

  return {
    month: String(now.getMonth() + 1),
    year: String(now.getFullYear()),
  };
};

export const filterByMonthYear = (items, month, year) =>
  items.filter((item) => {
    const parsed = new Date(item.date ?? 0);

    if (Number.isNaN(parsed.getTime())) return false;

    return (
      parsed.getMonth() + 1 === Number(month) &&
      parsed.getFullYear() === Number(year)
    );
  });

export const getYearOptions = (items) => {
  const currentYear = new Date().getFullYear();
  const years = new Set([currentYear]);

  items.forEach((item) => {
    const parsed = new Date(item.date ?? 0);
    if (!Number.isNaN(parsed.getTime())) {
      years.add(parsed.getFullYear());
    }
  });

  return [...years].sort((a, b) => b - a).map((value) => String(value));
};

export const getUniqueValues = (items, key) =>
  Array.from(new Set(items.map((item) => item[key]).filter(Boolean))).sort(
    (a, b) => String(a).localeCompare(String(b), "fr")
  );

export const filterTransactions = (items, filters) =>
  items.filter((item) => {
    const searchValue = (filters.search ?? "").trim().toLowerCase();
    const categoryValue = filters.category ?? "";
    const paymentValue = filters.payement ?? "";

    const matchSearch =
      !searchValue ||
      item.description.toLowerCase().includes(searchValue) ||
      item.category.toLowerCase().includes(searchValue) ||
      item.payement.toLowerCase().includes(searchValue);

    const matchCategory = !categoryValue || item.category === categoryValue;
    const matchPayment = !paymentValue || item.payement === paymentValue;

    return matchSearch && matchCategory && matchPayment;
  });

export const sortByDateDesc = (items) =>
  [...items].sort(
    (a, b) => new Date(b.date ?? 0).getTime() - new Date(a.date ?? 0).getTime()
  );

export const takeLatest = (items, limit = 6) => sortByDateDesc(items).slice(0, limit);

export const computeStats = (items) => {
  if (!items.length) {
    return {
      count: 0,
      total: 0,
      average: 0,
      latestAmount: 0,
      latestDate: null,
    };
  }

  const total = items.reduce((sum, item) => sum + Number(item.montant ?? 0), 0);
  const latest = sortByDateDesc(items)[0];

  return {
    count: items.length,
    total,
    average: total / items.length,
    latestAmount: Number(latest?.montant ?? 0),
    latestDate: latest?.date ?? null,
  };
};

export const buildMonthlySeries = (items, monthsBack = 6, anchorDate = new Date()) => {
  const now = new Date(anchorDate);
  const points = [];

  for (let index = monthsBack - 1; index >= 0; index -= 1) {
    const date = new Date(now.getFullYear(), now.getMonth() - index, 1);
    const key = `${date.getFullYear()}-${date.getMonth()}`;
    points.push({
      key,
      label: MONTH_LABELS_FR[date.getMonth()],
      year: date.getFullYear(),
      value: 0,
    });
  }

  const pointMap = new Map(points.map((point) => [point.key, point]));

  items.forEach((item) => {
    const parsed = new Date(item.date ?? 0);
    if (Number.isNaN(parsed.getTime())) return;

    const key = `${parsed.getFullYear()}-${parsed.getMonth()}`;
    const target = pointMap.get(key);
    if (target) {
      target.value += Number(item.montant ?? 0);
    }
  });

  return points;
};

export const buildCategorySeries = (items, limit = 5) => {
  const grouped = items.reduce((acc, item) => {
    const key = item.category || "autre";
    acc[key] = (acc[key] ?? 0) + Number(item.montant ?? 0);
    return acc;
  }, {});

  return Object.entries(grouped)
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, limit);
};
