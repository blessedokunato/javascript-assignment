const nums = [1, 2, 3, 4, 5];


// concise body
const squares = nums.map(n => n * n);


// block body
const evens = nums.filter(n => {
return n % 2 === 0;
});


// arrow function as callback and lexical this example
function Counter() {
this.count = 0;
setInterval(() => {
// `this` here is lexical -> refers to Counter instance
this.count += 1;
// note: don't run this file for long in node (it keeps process alive)
}, 1000);
}


module.exports = { squares, evens, Counter };