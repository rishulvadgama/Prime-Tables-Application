# Prime Tables

A command-line application that generates a multiplication table using the first N prime numbers. The application was developed using JavaScript and Node.js.

## Prerequisites

- Node.js (developed using v24.11.1)
- npm
- Git (if cloning the repository)

The application uses built-in Node.js modules and does not require any third-party dependencies.

## Running the application

Open a terminal in the project directory and run:

```bash
npm start
```

Enter a positive whole number to specify how many prime numbers to include in the multiplication table. Invalid input is rejected and the user is prompted to try again.

The application allows multiple tables to be generated without restarting. Press `Ctrl+C` to exit.

### Example output

Entering `3` generates the following multiplication table:

```text
    |   2|   3|   5
   2|   4|   6|  10
   3|   6|   9|  15
   5|  10|  15|  25
```

The first row and column contain the prime numbers, and each remaining cell contains the product of its corresponding row and column. The resulting table contains N + 1 rows and N + 1 columns.

## Project structure

```text
prime-tables/
├── src/
│   ├── index.js
│   ├── validation.js
│   ├── primes.js
│   └── multiplicationTable.js
├── tests/
│   ├── validation.test.js
│   ├── primes.test.js
│   └── multiplicationTable.test.js
├── .gitignore
├── package.json
└── README.md
```

- `index.js` — manages user input and the application flow.
- `validation.js` — validates that the supplied number is a positive whole number.
- `primes.js` — generates the required list of prime numbers.
- `multiplicationTable.js` — generates and prints the multiplication table.
- `tests/` — contains unit tests for validation, prime generation, table generation and output formatting.

## Prime generation

Prime generation is kept separate from multiplication table generation. This allows the prime generation algorithm to be maintained or replaced without changing how the table is generated or displayed.

## Running unit tests

The project uses Node.js's built-in test runner and assertion module.

```bash
npm test
```

The tests cover valid and invalid inputs, prime number identification, prime list generation, multiplication table dimensions and values, and console output formatting.

To view the test coverage report, run:

```bash
npm run coverage
```

## Performance and limitations

The multiplication table has O(N²) time and space complexity because every prime number is multiplied by every other prime number and the results are stored in a two-dimensional array.

The table is printed one row at a time rather than constructing a single large formatted string. This reduces the additional memory required when formatting the output. Column widths are calculated dynamically so that values remain aligned as the numbers increase in size.

Very large inputs can still require significant memory and processing time due to the size of the generated table and console output.

## What I am pleased with

I am pleased with how I have separated the application into smaller modules, each with its own responsibility. This makes the code easier to read, maintain, test and extend without introducing unnecessary complexity.

I am also pleased with the unit tests and how they helped me identify and resolve issues during development, particularly around input validation. Printing the table row by row was another useful improvement, as it reduced the additional memory required to format larger tables.

## What I would do with more time

- Generate and print individual table rows without storing the entire multiplication table in memory.
- Add automated performance benchmarks for larger prime lists.
- Introduce an exit command so users can close the application without pressing `Ctrl+C`.
- Develop a graphical user interface for the application.

## Author

Rishul Vadgama with use of Artifical Intelligence.