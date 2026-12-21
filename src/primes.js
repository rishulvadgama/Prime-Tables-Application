export function isPrime(number) {
    if (Number.isInteger(number) == false || number < 2) {
        return false;
    }

    for (let index = 2; index < number; index++) {
        if (number % index === 0) {
            return false;
        }
    }

    return true;
}

export function generatePrimes(numberOfPrimes) {
    let primeNumbersList = [];

    let currentPosition = 2;

    while (primeNumbersList.length < numberOfPrimes) {
        if (isPrime(currentPosition)) {
            primeNumbersList.push(currentPosition);
        }

        currentPosition++;
    }

    return primeNumbersList;
}