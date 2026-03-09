let expenses = [];
let totalAmount = 0;

const categorySelect = document.getElementById('category-select');
const amountInput = document.getElementById('amount-input');
const dateInput = document.getElementById('date-input');
const budgetInput = document.getElementById('budget-input');
const budgetValue = document.getElementById('budget-value');
const remainingValue = document.getElementById('remaining-value');
const addBtn = document.getElementById('add-btn');
const clearBtn = document.getElementById('clear-btn');
const expenseTableBody = document.getElementById('expense-table-body');
const totalAmountCell = document.getElementById('total-amount');

function updateTotal() {
    totalAmount = expenses.reduce((sum, e) => sum + e.amount, 0);
    totalAmountCell.textContent = totalAmount.toFixed(2);
    updateBudgetSummary();
}

function updateBudgetSummary() {
    const budget = Number(budgetInput.value);
    if (isNaN(budget) || budget <= 0) {
        budgetValue.textContent = '0.00';
        remainingValue.textContent = '0.00';
        return;
    }

    const remaining = budget - totalAmount;
    budgetValue.textContent = budget.toFixed(2);
    remainingValue.textContent = remaining.toFixed(2);
}

function createExpenseRow(expense) {
    const row = expenseTableBody.insertRow();
    const categoryCell = row.insertCell();
    const amountCell = row.insertCell();
    const dateCell = row.insertCell();
    const actionCell = row.insertCell();

    categoryCell.textContent = expense.category;
    amountCell.textContent = expense.amount.toFixed(2);
    dateCell.textContent = expense.date;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('delete-btn');
    deleteBtn.addEventListener('click', function () {
        const idx = expenses.indexOf(expense);
        if (idx !== -1) {
            expenses.splice(idx, 1);
            expenseTableBody.removeChild(row);
            updateTotal();
        }
    });

    actionCell.appendChild(deleteBtn);
}

addBtn.addEventListener('click', function () {
    const category = categorySelect.value;
    const amount = Number(amountInput.value);
    const date = dateInput.value;

    if (category === '') {
        alert('Please select a category');
        return;
    }
    if (isNaN(amount) || amount <= 0) {
        alert('Please enter a valid amount');
        return;
    }
    if (date === '') {
        alert('Please select a date');
        return;
    }

    const newExpense = { category, amount, date };
    expenses.push(newExpense);
    createExpenseRow(newExpense);
    updateTotal();

    amountInput.value = '';
    dateInput.value = '';
    categorySelect.value = '';
});

budgetInput.addEventListener('input', function () {
    updateBudgetSummary();
});

clearBtn.addEventListener('click', function () {
    if (!confirm('Clear all expenses?')) return;
    expenses = [];
    totalAmount = 0;
    expenseTableBody.innerHTML = '';
    totalAmountCell.textContent = '0';
});

updateTotal();
