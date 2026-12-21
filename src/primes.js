/**
 * Determines whether a number is prime.
 *
 * @param {number} number - Number to check.
 * @returns {boolean} True when the number is prime.
 */
export function isPrime(number) {
    if (Number.isInteger(number) == false || number < 2) {
        return false;
    }

    // Test divisibility only against smaller positive integers.
    for (let index = 2; index < number; index++) {
        if (number % index === 0) {
            return false;
        }
    }

    return true;
}

/**
 * Generates the requested quantity of primes in ascending order.
 *
 * @param {number} numberOfPrimes - Number of prime values to generate.
 * @returns {number[]} Generated prime numbers.
 */
export function generatePrimes(numberOfPrimes) {
    let primeNumbersList = [];

    let currentPosition = 2;

    // Continue until the requested number of primes has been found.
    while (primeNumbersList.length < numberOfPrimes) {
        if (isPrime(currentPosition)) {
            primeNumbersList.push(currentPosition);
        }

        currentPosition++;
    }

    return primeNumbersList;
}