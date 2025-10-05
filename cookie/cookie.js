function* printName() {
    yield console.log("My name is John!");
    yield console.log("I live in New York");
    yield console.log("I am 50 years of age");
}

const gen = printName();
gen.next();
let result = gen.next();
console.log(result);
console.log(result.done);