import { EXPENSE_CATEGORIES } from "./categories";

export const formatCurrency = (n) =>
  "₹" +
  Number(n).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export const isTransactionInMonth = (dateStr, monthKey) => {
  if (!dateStr || !monthKey) return false;
  return dateStr.slice(0, 7) === monthKey;
};

export const getMonthLabel = (monthKey) => {
  const [year, month] = monthKey.split("-").map(Number);
  return new Date(year, month - 1, 1).toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });
};

export const getPreviousMonthKey = (monthKey) => {
  const [year, month] = monthKey.split("-").map(Number);
  const date = new Date(year, month - 2, 1);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
};

export const getMonthExpensesByCategory = (transactions, monthKey) => {
  const totals = Object.fromEntries(EXPENSE_CATEGORIES.map((c) => [c, 0]));

  transactions.forEach((t) => {
    if (
      t.type === "Expense" &&
      isTransactionInMonth(t.date, monthKey) &&
      totals[t.category] !== undefined
    ) {
      totals[t.category] += t.amount;
    }
  });

  return totals;
};

export const getTotalMonthExpenses = (transactions, monthKey) =>
  transactions
    .filter(
      (t) => t.type === "Expense" && isTransactionInMonth(t.date, monthKey)
    )
    .reduce((sum, t) => sum + t.amount, 0);

export const getBudgetStatus = (percentUsed) => {
  if (percentUsed > 100) return "exceeded";
  if (percentUsed >= 70) return "warning";
  return "safe";
};

export const getStatusConfig = (status) => {
  const configs = {
    safe: {
      label: "Safe",
      badge: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400",
      bar: "bg-green-500",
      border: "border-green-200 dark:border-green-800",
    },
    warning: {
      label: "Warning",
      badge: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400",
      bar: "bg-amber-500",
      border: "border-amber-200 dark:border-amber-800",
    },
    exceeded: {
      label: "Exceeded",
      badge: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400",
      bar: "bg-red-500",
      border: "border-red-200 dark:border-red-800",
    },
    unset: {
      label: "Not set",
      badge: "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400",
      bar: "bg-gray-400",
      border: "border-gray-200 dark:border-gray-700",
    },
  };

  return configs[status] || configs.unset;
};

export const getCategoryBudgetPercent = (spent, budgetAmount) => {
  if (!budgetAmount || budgetAmount <= 0) return 0;
  return (spent / budgetAmount) * 100;
};

export const suggestBudgetFromLastMonth = (
  transactions,
  category,
  monthKey
) => {
  const lastMonth = getPreviousMonthKey(monthKey);
  const totals = getMonthExpensesByCategory(transactions, lastMonth);
  return Math.ceil(totals[category] || 0);
};

export const getOverBudgetAlerts = (transactions, categoryBudgets, monthKey) => {
  const spentByCategory = getMonthExpensesByCategory(transactions, monthKey);

  return categoryBudgets
    .filter((b) => b.budgetAmount > 0)
    .map((b) => {
      const spent = spentByCategory[b.category] || 0;
      const overBy = spent - b.budgetAmount;
      return { category: b.category, overBy, spent, budget: b.budgetAmount };
    })
    .filter((item) => item.overBy > 0)
    .sort((a, b) => b.overBy - a.overBy);
};

export const buildCategoryBudgetMap = (categoryBudgets) =>
  Object.fromEntries(
    categoryBudgets.map((b) => [b.category, b.budgetAmount])
  );
