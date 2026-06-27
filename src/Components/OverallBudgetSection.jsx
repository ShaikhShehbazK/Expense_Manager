import {
  formatCurrency,
  getBudgetStatus,
  getCategoryBudgetPercent,
  getStatusConfig,
  getMonthLabel,
} from "../utils/budgetHelpers";

const OverallBudgetSection = ({
  budgetAmount,
  monthExpense,
  monthKey,
  editable = false,
  budgetInput = "",
  onBudgetInputChange,
  onSave,
}) => {
  const remaining = budgetAmount - monthExpense;
  const percentUsed = getCategoryBudgetPercent(monthExpense, budgetAmount);
  const status = budgetAmount > 0 ? getBudgetStatus(percentUsed) : "unset";
  const statusConfig = getStatusConfig(status);
  const barWidth = budgetAmount > 0 ? Math.min(percentUsed, 100) : 0;

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="label-caps">Overall Monthly Budget</p>
          <p className="text-sm font-semibold text-heading mt-1">
            {getMonthLabel(monthKey)}
          </p>
        </div>
        {budgetAmount > 0 && (
          <span
            className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-1 rounded-full ${statusConfig.badge}`}
          >
            {statusConfig.label}
          </span>
        )}
      </div>

      {editable && (
        <>
          <div className="flex items-center gap-1 border-b-2 border-gray-100 dark:border-gray-600 pb-3 mb-4 focus-within:border-blue-500 transition-colors">
            <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">₹</span>
            <input
              type="number"
              inputMode="decimal"
              placeholder={budgetAmount > 0 ? String(budgetAmount) : "0"}
              value={budgetInput}
              onChange={(e) => onBudgetInputChange(e.target.value)}
              className="text-3xl font-extrabold text-heading bg-transparent outline-none w-full placeholder-gray-400 dark:placeholder-gray-500"
            />
          </div>
          <button type="button" onClick={onSave} className="btn-primary mb-4">
            Save Overall Budget
          </button>
        </>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
        <div className="surface-muted rounded-2xl p-3">
          <p className="text-xs text-muted">Total Budget</p>
          <p className="text-lg font-extrabold text-heading mt-1">
            {formatCurrency(budgetAmount)}
          </p>
        </div>
        <div className="surface-muted rounded-2xl p-3">
          <p className="text-xs text-muted">Spent</p>
          <p className="text-lg font-extrabold text-red-500 mt-1">
            {formatCurrency(monthExpense)}
          </p>
        </div>
        <div
          className={`rounded-2xl p-3 col-span-2 sm:col-span-1 text-white shadow-sm ${
            remaining >= 0 ? "bg-blue-600" : "bg-red-500"
          }`}
        >
          <p className="text-xs font-medium opacity-80">Remaining</p>
          <p className="text-lg font-extrabold mt-1">{formatCurrency(remaining)}</p>
        </div>
      </div>

      <div className="w-full h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            budgetAmount > 0 ? statusConfig.bar : "bg-gray-300 dark:bg-gray-600"
          }`}
          style={{ width: `${barWidth}%` }}
        />
      </div>
      <p className="text-xs text-muted mt-2">
        {budgetAmount > 0
          ? `${percentUsed.toFixed(0)}% of your monthly limit used`
          : "Set your overall budget below to start tracking"}
      </p>
    </div>
  );
};

export default OverallBudgetSection;
