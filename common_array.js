// Task 1: Create a multi-dimensional array called orders
let orders = [
    ["Latte", "Tea", "Espresso"],          // Drinks
    ["Croissant", "Muffin", "Bagel"]       // Pastries
];

// Task 2: Log the number of drinks and number of pastries
let numberOfDrinks = orders[0].length; // Length of the drinks row
let numberOfPastries = orders[1].length; // Length of the pastries row

console.log("Number of Drinks:", numberOfDrinks);
console.log("Number of Pastries:", numberOfPastries);

// Task 3: Access Orders Using Bracket Notation
console.log("First Drink:", orders[0][0]); // Latte
console.log("Last Pastry:", orders[1][2]); // Bagel
console.log("Second Drink:", orders[0][1]); // Tea

// Task 4: Access Orders Dynamically with Variables
let drinkIndex = 0; // First drink
let pastryIndex = 2; // Last pastry

console.log("Selected Drink:", orders[0][drinkIndex]); // Latte
console.log("Selected Pastry:", orders[1][pastryIndex]); // Bagel

// Task 5: Write a loop that logs all the items in the drink category
console.log("All Drinks:");
for (let i = 0; i < orders[0].length; i++) {
    console.log(orders[0][i]); // Logs each drink
}

// Task 6: Add a New Order & Track Length
orders[0].push("Flat White"); // Adding a new drink order
numberOfDrinks = orders[0].length; // Update the number of drinks

console.log("Updated Number of Drinks:", numberOfDrinks);

// Declare two variables and use them with bracket notation to log the selected order dynamically
let newDrinkIndex = 3; // Index of the newly added drink
console.log("Newly Added Drink:", orders[0][newDrinkIndex]); // Flat White
