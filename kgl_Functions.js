//Part A: Function Implementation
// kgl_functions.js

function calculateprocurementCost(tonnageInKg, pricePerKg) {
    if (typeof tonnageInKg !== 'number' || typeof pricePerKg !== 'number' || tonnageInKg < 0 || pricePerKg < 0) {
        return "Invalid input";
    }
    return tonnageInKg * pricePerKg;
}

const validateBuyerName = (buyerName) => {
    return buyerName.length >= 2 && buyerName !== '';
};
   
function checkUserAuthorization(role) {
    switch (role) {
        case 'Manager':
            return "procurement_and_sales";
        case 'Sales Agent':
            return "sales_only";
        case 'Director':
            return "view_aggregations";
        default:
            return "unauthorized";
    }
}
//Part B: Object Creation and Manipulation
function createSalesRecord(produceName, tonnage, buyerName, amountPaid) {
    return {
        id: Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000,
        produceName: produceName,
        tonnageInKgs: tonnage,
        buyerName: buyerName,
        amountPaid: amountPaid,
        saleDate: new Date(),
        isCreditSale: false
    };
}

const salesRecord = createSalesRecord("Apples", 1500, "John Doe", 3000);
salesRecord.branch = "Maganjo";
salesRecord.isCreditSale = true;
salesRecord["dueDate"] = new Date(new Date().setDate(new Date().getDate() + 30));

console.log(Object.keys(salesRecord));

for (let property in salesRecord) {
    console.log(`Property: ${property}, Value: ${salesRecord[property]}`);
}
//Part C: Loop Implementation and Data Processing

// Create an array of daily procurement tonnages for a week
let weeklyTonnage = [1200, 1500, 980, 2000, 1100, 1800, 1300];

// Calculate the total tonnage for the week
let totalTonnage = weeklyTonnage.reduce((acc, curr) => acc + curr, 0);

// Calculate the average daily tonnage
let averageTonnage = totalTonnage / weeklyTonnage.length;

// Log both results
console.log("Total tonnage for the week: " + totalTonnage);
console.log("Average daily tonnage: " + averageTonnage);

// Create sales records
function createsaleslesRecord(isCreditSale) {
    return { isCreditSale: isCreditSale };
}

let salesRecords = [
    createSalesRecord("Beans", 500, "Alice", 1500),
    createSalesRecord("Maize", 0, "Bob", 2000),
    createSalesRecord("G-nuts", 300, "Charlie", 1200)
];

// Count how many credit sales exist
let creditSalesCount = 0;

for (const record of salesRecords) {
    if (!record.isCreditSale) {
        continue;
    }
    creditSalesCount++;
}

// Log total credit sales
console.log("Total credit sales: " + creditSalesCount);

// Simulate a stock check
let inventory = [
    { name: 'Beans', tonnage: 500 },
    { name: 'Maize', tonnage: 0 },
    { name: 'G-nuts', tonnage: 300 }
];

for (const item of inventory) {
    if (item.tonnage === 0) {
        console.log("Manager Alert: " + item.name + " is out of stock");
        break;
    }
}
