// array spread
const arr1 = [1, 2];
const arr2 = [3, 4];
const combined = [...arr1, ...arr2, 5];


// object spread
const obj1 = { a: 1, b: 2 };
const obj2 = { b: 3, c: 4 };
const merged = { ...obj1, ...obj2 }; // { a:1, b:3, c:4 }


// rest parameters + destructuring with spread
function joinStrings(separator, ...parts) {
return parts.join(separator);
}


module.exports = { combined, merged, joinStrings };