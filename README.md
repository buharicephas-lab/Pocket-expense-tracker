
# Pocket Expense Tracker

A responsive expense tracking application built with React as part of the ProTech Rise Academy Week 7 assignment.

The application helps users manage daily expenses, monitor spending, filter transactions by category, and keep track of their total expenses.

## Live Demo

[View Pocket Expense Tracker](https://pocket-expense-tracker-blue.vercel.app/)

## Features

- Add expenses with a title, amount, and category.
- Delete individual expenses.
- Filter expenses by Food, Transport, Bills, and Other.
- Automatically calculate total expenses.
- Display the number of expenses and highest expense.
- Visualize spending through a category breakdown.
- Validate form inputs and display error messages.
- Save expenses using LocalStorage.
- Display an empty state when no expenses are available.
- Responsive layout for mobile, tablet, and desktop screens.
- Nigerian Naira currency formatting.

## Technologies Used

- React
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- LocalStorage
- Git and GitHub
- Vercel

## React Concepts Applied

- Functional components
- Props
- useState Hook
- useEffect Hook
- Controlled form inputs
- Conditional rendering
- List rendering with unique keys
- Immutable state updates
- Array methods: map, filter, and reduce

## Component Structure

- App.jsx — Manages application state and functionality.
- ExpenseForm.jsx — Handles expense input and validation.
- ExpenseList.jsx — Displays the filtered expenses.
- ExpenseItem.jsx — Displays individual expense details.
- Summary.jsx — Calculates and displays spending statistics.


## Screenshots

### Desktop Dashboard

![Desktop Dashboard](Screenshot/dashboard.png)

### Filtered Expenses

![Filtered Expenses](Screenshot/filtered.png)

### Mobile View

![Mobile View](Screenshot/mobile.png)

## Getting Started

Clone the repository:

```bash
git clone https://github.com/buharicephas-lab/Pocket-expense-tracker.git
```

Navigate into the project directory:

```bash
cd Pocket-expense-tracker
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## How to Use

1. Enter an expense title.
2. Enter a valid expense amount.
3. Select an expense category.
4. Click Add Expense.
5. Use the category dropdown to filter expenses.
6. Click Delete to remove an expense.
7. Refresh the page to confirm that expenses are saved.

## Deployment

The application is deployed on Vercel and connected to GitHub for automatic deployments.

## Acknowledgements

- ProTech Rise Academy for the learning opportunity and project requirements.
- ChatGPT for development assistance, debugging, responsive design improvements, and documentation support.

## Author

**Buhari Ayomide Cephas**

Computer Engineering Student | Frontend Developer in Training

[GitHub Profile](https://github.com/buharicephas-lab)

---

ProTech Rise Academy — Week 7 Project | 2026
