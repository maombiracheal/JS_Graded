//Part A: Higher Order Functions - Data Transformation
// kgl_analytics.js

let procurementRecords = [
    { id: 1, dealerName: "Dealer A", produceType: "Rice", tonnageInKgs: 1200, costInUgx: 2400000, procurementDate: new Date("2025-01-15") },
    { id: 2, dealerName: "Dealer B", produceType: "Maize", tonnageInKgs: 800, costInUgx: 1600000, procurementDate: new Date("2025-02-20") },
    { id: 3, dealerName: "Dealer C", produceType: "Wheat", tonnageInKgs: 1500, costInUgx: 3000000, procurementDate: new Date("2025-03-10") },
    { id: 4, dealerName: "Dealer D", produceType: "Beans", tonnageInKgs: 950, costInUgx: 1900000, procurementDate: new Date("2025-04-05") },
    { id: 5, dealerName: "Dealer E", produceType: "Sorghum", tonnageInKgs: 2000, costInUgx: 4000000, procurementDate: new Date("2025-05-12") },
    { id: 6, dealerName: "Dealer F", produceType: "Cassava", tonnageInKgs: 1100, costInUgx: 2200000, procurementDate: new Date("2025-06-18") }
];

let recordsWithCostPerKg = procurementRecords.map(record => ({
    ...record,
    costPerKg: record.costInUgx / record.tonnageInKgs
}));

let filteredRecords = recordsWithCostPerKg.filter(record => record.tonnageInKgs >= 1000);
console.log(filteredRecords, filteredRecords.length);

let totalTonnage = procurementRecords.reduce((total, record) => total + record.tonnageInKgs, 0);
let totalCost = procurementRecords.reduce((total, record) => total + record.costInUgx, 0);
console.log(`Total Tonnage Procured: ${totalTonnage} Kgs`);
console.log(`Total Cost: ${totalCost} Ugx`);
//Part B: Sets for Unique Data Management 
function getUniqueDealers(procurementRecords) {
    const uniqueDealers = new Set(procurementRecords.map(record => record.dealerName));
    return Array.from(uniqueDealers);
}

let procurementData = [
    { dealerName: 'Racheal' },
    { dealerName: 'Kizza' },
    { dealerName: 'Racheal' },
    { dealerName: 'Anna' }
];

console.log(getUniqueDealers(procurementData));

let authorizedRoles = new Set(['Manager', 'Director']);

function isAuthorizedForProcurement(userRole) {
    return authorizedRoles.has(userRole);
}
//Part C: Maps for Price Management
let kglPriceList = new Map([
    ['Beans', 5500],
    ['Grain Maize', 4800],
    ['Cow peas', 6000],
    ['G-nuts', 7200],
    ['Soybeans', 5800]
]);

function calculateSaleTotal(produceName, tonnageInKgs) {
    let pricePerKg = kglPriceList.get(produceName);
    if (pricePerKg === undefined) {
        return "Price not found";
    }
    return pricePerKg * tonnageInKgs;
}

// Testing the function
console.log(calculateSaleTotal('Beans', 1000)); // 5500000
console.log(calculateSaleTotal('G-nuts', 500)); // 3600000
console.log(calculateSaleTotal('Wheat', 200)); // Price not found

// Iterating over the Map
for (const [name, price] of kglPriceList) {
    console.log(`Produce: ${name}, Price per Kg: ${price} UgX`);
}

// Calculating the highest price
let highestPrice = Array.from(kglPriceList.values()).reduce((max, price) => Math.max(max, price), 0);
console.log(`Highest Price: ${highestPrice} UgX`);
