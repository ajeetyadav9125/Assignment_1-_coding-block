

function memoizedFibonacci() {
const cache = {}; 


function fib(n) {
if (n in cache) {
return cache[n];
}
if (n <= 1) {
cache[n] = n;
} else {
cache[n] = fib(n - 1) + fib(n - 2);
}
return cache[n];
}


return fib; 
}



console.log("\n--- Testing Memoized Fibonacci ---");
const fibonacci = memoizedFibonacci();


console.time("First Calculation (fib(40))");
console.log("fib(40):", fibonacci(40));
console.timeEnd("First Calculation (fib(40))");


console.time("Second Calculation (fib(40))");
console.log("fib(40) again (from cache):", fibonacci(40));
console.timeEnd("Second Calculation (fib(40))");


console.log("fib(10):", fibonacci(10));
console.log("fib(6):", fibonacci(6));