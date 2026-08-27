const { __esModule } = require("@babel/generator");

function isPrime(num) {
    if (num < 2) {
        return false
    }
    for (let divisor = 2; divisor < num - 1; divisor++) {
        if (num % divisor === 0) {
            return false;
        }
    }
    return true
}

module.exports = {
    isPrime,
}