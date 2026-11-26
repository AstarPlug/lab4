function sum(...args) {
    let result = 0;

    for (const number of args) {
        result += number;
    }

    return result;
}

console.log(sum(1, 2, 3)); // 6
console.log(sum(0));       // 0
console.log(sum());        // 0