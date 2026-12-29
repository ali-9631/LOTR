import { transactions } from "./data.js";

// Add a new transaction
function addTransaction(transaction) {
  transactions.push(transaction);
}

// Calculate total income
function getTotalIncome() {
  return transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);
}

// Calculate total expenses
function getTotalExpenses() {
  return transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);
}

// Calculate current balance
function getBalance() {
  return getTotalIncome() - getTotalExpenses();
}

// Get transactions belonging to a category
function getTransactionsByCategory(category) {
  return transactions.filter((transaction) =>
    transaction.category.toLowerCase().includes(category.trim().toLowerCase()),
  );
}

// Find the largest expense
function getLargestExpense() {
  let largestExpense = null;

  for (const transaction of transactions) {
    if (
      transaction.type === "expense" &&
      (largestExpense === null || transaction.amount > largestExpense.amount)
    ) {
      largestExpense = transaction;
    }
  }

  return largestExpense;
}

// Count the number of expenses
function getNumberOfExpenses() {
  let count = 0;

  for (const transaction of transactions) {
    if (transaction.type === "expense") {
      count++;
    }
  }

  return count;
}

// Get transactions above a specified amount
function getTransactionsAbove(amount) {
  return transactions.filter((transaction) => transaction.amount > amount);
}

// Calculate average expense
function getExpenseAverage() {
  const expenses = transactions.filter(
    (transaction) => transaction.type === "expense",
  );

  if (expenses.length === 0) {
    return 0;
  }

  const total = expenses.reduce(
    (sum, transaction) => sum + transaction.amount,
    0,
  );

  return total / expenses.length;
}

// Get transactions within a date range
function getTransactionsByDateRange(startDate, endDate) {
  return transactions.filter((transaction) => {
    const date = new Date(transaction.date);
    return date >= new Date(startDate) && date <= new Date(endDate);
  });
}

// Group transactions by month
function getTransactionsByMonth() {
  const monthlyTransactions = {};

  for (const transaction of transactions) {
    const month = transaction.date.slice(0, 7);

    if (!monthlyTransactions[month]) {
      monthlyTransactions[month] = [];
    }

    monthlyTransactions[month].push(transaction);
  }

  return monthlyTransactions;
}

// Calculate average expense for each category
function getAverageExpensePerCategory() {
  const categoryTotals = {};
  const categoryCounts = {};

  for (const transaction of transactions) {
    if (transaction.type === "expense") {
      const category = transaction.category;

      categoryTotals[category] =
        (categoryTotals[category] || 0) + transaction.amount;

      categoryCounts[category] = (categoryCounts[category] || 0) + 1;
    }
  }

  const averages = {};

  for (const category in categoryTotals) {
    averages[category] = categoryTotals[category] / categoryCounts[category];
  }

  return averages;
}

// Remove a transaction by ID
function removeTransactionById(id) {
  const index = transactions.findIndex((transaction) => transaction.id === id);

  if (index === -1) {
    return false;
  }

  transactions.splice(index, 1);
  return true;
}

// Find consecutive months with expenses above a threshold
function findConsecutiveExpensiveMonths(threshold) {
  const monthlyTransactions = getTransactionsByMonth();
  const months = Object.keys(monthlyTransactions).sort();

  const expensiveMonths = [];

  for (const month of months) {
    const monthlyExpenses = monthlyTransactions[month]
      .filter((transaction) => transaction.type === "expense")
      .reduce((total, transaction) => total + transaction.amount, 0);

    if (monthlyExpenses > threshold) {
      expensiveMonths.push(month);
    }
  }

  const consecutiveMonths = [];

  for (let i = 0; i < expensiveMonths.length - 1; i++) {
    const currentMonth = new Date(`${expensiveMonths[i]}-01`);
    const nextMonth = new Date(`${expensiveMonths[i + 1]}-01`);

    const monthDifference =
      (nextMonth.getFullYear() - currentMonth.getFullYear()) * 12 +
      nextMonth.getMonth() -
      currentMonth.getMonth();

    if (monthDifference === 1) {
      consecutiveMonths.push(expensiveMonths[i], expensiveMonths[i + 1]);
    }
  }

  return [...new Set(consecutiveMonths)];
}

// Export functions and transactions
export {
  transactions,
  addTransaction,
  getTotalIncome,
  getTotalExpenses,
  getBalance,
  getTransactionsByCategory,
  getLargestExpense,
  getNumberOfExpenses,
  getTransactionsAbove,
  getExpenseAverage,
  getTransactionsByDateRange,
  getTransactionsByMonth,
  getAverageExpensePerCategory,
  removeTransactionById,
  findConsecutiveExpensiveMonths,
};
