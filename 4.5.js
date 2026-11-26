function sum(...args) {
    return args.reduce((total, number) => total + number, 0);
}

console.log(sum(1, 2, 3)); // 6
console.log(sum(0));       // 0
console.log(sum());        // 0