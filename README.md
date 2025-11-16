# FizzBuzz App

This is a React and TypeScript application that generates customizable FizzBuzz sequences with configurable divisors and phrases.

## Description

This application provides an interactive interface for generating FizzBuzz sequences with full customization:

- **Customizable Divisors**: Set any divisors (default: 3 and 5)
- **Custom Phrases**: Define your own phrases (default: "fizz" and "buzz")
- **Configurable Limit**: Generate sequences up to any number
- **Smart Logic**: Numbers divisible by both divisors display concatenated phrases

### How It Works

- Numbers divisible by **divisor 1 only**: display phrase 1
- Numbers divisible by **divisor 2 only**: display phrase 2
- Numbers divisible by **both divisors**: display phrase 1 + phrase 2 (concatenated)
- Numbers not divisible by either: no output (empty string)

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The application will open at `http://localhost:5173/`

### Build

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

### Linting

Run ESLint to check code quality:

```bash
npm run lint
```

## Class Structure

The application uses a clean separation between business logic and UI:

### FizzBuzz Class

The core `FizzBuzz` class (in `src/FizzBuzz.ts`) handles all business logic:

- **Constructor**: Initializes divisors and phrases
- **evaluate(num)**: Evaluates a single number
- **generate(limitNumber)**: Generates array of results from 0 to limit
- **setDivisors()**: Updates divisors with validation
- **setPhrases()**: Updates phrases
- **getConfig()**: Returns current configuration

### App Component

The `App` component (in `src/App.tsx`) provides the React UI:

- Input fields for limit, divisors, and phrases
- Generate button to trigger calculation
- Results grid displaying the sequence

![Class Structure Diagram](fizzbuzz_app_class_structure.png)

## Technologies Used

- **React 19** - UI framework
- **TypeScript 5.9** - Type safety
- **Vite 7** - Build tool and dev server
- **ESLint** - Code quality with type-aware rules
- **React-specific ESLint plugins** - Enhanced React linting

## Features

- ✅ Fully customizable divisors and phrases
- ✅ Input validation (prevents zero divisors)
- ✅ Default values for empty phrase inputs
- ✅ Responsive grid layout
- ✅ Modern light blue theme
- ✅ Type-safe TypeScript implementation
- ✅ Comprehensive ESLint configuration

## Project Structure

```
fizzbuzz-app/
├── src/
│   ├── FizzBuzz.ts       # Core business logic
│   ├── App.tsx           # Main React component
│   ├── App.css           # Component styles
│   ├── index.css         # Global styles
│   └── main.tsx          # React entry point
├── public/               # Static assets
├── index.html            # HTML template
└── package.json          # Dependencies
```

## Application Diagrams

Install the official Mermaid chart extension to view the .mmd diagrams.
A png image of the class-structure is also included.
