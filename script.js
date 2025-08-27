// Expense Tracker JavaScript

// Global variables
let transactions = [];
let categoryChart = null;
let trendsChart = null;

// DOM Elements
const transactionForm = document.getElementById('transactionForm');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const typeSelect = document.getElementById('type');
const categorySelect = document.getElementById('category');
const dateInput = document.getElementById('date');
const transactionsList = document.getElementById('transactionsList');
const filterType = document.getElementById('filterType');
const sortBy = document.getElementById('sortBy');
const deleteModal = document.getElementById('deleteModal');
const confirmDeleteBtn = document.getElementById('confirmDelete');
const cancelDeleteBtn = document.getElementById('cancelDelete');

// Summary elements
const totalIncomeEl = document.getElementById('totalIncome');
const totalExpensesEl = document.getElementById('totalExpenses');
const netBalanceEl = document.getElementById('netBalance');

// Chart elements
const categoryChartEl = document.getElementById('categoryChart');
const trendsChartEl = document.getElementById('trendsChart');

// Category options
const incomeCategories = document.getElementById('incomeCategories');
const expenseCategories = document.getElementById('expenseCategories');

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    loadTransactions();
    updateSummary();
    updateCharts();
    displayTransactions();
    setDefaultDate();
    
    // Event listeners
    transactionForm.addEventListener('submit', handleAddTransaction);
    typeSelect.addEventListener('change', handleTypeChange);
    filterType.addEventListener('change', displayTransactions);
    sortBy.addEventListener('change', displayTransactions);
    cancelDeleteBtn.addEventListener('click', closeDeleteModal);
    
    // Close modal when clicking outside
    deleteModal.addEventListener('click', function(e) {
        if (e.target === deleteModal) {
            closeDeleteModal();
        }
    });
});

// Set default date to today
function setDefaultDate() {
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
}

// Handle type change to show relevant categories
function handleTypeChange() {
    const selectedType = typeSelect.value;
    categorySelect.value = '';
    
    if (selectedType === 'income') {
        incomeCategories.style.display = 'block';
        expenseCategories.style.display = 'none';
    } else if (selectedType === 'expense') {
        incomeCategories.style.display = 'none';
        expenseCategories.style.display = 'block';
    } else {
        incomeCategories.style.display = 'none';
        expenseCategories.style.display = 'none';
    }
}

// Handle form submission
function handleAddTransaction(e) {
    e.preventDefault();
    
    const description = descriptionInput.value.trim();
    const amount = parseFloat(amountInput.value);
    const type = typeSelect.value;
    const category = categorySelect.value;
    const date = dateInput.value;
    
    if (!description || !amount || !type || !category || !date) {
        alert('Please fill in all fields');
        return;
    }
    
    if (amount <= 0) {
        alert('Amount must be greater than 0');
        return;
    }
    
    const transaction = {
        id: Date.now().toString(),
        description,
        amount,
        type,
        category,
        date,
        timestamp: new Date().toISOString()
    };
    
    transactions.push(transaction);
    saveTransactions();
    updateSummary();
    updateCharts();
    displayTransactions();
    
    // Reset form
    transactionForm.reset();
    setDefaultDate();
    handleTypeChange();
    
    // Show success message
    showNotification('Transaction added successfully!', 'success');
}

// Save transactions to localStorage
function saveTransactions() {
    localStorage.setItem('expenseTrackerTransactions', JSON.stringify(transactions));
}

// Load transactions from localStorage
function loadTransactions() {
    const saved = localStorage.getItem('expenseTrackerTransactions');
    if (saved) {
        transactions = JSON.parse(saved);
    }
}

// Update summary cards
function updateSummary() {
    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
    
    const expenses = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
    
    const balance = income - expenses;
    
    totalIncomeEl.textContent = formatCurrency(income);
    totalExpensesEl.textContent = formatCurrency(expenses);
    netBalanceEl.textContent = formatCurrency(balance);
    
    // Update balance color
    if (balance >= 0) {
        netBalanceEl.style.color = '#4CAF50';
    } else {
        netBalanceEl.style.color = '#f44336';
    }
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 2
    }).format(amount);
}

// Display transactions
function displayTransactions() {
    let filteredTransactions = [...transactions];
    
    // Apply filter
    const filterValue = filterType.value;
    if (filterValue !== 'all') {
        filteredTransactions = filteredTransactions.filter(t => t.type === filterValue);
    }
    
    // Apply sorting
    const sortValue = sortBy.value;
    filteredTransactions.sort((a, b) => {
        switch (sortValue) {
            case 'date-desc':
                return new Date(b.date) - new Date(a.date);
            case 'date-asc':
                return new Date(a.date) - new Date(b.date);
            case 'amount-desc':
                return b.amount - a.amount;
            case 'amount-asc':
                return a.amount - b.amount;
            default:
                return new Date(b.date) - new Date(a.date);
        }
    });
    
    if (filteredTransactions.length === 0) {
        transactionsList.innerHTML = `
            <div class="no-transactions">
                <i class="fas fa-inbox"></i>
                <p>No transactions found. ${filterValue === 'all' ? 'Add your first transaction above!' : 'Try changing the filter.'}</p>
            </div>
        `;
        return;
    }
    
    transactionsList.innerHTML = filteredTransactions.map(transaction => `
        <div class="transaction-item">
            <div class="transaction-info">
                <div class="transaction-description">${transaction.description}</div>
                <div class="transaction-details">
                    ${getCategoryDisplayName(transaction.category)} • ${formatDate(transaction.date)}
                </div>
            </div>
            <div class="transaction-amount ${transaction.type}">
                ${transaction.type === 'income' ? '+' : '-'}${formatCurrency(transaction.amount)}
            </div>
            <div class="transaction-actions">
                <button class="btn-delete" onclick="showDeleteModal('${transaction.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// Get category display name
function getCategoryDisplayName(category) {
    const categoryMap = {
        'salary': 'Salary',
        'freelance': 'Freelance',
        'business': 'Business',
        'investment': 'Investment',
        'other-income': 'Other Income',
        'food': 'Food & Dining',
        'transportation': 'Transportation',
        'shopping': 'Shopping',
        'entertainment': 'Entertainment',
        'bills': 'Bills & Utilities',
        'healthcare': 'Healthcare',
        'education': 'Education',
        'travel': 'Travel',
        'other-expense': 'Other Expense'
    };
    return categoryMap[category] || category;
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Show delete modal
function showDeleteModal(transactionId) {
    deleteModal.style.display = 'block';
    confirmDeleteBtn.onclick = () => deleteTransaction(transactionId);
}

// Close delete modal
function closeDeleteModal() {
    deleteModal.style.display = 'none';
    confirmDeleteBtn.onclick = null;
}

// Delete transaction
function deleteTransaction(transactionId) {
    transactions = transactions.filter(t => t.id !== transactionId);
    saveTransactions();
    updateSummary();
    updateCharts();
    displayTransactions();
    closeDeleteModal();
    showNotification('Transaction deleted successfully!', 'success');
}

// Update charts
function updateCharts() {
    updateCategoryChart();
    updateTrendsChart();
}

// Update category chart (expenses only)
function updateCategoryChart() {
    const expenseTransactions = transactions.filter(t => t.type === 'expense');
    
    if (expenseTransactions.length === 0) {
        if (categoryChart) {
            categoryChart.destroy();
            categoryChart = null;
        }
        categoryChartEl.style.display = 'none';
        return;
    }
    
    categoryChartEl.style.display = 'block';
    
    // Group expenses by category
    const categoryData = {};
    expenseTransactions.forEach(transaction => {
        const category = getCategoryDisplayName(transaction.category);
        categoryData[category] = (categoryData[category] || 0) + transaction.amount;
    });
    
    const labels = Object.keys(categoryData);
    const data = Object.values(categoryData);
    const colors = [
        '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0',
        '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF',
        '#4BC0C0', '#FF6384'
    ];
    
    if (categoryChart) {
        categoryChart.destroy();
    }
    
    categoryChart = new Chart(categoryChartEl, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: colors.slice(0, labels.length),
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = formatCurrency(context.parsed);
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

// Update trends chart
function updateTrendsChart() {
    if (transactions.length === 0) {
        if (trendsChart) {
            trendsChart.destroy();
            trendsChart = null;
        }
        trendsChartEl.style.display = 'none';
        return;
    }
    
    trendsChartEl.style.display = 'block';
    
    // Group transactions by month
    const monthlyData = {};
    
    transactions.forEach(transaction => {
        const date = new Date(transaction.date);
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        
        if (!monthlyData[monthKey]) {
            monthlyData[monthKey] = { income: 0, expenses: 0 };
        }
        
        if (transaction.type === 'income') {
            monthlyData[monthKey].income += transaction.amount;
        } else {
            monthlyData[monthKey].expenses += transaction.amount;
        }
    });
    
    // Sort months and prepare data
    const sortedMonths = Object.keys(monthlyData).sort();
    const labels = sortedMonths.map(month => {
        const [year, monthNum] = month.split('-');
        const date = new Date(year, monthNum - 1);
        return date.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });
    });
    
    const incomeData = sortedMonths.map(month => monthlyData[month].income);
    const expenseData = sortedMonths.map(month => monthlyData[month].expenses);
    
    if (trendsChart) {
        trendsChart.destroy();
    }
    
    trendsChart = new Chart(trendsChartEl, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Income',
                    data: incomeData,
                    borderColor: '#4CAF50',
                    backgroundColor: 'rgba(76, 175, 80, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Expenses',
                    data: expenseData,
                    borderColor: '#f44336',
                    backgroundColor: 'rgba(244, 67, 54, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ${formatCurrency(context.parsed.y)}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return formatCurrency(value);
                        }
                    }
                }
            },
            interaction: {
                mode: 'nearest',
                axis: 'x',
                intersect: false
            }
        }
    });
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 1001;
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 500;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Export data functionality (bonus feature)
function exportData() {
    const dataStr = JSON.stringify(transactions, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'expense-tracker-data.json';
    link.click();
    URL.revokeObjectURL(url);
}

// Import data functionality (bonus feature)
function importData(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const importedData = JSON.parse(e.target.result);
            if (Array.isArray(importedData)) {
                transactions = importedData;
                saveTransactions();
                updateSummary();
                updateCharts();
                displayTransactions();
                showNotification('Data imported successfully!', 'success');
            } else {
                throw new Error('Invalid data format');
            }
        } catch (error) {
            alert('Error importing data. Please check the file format.');
        }
    };
    reader.readAsText(file);
}

