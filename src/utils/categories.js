export const EXPENSE_CATEGORIES = [
  "Food",
  "Travel",
  "Shopping",
  "Bills",
  "Entertainment",
  "Health",
  "Transport",
  "Other",
];

export const CATEGORY_META = {
  Food:          { icon: "🍽️", label: "Food & Dining" },
  Travel:        { icon: "✈️", label: "Travel" },
  Shopping:      { icon: "🛍️", label: "Shopping" },
  Bills:         { icon: "⚡", label: "Bills & Utilities" },
  Entertainment: { icon: "🎬", label: "Entertainment" },
  Health:        { icon: "💊", label: "Health" },
  Transport:     { icon: "🚗", label: "Transport" },
  Other:         { icon: "📌", label: "Other" },
};

export const getCategoryMeta = (category) =>
  CATEGORY_META[category] || { icon: "💳", label: category };
