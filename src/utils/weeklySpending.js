const parseTransactionDate = (dateStr) => {
  if (!dateStr) return null;
  const date = new Date(`${dateStr}T12:00:00`);
  return Number.isNaN(date.getTime()) ? null : date;
};

/** Returns Monday 00:00:00 – Sunday 23:59:59 for the week containing referenceDate. */
export const getWeekRange = (referenceDate = new Date()) => {
  const date = new Date(referenceDate);
  const daysSinceMonday = (date.getDay() + 6) % 7;

  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - daysSinceMonday);

  const end = new Date(start);
  end.setDate(end.getDate() + 6);
  end.setHours(23, 59, 59, 999);

  return { start, end };
};

const getExpenseTotalInRange = (transactions, start, end) =>
  transactions
    .filter((t) => t.type === "Expense")
    .reduce((sum, t) => {
      const date = parseTransactionDate(t.date);
      if (!date || date < start || date > end) return sum;
      return sum + t.amount;
    }, 0);

/**
 * Compares expense totals for the current week (Mon–Sun) vs the previous week.
 * @returns {{ type: 'more'|'less'|'same'|'insufficient', percentage: number|null, message: string, currentWeekTotal: number, previousWeekTotal: number }}
 */
export const getWeeklySpendingInsight = (transactions, referenceDate = new Date()) => {
  const { start: currentStart, end: currentEnd } = getWeekRange(referenceDate);

  const previousStart = new Date(currentStart);
  previousStart.setDate(previousStart.getDate() - 7);
  const previousEnd = new Date(currentEnd);
  previousEnd.setDate(previousEnd.getDate() - 7);

  const currentWeekTotal = getExpenseTotalInRange(transactions, currentStart, currentEnd);
  const previousWeekTotal = getExpenseTotalInRange(transactions, previousStart, previousEnd);

  if (previousWeekTotal === 0) {
    return {
      type: "insufficient",
      percentage: null,
      message: "Not enough data to compare weekly spending.",
      currentWeekTotal,
      previousWeekTotal,
    };
  }

  if (currentWeekTotal === previousWeekTotal) {
    return {
      type: "same",
      percentage: 0,
      message: "Your spending is the same as last week.",
      currentWeekTotal,
      previousWeekTotal,
    };
  }

  const percentage = Math.round(
    (Math.abs(currentWeekTotal - previousWeekTotal) / previousWeekTotal) * 100
  );

  if (currentWeekTotal > previousWeekTotal) {
    return {
      type: "more",
      percentage,
      message: `You spent ${percentage}% more this week than last week.`,
      currentWeekTotal,
      previousWeekTotal,
    };
  }

  return {
    type: "less",
    percentage,
    message: `You spent ${percentage}% less this week than last week.`,
    currentWeekTotal,
    previousWeekTotal,
  };
};
