function calculateTotal(...prices){
    let sum = 0;
    for(let price of prices){
        sum = sum + price;
    }
    return sum;
}
console.log(calculateTotal(100, 200, 300, 400));
console.log(calculateTotal(90, 49, 8, 7, 4, 32));

function calculatePrice(price, tax = 18){
    let finalPrice = price + ((price*tax)/100);
    return finalPrice;
}
console.log(calculatePrice(1000));
console.log(calculatePrice(1000, 5));