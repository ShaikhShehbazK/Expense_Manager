import { useState, useMemo, useCallback } from "react";
import { useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import {
  getBudget,
  saveBudget,
  getCategoryBudgets,
  saveCategoryBudget,
  getTransactions,
  getCurrentMonthKey,
} from "../utils/localStorage";
import {
  formatCurrency,
  getMonthExpensesByCategory,
  getTotalMonthExpenses,
  getOverBudgetAlerts,
  buildCategoryBudgetMap,
  suggestBudgetFromLastMonth,
} from "../utils/budgetHelpers";
import { EXPENSE_CATEGORIES, getCategoryMeta } from "../utils/categories";
import PageHeader from "../Components/PageHeader";
import OverallBudgetSection from "../Components/OverallBudgetSection";
import CategoryBudgetCard from "../Components/CategoryBudgetCard";

const Budget = () => {
  const location = useLocation();
  const currentMonth = getCurrentMonthKey();
  const [overallInput, setOverallInput] = useState("");
  const [drafts, setDrafts] = useState({});
  const [refreshKey, setRefreshKey] = useState(0);

  const bumpRefresh = useCallback(() => setRefreshKey((k) => k + 1), []);

  const transactions = useMemo(
    () => getTransactions(),
    [location.pathname, refreshKey]
  );

  const overallBudget = useMemo(
    () => Number(getBudget()) || 0,
    [refreshKey]
  );

  const categoryBudgets = useMemo(
    () => getCategoryBudgets(currentMonth),
    [currentMonth, refreshKey]
  );

  const budgetMap = useMemo(
    () => buildCategoryBudgetMap(categoryBudgets),
    [categoryBudgets]
  );

  const spentByCategory = useMemo(
    () => getMonthExpensesByCategory(transactions, currentMonth),
    [transactions, currentMonth]
  );

  const monthExpense = getTotalMonthExpenses(transactions, currentMonth);

  const overBudgetAlerts = getOverBudgetAlerts(
    transactions,
    categoryBudgets,
    currentMonth
  );

  const handleSaveOverall = () => {
    if (!overallInput || Number(overallInput) <= 0) {
      toast.error("Enter a valid overall budget.");
      return;
    }
    saveBudget(Number(overallInput));
    setOverallInput("");
    bumpRefresh();
    toast.success("Overall monthly budget saved!");
  };

  const handleDraftChange = (category, value) => {
    setDrafts((prev) => ({ ...prev, [category]: value }));
  };

  const handleSuggest = (category, amount) => {
    setDrafts((prev) => ({ ...prev, [category]: String(amount) }));
    toast.success(
      `Suggested ${getCategoryMeta(category).label}: ${formatCurrency(amount)}`
    );
  };

  const handleSaveCategory = (category) => {
    const raw = drafts[category];
    const amount = Number(raw);

    if (!raw || Number.isNaN(amount) || amount <= 0) {
      toast.error("Enter a valid budget amount.");
      return;
    }

    saveCategoryBudget(category, amount, currentMonth);
    setDrafts((prev) => ({ ...prev, [category]: "" }));
    bumpRefresh();
    toast.success(`${getCategoryMeta(category).label} budget saved`);
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title="Budget"
        subtitle="Overall limit + optional category breakdown"
      />

      <OverallBudgetSection
        budgetAmount={overallBudget}
        monthExpense={monthExpense}
        monthKey={currentMonth}
        editable
        budgetInput={overallInput}
        onBudgetInputChange={setOverallInput}
        onSave={handleSaveOverall}
      />

      {overBudgetAlerts.length > 0 && (
        <div className="card !py-4 border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20">
          <p className="label-caps text-red-600 dark:text-red-400 mb-2">
            Category Over Budget
          </p>
          <div className="space-y-2">
            {overBudgetAlerts.map((alert) => (
              <p
                key={alert.category}
                className="text-sm font-semibold text-red-700 dark:text-red-300"
              >
                You are over budget in {getCategoryMeta(alert.category).label} by{" "}
                {formatCurrency(alert.overBy)}
              </p>
            ))}
          </div>
        </div>
      )}

      <div>
        <p className="label-caps mb-1 px-1">Category Budgets</p>
        <p className="text-xs text-muted mb-3 px-1">
          Optional — set limits per category for detailed tracking
        </p>
        <div className="space-y-4">
          {EXPENSE_CATEGORIES.map((category) => (
            <CategoryBudgetCard
              key={category}
              category={category}
              budgetAmount={budgetMap[category] || 0}
              spent={spentByCategory[category] || 0}
              draftAmount={drafts[category] ?? ""}
              onDraftChange={handleDraftChange}
              onSave={handleSaveCategory}
              onSuggest={handleSuggest}
              suggestAmount={suggestBudgetFromLastMonth(
                transactions,
                category,
                currentMonth
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Budget;
