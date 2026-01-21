// переменные   "var"

// var a = 0
// var b = 1
// var c = 3

// console.log(a, b, c);
// console.log(a);
// console.log(b);
// console.log(c);

// var a = 0
// a = 10
// a = 20
// a = 4 
// a = 1
//  console.log(a);
 
// ЛЮБЫЕ МАТЕМАТИЧЕСКИЕ РЕШЕНИЕ 

// var a = 2
// var b = 4
// var c = 4 + 2
// var d = 4 * 2
// console.log(c);
// console.log(d);

// ТИП ДАННЫХ___STRING

// var city = "Bishkek"
//  console.log(city);
 
var a = "Hello"
var b = 5
var empty

console.log(empty);
console.log(false);
console.log(true);
console.log(b, a);
console.log(b);
console.log(a);


var sum = prompt("Введите сумму покупки:");
var price = Number(sum);

if (isNaN(price)) {
  console.log("Вы ввели не число");
} else {

  var discount = 0;

  if (price < 100) {
    discount = 0;
  }

  if (price >= 100 && price < 500) {
    discount = 0.05;
  }

  if (price >= 500 && price <= 1000) {
    discount = 0.10;
  }

  if (price > 1000) {
    discount = 0.15;
  }

  var result = price - price * discount;
  result = result.toFixed(2);

  console.log("Сумма:", price);
  console.log("Скидка:", discount * 100 + "%");
  console.log("К оплате:", result);
}