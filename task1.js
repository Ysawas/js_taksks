// Task 1: حساب العمر من سنة الميلاد
let name = prompt("اكتب اسمك:");
let birthYear = Number(prompt("اكتب سنة ميلادك:"));
let currentYear = new Date().getFullYear();
let age = currentYear - birthYear;

document.write(`<h3>Hello ${name}, you are ${age} years old!</h3>`);
