//Part A: Variable Declaration and Type Checking
// Declaring companyName as a constant since it won't change
const companyName = "Karibu Groceries LTD"; 

// Declaring minimumTonnage with let as it might change in the future
let minimumTonnage = 1000; 

// Declaring isOperational as a constant since it represents a fixed state
const isOperational = true; 

// Declaring managerName with let as it may be assigned later
let managerName; 

// Declaring closedBranches as a constant since it represents a fixed state of null
const closedBranches = null; 

// Checking and logging the data types of each variable
console.log(typeof companyName); // string
console.log(typeof minimumTonnage); // number
console.log(typeof isOperational); // boolean
console.log(typeof managerName); // undefined
console.log(typeof closedBranches); // object

//Part B: String Manipulation and Validation
// Using const because the original input value will not change
let dealerNameInput = "  james BOND  ";
// Remove leading and trailing spaces
let trimmedName = dealerNameInput.trim();

/*
 Convert to proper title case:
 1. Convert entire string to lowercase
 2. Split into words
 3. Capitalize first letter of each word
 4. Join back into a single string
*/
let cleanDealerName = trimmedName
  .toLowerCase()
  .split(" ")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");

// Log the cleaned name using a template literal

console.log(cleanDealerName);

// Validation using comparison operators
if (cleanDealerName.length >= 2 && cleanDealerName !== "") {
  console.log("Valid dealer name");
} else {
  console.log("Invalid dealer name");
}
//Part C: Conditional Logic and Business Rules 
let userRole = 'Sales Agent';
let procurementTonnage = 1500;
let produceType = 'Beans';
let costInUgx = '50000';

if (userRole === 'Sales Agent') {
    console.log('Error: Sales agents are not allowed to record any produce entry.');
} else if (procurementTonnage < 1000) {
    console.log('Error: Tonnage must be not less than 1000kg.');
} else if (Number(costInUgx) < 10000) {
    console.log('Error: Cost must be not less than 5 digits.');
} else {
    if (procurementTonnage >= 1000 && Number(costInUgx) >= 10000) {
        console.log('Procurement record valid');
    } else {
        console.log('Procurement record invalid');
    }
}
//Part D: Arrays and Produce Management

// Step 10: Create an array named kglProduce
let kglProduce = ['Beans', 'Grain Maize', 'Cow peas', 'G-nuts', 'Soybeans'];

// Step 11: Add a new produce type "Green Peas" to the end of the array
kglProduce.push('Green Peas');

// Remove the first item from the array
kglProduce.shift();

// Check if "G-nuts" exists in the array
let hasGnuts = kglProduce.includes('G-nuts');

// Log the final array and its length
console.log(kglProduce);
console.log(kglProduce.length);

// Step 12: Create a second array branch2Produce
let branch2Produce = ['Maize', 'Beans'];

// Merge kglProduce and branch2Produce into a new array called allProduce
let allProduce = kglProduce.concat(branch2Produce);
