// DOM Element Selectors

const budgetForm = document.getElementById('budget-form');

const expenseForm = document.getElementById('expense-form');

const budgetInput = document.getElementById('budget-input');

const expenseTitle = document.getElementById('expense-title');

const expenseAmount = document.getElementById('expense-amount');

const totalBudget = document.getElementById('total-budget');

const totalExpense = document.getElementById('total-expense');

const balanceAmount = document.getElementById('balance-amount');

const expenseList = document.getElementById('expense-list');



// State Variables

let budgetValue = 0;

let expenses = [];

let editId = null;



// Helper Functions

function formatCurrency(value) {

  return Number(value).toFixed(2);

}



// Update Summary

function updateSummary() {

  const expenseSum = expenses.reduce((sum, item) => sum + item.amount, 0);

  const balance = budgetValue - expenseSum;



  totalBudget.textContent = formatCurrency(budgetValue);

  totalExpense.textContent = formatCurrency(expenseSum);

  balanceAmount.textContent = formatCurrency(balance);

  balanceAmount.style.color = balance < 0 ? '#ea5455' : '#ffffff';

}



// Render Expenses

function renderExpenses() {

  expenseList.innerHTML = '';

  if (expenses.length === 0) {

    expenseList.innerHTML = '<li class="expense-item"><p class="expense-name">No expenses yet.</p></li>';

    return;

  }



  expenses.forEach((expense) => {

    const item = document.createElement('li');

    item.className = 'expense-item';

    item.innerHTML = `

      <div class="expense-meta">

        <span class="expense-color"></span>

        <p class="expense-name">${expense.title}</p>

      </div>

      <p class="expense-cost">${formatCurrency(expense.amount)}</p>

      <div class="actions">

        <button class="btn-icon edit" data-id="${expense.id}" title="Edit">&#9998;</button>

        <button class="btn-icon delete" data-id="${expense.id}" title="Delete">&#128465;</button>

      </div>

    `;

    expenseList.appendChild(item);

  });

}



// Reset Expense Form

function resetExpenseForm() {

  expenseTitle.value = '';

  expenseAmount.value = '';

  editId = null;

}



// Event Listeners

budgetForm.addEventListener('submit', (event) => {

  event.preventDefault();

  const value = Number(budgetInput.value);

  if (value >= 0) {

    budgetValue = value;

    updateSummary();

    budgetInput.value = '';

  }

});



expenseForm.addEventListener('submit', (event) => {

  event.preventDefault();

  const title = expenseTitle.value.trim();

  const amount = Number(expenseAmount.value);



  if (title === '' || amount <= 0) return;



  if (editId) {

    expenses = expenses.map((item) =>

      item.id === editId ? { ...item, title, amount } : item

    );

  } else {

    expenses.push({

      id: Date.now().toString(),

      title,

      amount,

    });

  }



  updateSummary();

  renderExpenses();

  resetExpenseForm();

});



expenseList.addEventListener('click', (event) => {

  const target = event.target;

  if (!target.matches('button')) return;



  const id = target.dataset.id;

  if (target.classList.contains('edit')) {

    const expense = expenses.find((item) => item.id === id);

    if (!expense) return;

    expenseTitle.value = expense.title;

    expenseAmount.value = expense.amount;

    editId = id;

  }



  if (target.classList.contains('delete')) {

    expenses = expenses.filter((item) => item.id !== id);

    updateSummary();

    renderExpenses();

  }

});



renderExpenses();

updateSummary();