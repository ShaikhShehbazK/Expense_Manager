const TRANSACTIONS_KEY = "transactions";
const BUDGET_KEY = "monthlyBudget";
const THEME_KEY = "theme";
const CATEGORY_BUDGETS_KEY = "categoryBudgets";

export const getCurrentMonthKey = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}`;
};

export const getTransactions = () => {
  const data = localStorage.getItem(TRANSACTIONS_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveTransactions = (transactions) => {
  localStorage.setItem(
    TRANSACTIONS_KEY,
    JSON.stringify(transactions)
  );
};

export const updateTransaction = (updatedTransaction) => {
  const transactions = getTransactions();

  const updated = transactions.map((item) =>
    item.id === updatedTransaction.id ? updatedTransaction : item
  );

  saveTransactions(updated);
};

export const deleteTransaction = (id) => {
  const transactions = getTransactions();

  const filtered = transactions.filter((item) => item.id !== id);

  saveTransactions(filtered);
};

export const getBudget = () => {
  return localStorage.getItem(BUDGET_KEY) || "";
};

export const saveBudget = (budget) => {
  localStorage.setItem(BUDGET_KEY, budget);
};

export const getCategoryBudgets = (month = getCurrentMonthKey()) => {
  const data = localStorage.getItem(CATEGORY_BUDGETS_KEY);
  const all = data ? JSON.parse(data) : [];
  return all.filter((entry) => entry.month === month);
};

export const saveCategoryBudget = (
  category,
  budgetAmount,
  month = getCurrentMonthKey()
) => {
  const data = localStorage.getItem(CATEGORY_BUDGETS_KEY);
  const all = data ? JSON.parse(data) : [];
  const index = all.findIndex(
    (entry) => entry.month === month && entry.category === category
  );

  const entry = {
    id: index >= 0 ? all[index].id : Date.now() + Math.floor(Math.random() * 1000),
    month,
    category,
    budgetAmount: Number(budgetAmount),
  };

  if (index >= 0) {
    all[index] = entry;
  } else {
    all.push(entry);
  }

  localStorage.setItem(CATEGORY_BUDGETS_KEY, JSON.stringify(all));
  return entry;
};

export const getTheme = () => {
  return localStorage.getItem(THEME_KEY) || "light";
};

export const saveTheme = (theme) => {
  localStorage.setItem(THEME_KEY, theme);
};

