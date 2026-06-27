import { Link } from "react-router-dom";
import {
  formatCurrency,
  getBudgetStatus,
  getCategoryBudgetPercent,
  getStatusConfig,
} from "../utils/budgetHelpers";
import { EXPENSE_CATEGORIES, getCategoryMeta } from "../utils/categories";

const CategoryBudgetSummary = ({ budgetMap, spentByCategory }) => {
  const categoriesWithBudget = EXPENSE_CATEGORIES.filter(
    (cat) => (budgetMap[cat] || 0) > 0
  );

  if (categoriesWithBudget.length === 0) {
    return (
      <div className="card">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-base font-bold text-heading">Category Breakdown</h2>
          <Link
            to="/budget"
            className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline"
          >
            Set up
          </Link>
        </div>
        <p className="text-xs text-muted">
          Optional per-category budgets. Set them on the Budget page.
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-bold text-heading">Category Breakdown</h2>
        <Link
          to="/budget"
          className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline"
        >
          Manage
        </Link>
      </div>

      <div className="space-y-3">
        {categoriesWithBudget.map((category) => {
          const meta = getCategoryMeta(category);
          const budget = budgetMap[category];
          const spent = spentByCategory[category] || 0;
          const percent = getCategoryBudgetPercent(spent, budget);
          const status = getBudgetStatus(percent);
          const config = getStatusConfig(status);

          return (
            <div key={category} className="surface-muted rounded-2xl px-3 py-2.5">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-base shrink-0">{meta.icon}</span>
                  <span className="text-sm font-semibold text-heading truncate">
                    {meta.label}
                  </span>
                </div>
                <span
                  className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full shrink-0 ${config.badge}`}
                >
                  {config.label}
                </span>
              </div>
              <div className="flex justify-between text-xs text-muted mb-1.5">
                <span>
                  {formatCurrency(spent)} / {formatCurrency(budget)}
                </span>
                <span>{percent.toFixed(0)}%</span>
              </div>
              <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${config.bar}`}
                  style={{ width: `${Math.min(percent, 100)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryBudgetSummary;
