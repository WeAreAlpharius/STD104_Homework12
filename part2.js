function createCounter(start){
    return function (){return ++start;}
}

let counter = createCounter(5);

console.log(counter());
console.log(counter());
console.log(counter());


function createCounterA(start){
    return () => ++start;
}

counter = createCounterA(10);

console.log(counter());
console.log(counter());
console.log(counter());