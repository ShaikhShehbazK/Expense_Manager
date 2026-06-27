import React from "react";

const categoryMeta = {
  Food:           { icon: "🍽️", bg: "#FEE2E2" },
  Travel:         { icon: "✈️", bg: "#DBEAFE" },
  Shopping:       { icon: "🛍️", bg: "#EDE9FE" },
  Bills:          { icon: "🧾", bg: "#F3F4F6" },
  Entertainment:  { icon: "🎬", bg: "#FEE2E2" },
  Health:         { icon: "💊", bg: "#D1FAE5" },
  Salary:         { icon: "💵", bg: "#D1FAE5" },
  Freelancing:    { icon: "💻", bg: "#EDE9FE" },
  Business:       { icon: "🏢", bg: "#ECFDF5" },
  Investment:     { icon: "📈", bg: "#D1FAE5" },
  Bonus:          { icon: "🎁", bg: "#FFF7ED" },
  Gift:           { icon: "🎀", bg: "#FDF4FF" },
  "Food & Drink": { icon: "☕", bg: "#D1FAE5" },
  Transport:      { icon: "🚗", bg: "#DBEAFE" },
  Other:          { icon: "📌", bg: "#F3F4F6" },
};

const getCategoryMeta = (cat) =>
  categoryMeta[cat] || { icon: "💳", bg: "#F3F4F6" };

const TransactionCard = ({ transaction, onDelete, onEdit }) => {
  const meta = getCategoryMeta(transaction.category);
  const isIncome = transaction.type === "Income";

  const formattedAmount =
    "₹" +
    Number(transaction.amount).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const formattedDate = transaction.date
    ? new Date(transaction.date + "T00:00:00").toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })
    : "";

  return (
    <div className="flex items-center gap-3 py-3">
      {/* Icon */}
      <div
        className="w-11 h-11 rounded-full flex items-center justify-center text-xl flex-shrink-0"
        style={{ background: meta.bg }}
      >
        {meta.icon}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-heading truncate leading-tight">
          {transaction.note || transaction.category}
        </p>
        <p className="text-xs text-muted mt-0.5">
          {formattedDate}
        </p>
      </div>

      {/* Amount */}
      <p
        className={`text-sm font-extrabold flex-shrink-0 ${
          isIncome ? "text-green-500" : "text-red-500"
        }`}
      >
        {isIncome ? "+" : "-"}{formattedAmount}
      </p>

      {/* Actions */}
      <div className="flex items-center gap-1 flex-shrink-0">
        <button
          onClick={() => onEdit(transaction)}
          aria-label="Edit"
          className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 dark:text-gray-500 hover:bg-amber-50 dark:hover:bg-amber-900/30 hover:text-amber-500 transition-colors active:scale-95"
        >
          ✏️
        </button>
        <button
          onClick={() => onDelete(transaction.id)}
          aria-label="Delete"
          className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 dark:text-gray-500 hover:bg-red-50 dark:hover:bg-red-900/30 hover:text-red-500 transition-colors active:scale-95"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default TransactionCard;