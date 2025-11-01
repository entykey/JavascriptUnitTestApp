# JavaScript Unit Test App

A comprehensive JavaScript application with Jest unit testing framework.

## Features

- Calculator with advanced mathematical operations
- User management service
- Product inventory service
- String utility functions
- Comprehensive test coverage
- Performance testing

## Project Structure
```
JavascriptUnitTestApp/
├── src/
│ ├── utils/
│ │ ├── calculator.js
│ │ └── stringUtils.js
│ ├── services/
│ │ ├── userService.js
│ │ └── productService.js
│ └── index.js
├── tests/
│ ├── unit/
│ ├── integration/
│ └── performance/
├── package.json
└── README.md
```

## Installation

```bash
npm install
```

## Running the Application
```bash
# Run main application
npm start

# Run in development mode with auto-reload
npm run dev
```
## Testing
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage report
npm run test:coverage
Test Commands for n8n AI Agent
bash
# Clean installation
npm ci

# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Run specific test file
npx jest tests/unit/calculator.test.js

# Run tests matching a pattern
npx jest --testNamePattern="add"
```
## Test Coverage
The project includes:
* Unit tests for all utility functions and services
* Integration tests for complex workflows
* Performance tests for critical operations
* Error handling and edge case testing

Technologies Used
* Jest - Testing framework
* Babel - JavaScript compiler
* Node.js - Runtime environment