// var datatype hoisting
console.log(a);
var a = 10;
// let datatype hoisting
try{
    console.log(b);
} catch (error){
    console.log(error.name);
}
let b = 20;
// const datatype hoisting
try{
    console.log(b);
} catch (error){
    console.log(error.name);
}
const c = 30;
console.log(a);
console.log(b);
console.log(c);