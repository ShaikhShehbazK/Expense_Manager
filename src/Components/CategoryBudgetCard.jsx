import {
  formatCurrency,
  getBudgetStatus,
  getCategoryBudgetPercent,
  getStatusConfig,
} from "../utils/budgetHelpers";
import { getCategoryMeta } from "../utils/categories";

const CategoryBudgetCard = ({
  category,
  budgetAmount,
  spent,
  draftAmount,
  onDraftChange,
  onSave,
  onSuggest,
  suggestAmount,
}) => {
  const meta = getCategoryMeta(category);
  const hasBudget = budgetAmount > 0;
  const percentUsed = getCategoryBudgetPercent(spent, budgetAmount);
  const status = hasBudget ? getBudgetStatus(percentUsed) : "unset";
  const statusConfig = getStatusConfig(status);
  const remaining = budgetAmount - spent;
  const barWidth = hasBudget ? Math.min(percentUsed, 100) : 0;

  return (
    <div
      className={`rounded-2xl border p-4 bg-white dark:bg-gray-800 shadow-sm ${statusConfig.border}`}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xl shrink-0">{meta.icon}</span>
          <div className="min-w-0">
            <p className="text-sm font-bold text-heading truncate">{meta.label}</p>
            <span
              className={`inline-block mt-1 text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full ${statusConfig.badge}`}
            >
              {statusConfig.label}
            </span>
          </div>
        </div>
        {hasBudget && (
          <p className="text-xs font-bold text-muted shrink-0">
            {percentUsed.toFixed(0)}% used
          </p>
        )}
      </div>

      {hasBudget ? (
        <div className="grid grid-cols-3 gap-2 mb-3 text-center">
          <div className="surface-muted rounded-xl p-2">
            <p className="text-[10px] text-muted uppercase tracking-wide">Budget</p>
            <p className="text-xs font-bold text-heading mt-0.5">
              {formatCurrency(budgetAmount)}
            </p>
          </div>
          <div className="surface-muted rounded-xl p-2">
            <p className="text-[10px] text-muted uppercase tracking-wide">Spent</p>
            <p className="text-xs font-bold text-red-500 mt-0.5">
              {formatCurrency(spent)}
            </p>
          </div>
          <div className="surface-muted rounded-xl p-2">
            <p className="text-[10px] text-muted uppercase tracking-wide">Left</p>
            <p
              className={`text-xs font-bold mt-0.5 ${
                remaining < 0 ? "text-red-500" : "text-green-600 dark:text-green-400"
              }`}
            >
              {formatCurrency(remaining)}
            </p>
          </div>
        </div>
      ) : (
        <p className="text-xs text-muted mb-3">
          Spent this month:{" "}
          <span className="font-semibold text-heading">{formatCurrency(spent)}</span>
        </p>
      )}

      <div className="w-full h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden mb-4">
        <div
          className={`h-full rounded-full transition-all duration-500 ${statusConfig.bar}`}
          style={{ width: `${barWidth}%` }}
        />
      </div>

      <div className="flex gap-2">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-blue-600 dark:text-blue-400">
            ₹
          </span>
          <input
            type="number"
            inputMode="decimal"
            min="0"
            placeholder={hasBudget ? String(budgetAmount) : "Set budget"}
            value={draftAmount}
            onChange={(e) => onDraftChange(category, e.target.value)}
            className="input-accent pl-8 py-2.5 text-sm"
          />
        </div>
        {suggestAmount > 0 && (
          <button
            type="button"
            onClick={() => onSuggest(category, suggestAmount)}
            title={`Suggest based on last month: ${formatCurrency(suggestAmount)}`}
            className="shrink-0 px-3 py-2 rounded-2xl border border-blue-200 dark:border-blue-800 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition"
          >
            Auto
          </button>
        )}
        <button
          type="button"
          onClick={() => onSave(category)}
          className="shrink-0 px-4 py-2 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition active:scale-95"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default CategoryBudgetCard;
