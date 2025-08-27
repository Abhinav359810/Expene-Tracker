# Expense Tracker - Budget Manager 💰

A modern, feature-rich expense tracking application built with HTML, CSS, and JavaScript. Track your income and expenses, visualize spending patterns with interactive charts, and manage your budget effectively.

## Features ✨

- **💸 Transaction Management**: Add, view, and delete income and expense transactions
- **📊 Data Visualization**: Interactive charts showing expenses by category and monthly trends
- **💾 Local Storage**: All data persists locally in your browser
- **🔍 Filtering & Sorting**: Filter by transaction type and sort by date or amount
- **📱 Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **🎨 Modern UI**: Clean, intuitive interface with smooth animations
- **📈 Real-time Updates**: Summary cards and charts update automatically
- **🗂️ Category Management**: Predefined categories for both income and expenses

## Demo 🚀

![Expense Tracker Screenshot](https://via.placeholder.com/800x500/667eea/ffffff?text=Expense+Tracker+Demo)

## Technologies Used 🛠️

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with flexbox, grid, gradients, and animations
- **JavaScript (ES6+)**: Dynamic functionality and data management
- **Chart.js**: Interactive charts for data visualization
- **LocalStorage API**: Client-side data persistence
- **Font Awesome**: Beautiful icons

## Getting Started 🏁

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server setup required - runs entirely in the browser!

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/expense-tracker.git
   cd expense-tracker
   ```

2. **Open the application**
   - Simply open `index.html` in your web browser
   - Or use a local server for better experience:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

3. **Start tracking your expenses!**
   - Add your first transaction using the form
   - Watch the charts and summary update automatically

## Usage 📱

### Adding Transactions

1. Fill in the transaction details:
   - **Description**: What was the transaction for?
   - **Amount**: How much money (in ₹)?
   - **Type**: Income or Expense
   - **Category**: Select from predefined categories
   - **Date**: When did the transaction occur?

2. Click "Add Transaction" to save

### Viewing Data

- **Summary Cards**: See total income, expenses, and net balance at the top
- **Charts**: Visual breakdown of expenses by category and monthly trends
- **Transaction List**: Detailed list of all transactions with filtering options

### Managing Transactions

- **Filter**: Show all transactions, income only, or expenses only
- **Sort**: Order by date (newest/oldest first) or amount (high/low)
- **Delete**: Remove individual transactions using the delete button

## File Structure 📁

```
expense-tracker/
├── index.html          # Main HTML file
├── style.css           # CSS styles and animations
├── script.js           # JavaScript functionality
├── README.md           # Project documentation
├── LICENSE             # MIT License
└── .gitignore          # Git ignore file
```

## Features in Detail 🔍

### Transaction Categories

**Income Categories:**
- Salary
- Freelance
- Business
- Investment
- Other Income

**Expense Categories:**
- Food & Dining
- Transportation
- Shopping
- Entertainment
- Bills & Utilities
- Healthcare
- Education
- Travel
- Other Expense

### Data Visualization

**Expenses by Category Chart:**
- Interactive doughnut chart
- Shows percentage breakdown of expenses
- Hover for detailed information
- Automatically updates when transactions are added/removed

**Monthly Trends Chart:**
- Line chart showing income vs expenses over time
- Helps identify spending patterns
- Useful for budget planning

### Data Persistence

- All data is stored locally using browser's LocalStorage
- Data persists between browser sessions
- No account creation or login required
- Data remains private on your device

## Browser Support 🌐

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing 🤝

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License 📄

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments 🙏

- [Chart.js](https://www.chartjs.org/) for the beautiful charts
- [Font Awesome](https://fontawesome.com/) for the icons
- Inspired by modern expense tracking applications

## Future Enhancements 🚀

- [ ] Export data to CSV/PDF
- [ ] Import data from bank statements
- [ ] Budget setting and alerts
- [ ] Recurring transactions
- [ ] Multiple currency support
- [ ] Dark/light theme toggle
- [ ] Data backup and sync
- [ ] Advanced reporting features
- [ ] Mobile app version

## Troubleshooting 🔧

### Common Issues

**Data not saving:**
- Ensure your browser supports LocalStorage
- Check if you're in private/incognito mode (data won't persist)
- Clear browser cache and try again

**Charts not displaying:**
- Check your internet connection (Chart.js loads from CDN)
- Ensure JavaScript is enabled in your browser
- Try refreshing the page

**Layout issues:**
- Update to a modern browser version
- Check if CSS is loading properly
- Try clearing browser cache

## Contact 📧

If you have any questions or suggestions, feel free to reach out!

---

**Happy budgeting! 💰**

