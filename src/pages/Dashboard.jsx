import React from "react";
import { Link } from "react-router-dom";
import {
  getTransactions,
  getBudget,
  getCategoryBudgets,
  getCurrentMonthKey,
} from "../utils/localStorage";
import {
  getTotalMonthExpenses,
  buildCategoryBudgetMap,
  getMonthExpensesByCategory,
} from "../utils/budgetHelpers";
import { getWeeklySpendingInsight } from "../utils/weeklySpending";
import PageHeader from "../Components/PageHeader";
import OverallBudgetSection from "../Components/OverallBudgetSection";
import CategoryBudgetSummary from "../Components/CategoryBudgetSummary";
const Icon = ({ children, bg, color }) => (
  <div
    style={{ background: bg, color: color }}
    className="w-10 h-10 rounded-full flex items-center justify-center text-lg flex-shrink-0"
  >
    {children}
  </div>
);

const categoryMeta = {
  Electronics:  { icon: "🛍️", bg: "#EEF2FF", color: "#4F46E5" },
  "Food & Drink": { icon: "☕", bg: "#F0FDF4", color: "#16A34A" },
  Entertainment: { icon: "▶️", bg: "#FEF2F2", color: "#DC2626" },
  Income:        { icon: "💼", bg: "#EFF6FF", color: "#2563EB" },
  Transport:     { icon: "⛽", bg: "#F9FAFB", color: "#6B7280" },
  Food:          { icon: "🍽️", bg: "#FFF7ED", color: "#EA580C" },
  Shopping:      { icon: "🛒", bg: "#EEF2FF", color: "#7C3AED" },
  Health:        { icon: "💊", bg: "#F0FDF4", color: "#16A34A" },
  Other:         { icon: "📌", bg: "#F9FAFB", color: "#6B7280" },
};

const getCategoryMeta = (category) =>
  categoryMeta[category] || { icon: "💳", bg: "#F3F4F6", color: "#374151" };

const Dashboard = () => {
  const transactions = getTransactions();
  const currentMonth = getCurrentMonthKey();
  const overallBudget = Number(getBudget()) || 0;
  const monthExpense = getTotalMonthExpenses(transactions, currentMonth);
  const categoryBudgets = getCategoryBudgets(currentMonth);
  const budgetMap = buildCategoryBudgetMap(categoryBudgets);
  const spentByCategory = getMonthExpensesByCategory(transactions, currentMonth);

  const totalIncome = transactions    .filter((t) => t.type === "Income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "Expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalBalance = totalIncome - totalExpense;

  const recentTransactions = [...transactions].reverse().slice(0, 5);
  const expenseCategory = {};
  transactions.forEach((t) => {
    if (t.type === "Expense") {
      expenseCategory[t.category] = (expenseCategory[t.category] || 0) + t.amount;
    }
  });

  const topCategory =
    Object.keys(expenseCategory).length > 0
      ? Object.keys(expenseCategory).reduce((a, b) =>
          expenseCategory[a] > expenseCategory[b] ? a : b
        )
      : null;

  const weeklyInsight = getWeeklySpendingInsight(transactions);

  const weeklyInsightStyle = {
    more: {
      icon: "📈",
      className: "bg-red-50 dark:bg-red-900/20",
    },
    less: {
      icon: "📉",
      className: "bg-green-50 dark:bg-green-900/20",
    },
    same: {
      icon: "➡️",
      className: "bg-blue-50 dark:bg-blue-900/30",
    },
    insufficient: {
      icon: "ℹ️",
      className: "bg-gray-50 dark:bg-gray-800",
    },
  }[weeklyInsight.type];

  const fmt = (n) =>
    "₹" +
    Math.abs(n).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  return (
    <div className="space-y-4">
      <PageHeader
        title="Dashboard"
        subtitle="Overview of your finances"
      />

      <div className="bg-blue-600 text-white rounded-2xl p-5 shadow-sm">
        <p className="label-caps text-white/80">Total Balance</p>
        <p className="text-4xl font-extrabold mt-1 tracking-tight">
          {fmt(totalBalance)}
        </p>
        <span className="inline-block mt-3 text-xs bg-white/20 rounded-full px-3 py-1 font-medium">
          {totalBalance >= 0 ? "▲" : "▼"} {((totalBalance / (totalIncome || 1)) * 100).toFixed(1)}% of income
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="card-compact">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-green-500 font-bold text-lg">↓</span>
            <span className="label-caps">Income</span>
          </div>
          <p className="text-2xl font-extrabold text-green-600">{fmt(totalIncome)}</p>
        </div>

        <div className="card-compact">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-red-500 font-bold text-lg">↑</span>
            <span className="label-caps">Expenses</span>
          </div>
          <p className="text-2xl font-extrabold text-red-500">{fmt(totalExpense)}</p>
        </div>
      </div>

      <OverallBudgetSection
        budgetAmount={overallBudget}
        monthExpense={monthExpense}
        monthKey={currentMonth}
      />

      <CategoryBudgetSummary
        budgetMap={budgetMap}
        spentByCategory={spentByCategory}
      />

      <div className="card">
        <h2 className="text-base font-bold text-heading mb-3">Quick Insights</h2>
        <div className="space-y-3">
          {topCategory && (
            <div className="flex gap-3 items-start bg-blue-50 dark:bg-blue-900/30 rounded-2xl p-4 border border-gray-100 dark:border-gray-700">
              <span className="text-blue-500 text-xl mt-0.5">🍽️</span>
              <div>
                <p className="text-sm font-semibold text-heading">
                  {topCategory} is your top expense
                </p>
                <p className="text-xs text-muted mt-0.5">
                  You've spent {fmt(expenseCategory[topCategory])} on {topCategory.toLowerCase()}.
                </p>
              </div>
            </div>
          )}

          <div
            className={`flex gap-3 items-start rounded-2xl p-4 border border-gray-100 dark:border-gray-700 ${weeklyInsightStyle.className}`}
          >
            <span className="text-xl mt-0.5">{weeklyInsightStyle.icon}</span>
            <div>
              <p className="text-sm font-semibold text-heading">
                {weeklyInsight.message}
              </p>
              {weeklyInsight.type !== "insufficient" && (
                <p className="text-xs text-muted mt-0.5">
                  This week: {fmt(weeklyInsight.currentWeekTotal)} · Last week:{" "}
                  {fmt(weeklyInsight.previousWeekTotal)}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-base font-bold text-heading">
            Recent Transactions
          </h2>
          <Link
            to="/transaction"
            className="text-sm text-blue-600 dark:text-blue-400 font-semibold hover:underline"
          >
            View All
          </Link>        </div>

        {recentTransactions.length === 0 ? (
          <div className="text-center py-8 text-muted">
            <p className="text-3xl mb-2">💳</p>
            <p className="text-sm">No transactions yet</p>
          </div>
        ) : (
          <div className="space-y-1">
            {recentTransactions.map((item, idx) => {
              const meta = getCategoryMeta(
                item.type === "Income" ? "Income" : item.category
              );
              return (
                <div
                  key={item.id}
                  className={`flex items-center gap-3 py-3 ${
                    idx < recentTransactions.length - 1
                      ? "border-b border-gray-100 dark:border-gray-700"
                      : ""
                  }`}
                >
                  <Icon bg={meta.bg} color={meta.color}>
                    {meta.icon}
                  </Icon>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-heading truncate">
                      {item.note || item.category}
                    </p>
                    <p className="text-xs text-muted truncate">
                      {item.category}
                    </p>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <p
                      className={`text-sm font-bold ${
                        item.type === "Income"
                          ? "text-green-600"
                          : "text-red-500"
                      }`}
                    >
                      {item.type === "Income" ? "+" : "-"}
                      {fmt(item.amount)}
                    </p>
                    <p className="text-xs text-muted">{item.date}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
