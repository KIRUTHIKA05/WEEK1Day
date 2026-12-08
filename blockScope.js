// block scope
var a = 10;
{
let b = 20;
const c = 30;
console.log(a);
console.log(b);
console.log(c);
}
// global var will display in outside block and inside block
console.log(a);
// block scope only inside block we can access
// console.log(b);
