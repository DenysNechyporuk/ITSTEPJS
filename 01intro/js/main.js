let name = prompt("Введіть ваше ім'я:");
alert("Привіт, " + name + "!");

const CURRENT_YEAR = 2026;
let birthYear = +prompt("Введіть рік народження:");
alert("Вам " + (CURRENT_YEAR - birthYear) + " років");

let side = +prompt("Введіть довжину сторони квадрата:");
alert("Периметр квадрата: " + side * 4);

let radius = +prompt("Введіть радіус кола:");
alert("Площа кола: " + (Math.PI * radius ** 2).toFixed(2));

let distance = +prompt("Введіть відстань між містами (км):");
let hours = +prompt("За скільки годин хочете доїхати?");
alert("Потрібна швидкість: " + (distance / hours).toFixed(2) + " км/год");

const USD_TO_EUR = 0.86;
let dollars = +prompt("Введіть суму в доларах:");
alert(dollars + " $ = " + (dollars * USD_TO_EUR).toFixed(2) + " €");

const FILE_SIZE_MB = 820;
let flashGb = +prompt("Введіть обсяг флешки (ГБ):");
alert("Вміститься файлів: " + Math.floor(flashGb * 1024 / FILE_SIZE_MB));

let money = +prompt("Введіть суму грошей у гаманці:");
let price = +prompt("Введіть вартість однієї шоколадки:");
let count = Math.floor(money / price);
alert("Можна купити шоколадок: " + count + "\nЗдача: " + (money - count * price).toFixed(2));

let number = +prompt("Введіть тризначне число:");
let reversed = number % 10 * 100 + Math.floor(number / 10) % 10 * 10 + Math.floor(number / 100);
alert("Перевернуте число: " + reversed);

let value = +prompt("Введіть ціле число:");
alert((value % 2 == 0 && "Парне") || "Непарне");
