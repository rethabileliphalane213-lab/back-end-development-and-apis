function isPrime(num) {
    if (num <= 1) {
        return false;
    }

    if (num % 2 === 0 && num !== 2) {
        return false;
    }

    let index = num - 1;
    let primeArrayCheck = [];
    let prime = false;

    while (index > 1) {
        if (num % index === 0) {
            prime = false;
            primeArrayCheck.push(prime);
            index--;
        } else {
            prime = true;
            primeArrayCheck.push(prime);
            index--;
        }
    }

    return primeArrayCheck.includes(false) ? false : true;
}

module.exports = {
    isPrime
};

