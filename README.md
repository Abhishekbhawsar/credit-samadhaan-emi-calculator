# Credit Samadhaan Loan EMI Calculator

A responsive loan EMI calculator that helps borrowers estimate a monthly payment and understand how principal and interest make up the total repayment.

## Features

- Calculate monthly EMI, total principal, total interest, and total payment.
- Separate zero-interest calculation.
- INR formatting with Indian digit grouping.
- Principal and interest breakdown bar.
- Loan amount, annual rate, and tenure validation with readable inline errors.
- Keyboard accessible controls, responsive layout, reset, and explicit recalculation.

## Technology stack

React, Vite, JavaScript ES6+, CSS3, React Hooks, and Lucide icons.

## Installation

Requires Node.js 18 or newer and npm.

```bash
npm install
```

## Run the project

```bash
npm run dev
```

For a production build and local preview:

```bash
npm run build
npm run preview
```

Lint the project with `npm run lint`.

## EMI calculation formula

For a positive monthly interest rate, the calculator uses:

```text
EMI = P × R × (1 + R)^N / ((1 + R)^N − 1)
```

`P` is the loan principal, `R` is the annual interest rate divided by 12 and 100, and `N` is the number of monthly installments. For a 0% interest rate, EMI is principal divided by the total number of installments. Total payment is EMI multiplied by installments; total interest is total payment less principal.

## Input validation

- Loan amount must be greater than zero.
- Annual interest rate must be from 0% through 50%.
- Tenure must be greater than zero and no more than 30 years.
- Tenure months are entered from 0 to 11 alongside whole years.
- Empty, negative, malformed, and out-of-range values are rejected with an inline message.

## Screenshots

Add a screenshot of the calculator here before publishing (for example, `![Loan EMI Calculator](screenshots/calculator.png)`).
