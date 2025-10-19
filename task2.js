// Task 2: فصل الجزء الصحيح والعشري من رقم عشري
let number = Number(prompt("اكتب رقم عشري (مثل 5.7489):"));

let integerPart = Math.floor(number); // الجزء الصحيح
let decimalPart = number - integerPart; // الجزء العشري

document.write(`<p>الجزء الصحيح: ${integerPart}</p>`);
document.write(`<p>الجزء العشري: ${decimalPart}</p>`);
