
export const MONEY_VALUES = [
    0.01,
    1,
    5,
    10,
    25,
    50,
    75,
    100,
    200,
    300,
    400,
    500,
    750,
    1000,
    5000,
    10000,
    25000,
    50000,
    75000,
    100000,
    200000,
    300000,
    400000,
    500000,
    750000,
    1000000
];

const sum = MONEY_VALUES.reduce((acc, val) => acc + val, 0);
console.log('sum:', sum); // 3,418,416.01
const ev = sum / MONEY_VALUES.length;
console.log('ev:', ev);

// all 26 values, offer:           131,447
// minus 0.01, 1, 5 values, offer: 148,626
// minus 750k, 500k, 1m, offer:     50,800