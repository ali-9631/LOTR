
import {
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
  findConsecutiveExpensiveMonths
} from './finance.js';

function formatAmount(amount) {
  return `${Number(amount.toFixed(2)).toString()} coins`;
}

// Display financial summary
function displaySummary() {
  const largestExpense = getLargestExpense();
  const balance = getBalance();

  document.querySelector('#totalIncome').textContent =
    formatAmount(getTotalIncome());

  document.querySelector('#totalExpenses').textContent =
    formatAmount(getTotalExpenses());

  // Display balance and update its colour
  const balanceElement = document.querySelector('#balance');

  balanceElement.textContent = formatAmount(balance);

  balanceElement.classList.remove(
    'positive',
    'negative',
    'zero'
  );

  if (balance > 0) {
    balanceElement.classList.add('positive');
  } else if (balance < 0) {
    balanceElement.classList.add('negative');
  } else {
    balanceElement.classList.add('zero');
  }

  document.querySelector('#numberOfExpenses').textContent =
    getNumberOfExpenses();

  document.querySelector('#expenseAverage').textContent =
    formatAmount(getExpenseAverage());

  document.querySelector('#largestExpense').textContent =
    largestExpense
      ? `${largestExpense.description} (${formatAmount(largestExpense.amount)})`
      : 'No expenses';
}

// Display transactions
function displayTransactions(list = transactions) {
  const transactionList = document.querySelector('#transactionList');

  transactionList.replaceChildren();

  document.querySelector('#transactionCount').textContent =
    `Showing ${list.length} transactions`;

  for (const transaction of list) {
    const row = document.createElement('tr');

const values = [
  transaction.id,
  transaction.date,
  transaction.type,
  transaction.category,
  transaction.description
];

for (const [index, value] of values.entries()) {
  const cell = document.createElement('td');
  cell.textContent = value;

  if (index === 2) {
    cell.classList.add(`${transaction.type}-amount`);
  }

  row.append(cell);
}

    // Create a separate cell for the transaction amount
    const amountCell = document.createElement('td');
    amountCell.textContent = formatAmount(transaction.amount);

    if (transaction.type === 'income') {
      amountCell.classList.add('income-amount');
    } else if (transaction.type === 'expense') {
      amountCell.classList.add('expense-amount');
    }

    row.append(amountCell);
    transactionList.append(row);
  }
}

// Filter transactions by type and description
function filterTransactions() {
  const search = document
    .querySelector('#transactionSearch')
    .value
    .toLowerCase();

  const type = document.querySelector('#typeFilter').value;

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesDescription =
      transaction.description.toLowerCase().includes(search);

    const matchesType =
      type === 'all' || transaction.type === type;

    return matchesDescription && matchesType;
  });

  displayTransactions(filteredTransactions);
}

// Add a new transaction
document
  .querySelector('#addTransactionForm')
  .addEventListener('submit', (event) => {
    event.preventDefault();

    const type = document.querySelector('#transactionType').value;
    const category = document.querySelector('#transactionCategory').value.trim();
    const amount = Number(document.querySelector('#transactionAmount').value);
    const description = document.querySelector('#transactionDescription').value.trim();
    const date = document.querySelector('#transactionDate').value;

    if (typeof category !== "string" || typeof description !== "string" || !category.trim() || !description.trim() || !Number.isFinite(amount) || amount <= 0 || !date) {
      document.querySelector('#addTransactionMessage').textContent =
        'Please enter valid transaction details';
      return;
    }

    const newTransaction = {
      id: transactions.length
        ? Math.max(...transactions.map((transaction) => transaction.id)) + 1
        : 1,
      type,
      category,
      amount,
      description,
      date
    };

    addTransaction(newTransaction);

    document.querySelector('#addTransactionMessage').textContent =
      'Transaction added successfully!';

    event.target.reset();

    displaySummary();
    filterTransactions();
  });

// Remove a transaction
document
  .querySelector('#removeTransactionForm')
  .addEventListener('submit', (event) => {
    event.preventDefault();

    const id = Number(document.querySelector('#removeTransactionId').value);

    const removed = removeTransactionById(id);

    document.querySelector('#removeTransactionMessage').textContent =
      removed
        ? `Transaction ${id} removed successfully`
        : `Transaction ${id} was not found`;

    event.target.reset();

    displaySummary();
    filterTransactions();
  });

// Search by category
document
  .querySelector('#categoryButton')
  .addEventListener('click', () => {
    const category = document.querySelector('#categorySearch').value.trim().toLowerCase();

    const results = getTransactionsByCategory(category);

    displayResults(
      '#categoryResults',
      results.map((transaction) =>
        `${transaction.date} — ${transaction.description}: ${formatAmount(transaction.amount)}`
      )
    );
  });

// Search above an amount
document
  .querySelector('#amountButton')
  .addEventListener('click', () => {
    const amount = Number(document.querySelector('#amountSearch').value);

    if (
      document.querySelector('#amountSearch').value === '' ||
      !Number.isFinite(amount) ||
      amount < 0
    ) {
      displayResults('#amountResults', ['Enter a valid amount']);
      return;
    }

    const results = getTransactionsAbove(amount);

    displayResults(
      '#amountResults',
      results.map((transaction) =>
        `${transaction.description}: ${formatAmount(transaction.amount)}`
      )
    );
  });

// Search between dates
document
  .querySelector('#dateRangeButton')
  .addEventListener('click', () => {
    const startDate = document.querySelector('#startDate').value;
    const endDate = document.querySelector('#endDate').value;

    if (!startDate || !endDate || startDate > endDate) {
      displayResults('#dateRangeResults', ['Please select a valid date range']);
      return;
    }

    const results = getTransactionsByDateRange(startDate, endDate);

    displayResults(
      '#dateRangeResults',
      results.map((transaction) =>
        `${transaction.date} — ${transaction.description}: ${formatAmount(transaction.amount)}`
      )
    );
  });

// Display transactions grouped by month
document
  .querySelector('#monthlyButton')
  .addEventListener('click', () => {
    const monthlyTransactions = getTransactionsByMonth();
    const container = document.querySelector('#monthlyResults');

    container.replaceChildren();

    for (const month in monthlyTransactions) {
      const heading = document.createElement('h3');
      heading.textContent = month;

      const list = document.createElement('ul');

      for (const transaction of monthlyTransactions[month]) {
        const item = document.createElement('li');

        item.textContent =
          `${transaction.type} — ${transaction.description}: ${formatAmount(transaction.amount)}`;

        list.append(item);
      }

      container.append(heading, list);
    }
  });

// Calculate average expense per category
document
  .querySelector('#categoryAverageButton')
  .addEventListener('click', () => {
    const averages = getAverageExpensePerCategory();

    displayResults(
      '#categoryAverageResults',
      Object.entries(averages).map(([category, average]) =>
        `${category}: ${formatAmount(average)}`
      )
    );
  });

// Find consecutive expensive months
document
  .querySelector('#expensiveMonthsButton')
  .addEventListener('click', () => {
    const thresholdInput = document.querySelector('#expenseThreshold').value;
    const threshold = Number(thresholdInput);

    if (
      thresholdInput === '' ||
      !Number.isFinite(threshold) ||
      threshold < 0
    ) {
      displayResults('#expensiveMonthsResults', ['Enter a valid threshold']);
      return;
    }

    const months = findConsecutiveExpensiveMonths(threshold);

    displayResults(
      '#expensiveMonthsResults',
      months.length
        ? months
        : ['No consecutive expensive months found']
    );
  });

// Reusable function for displaying text results
function displayResults(selector, results) {
  const list = document.querySelector(selector);

  list.replaceChildren();

  if (results.length === 0) {
    results = ['No results found.'];
  }

  for (const result of results) {
    const item = document.createElement('li');
    item.textContent = result;
    list.append(item);
  }
}

// Search and filter event listeners
document
  .querySelector('#transactionSearch')
  .addEventListener('input', filterTransactions);

document
  .querySelector('#typeFilter')
  .addEventListener('change', filterTransactions);

document
  .querySelector('#resetFilters')
  .addEventListener('click', () => {
    document.querySelector('#transactionSearch').value = '';
    document.querySelector('#typeFilter').value = 'all';

    displayTransactions();
  });

// Initial page rendering
displaySummary();
displayTransactions();
