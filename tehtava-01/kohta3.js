// Tehtävä 3a

for (let i = 20; i <= 200; i += 2) {
    console.log(i);
}


// Tehtävä 3b

let deposits = [12.11, 34.22, 31.95, 50.00, 22.50, 200.00];

let sum = 0;
let i = 0;

while (sum < 100 && i < deposits.length) {
    sum += deposits[i];
    i++;
}
console.log("Summa:", sum.toFixed(2));