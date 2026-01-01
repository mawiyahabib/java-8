
var currentDate = new Date();


console.log(currentDate);

var today = new Date();


var months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

var currentMonth = months[today.getMonth()];
console.log("Current month:", currentMonth);



var days = [
    "Sunday", "Monday", "Tuesday", "Wednesday",
    "Thursday", "Friday", "Saturday"
];

var currentDay = days[today.getDay()];
var shortDay = currentDay.slice(0, 3);

console.log("Today is", shortDay);

var today = new Date();



var dayNumber = today.getDay(); 

if (dayNumber === 0 || dayNumber === 6) {
    console.log("It's Fun day");
} else {
    console.log("It's a working day");
}




var date = today.getDate(); 

if (date < 16) {
    console.log("First fifteen days of the month");
} else {
    console.log("Last days of the month");
}


myDate = new Date();


console.log("Current Date:", myDate.toString());


var milliSeconds = myDate.getTime();
console.log("Elapsed milliseconds since January 1, 1970:", milliSeconds);


var minutes = milliSeconds / (1000 * 60);
console.log("Elapsed minutes since January 1, 1970:", minutes);


var hours = myDate.getHours();

if (hours < 12) {
    console.log("It's AM");
} else {
    console.log("It's PM");
}

var laterDate = new Date(2020, 11, 31);

console.log("Later date:", laterDate.toString());





var ramadanStart = new Date(2015, 5, 18); 


var today = new Date();


var diffTime = today.getTime() - ramadanStart.getTime();


var diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

console.log(diffDays + " days have passed since 1st Ramadan, 2015");





var referenceDate = new Date();


var start2015 = new Date(2015, 0, 1);


var secondsPassed = Math.floor(
    (referenceDate.getTime() - start2015.getTime()) / 1000
);

console.log(
    "On reference date " +
    referenceDate.toString() +
    ", " +
    secondsPassed +
    " seconds had passed since beginning of 2015"
);


var currentDate = new Date();
console.log("Current date:", currentDate.toString());


var oneHourAgo = new Date(currentDate);
oneHourAgo.setHours(currentDate.getHours() - 1);

console.log("1 hour ago, it was", oneHourAgo.toString());




var currentDate2 = new Date();
console.log("Current date:", currentDate2.toString());


var hundredYearsBack = new Date(currentDate2);
hundredYearsBack.setFullYear(currentDate2.getFullYear() - 100);

console.log(
    "100 years back, it was",
    hundredYearsBack.toString()
);


var age = prompt("Enter your age:");


var currentYear = new Date().getFullYear();


var birthYear = currentYear - age;


console.log("Your age is", age);
console.log("Your birth year is", birthYear);



var customerName = "ABC Customer";


var months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];
var currentMonth = months[new Date().getMonth()];


var numberOfUnits = 410;
var chargesPerUnit = 16;
var latePaymentSurcharge = 350;


var netAmount = numberOfUnits * chargesPerUnit;
var grossAmount = netAmount + latePaymentSurcharge;


netAmount = netAmount.toFixed(2);
latePaymentSurcharge = latePaymentSurcharge.toFixed(2);
grossAmount = grossAmount.toFixed(2);


console.log("K-Electric Bill");
console.log("---------------------------");
console.log("Customer Name:", customerName);
console.log("Month:", currentMonth);
console.log("Number of units:", numberOfUnits);
console.log("Charges per unit:", chargesPerUnit);
console.log("");
console.log("Net Amount Payable (within Due Date):", netAmount);
console.log("Late payment surcharge:", latePaymentSurcharge);
console.log("Gross Amount Payable (after Due Date):", grossAmount);
