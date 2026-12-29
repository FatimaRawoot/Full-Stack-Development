const prices = [100, 200, 300, 400];

const discountedPrices = prices.map(price => {
   price = price - 10;
   return price;
});

console.log(discountedPrices);

//double the elements of array
const numbers = [5, 10, 15];

const doubled = numbers.map(num => num*2);

console.log(doubled);