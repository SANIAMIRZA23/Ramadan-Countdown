var today = new Date("September 19, 2025");
var ramadanStart = new Date("February 17, 2026");
var oneDay = 1000 * 60 * 60 * 24;
var diff = ramadanStart - today;
var dayLeft = Math.ceil(diff / oneDay);
document.write(dayLeft + " days left until Ramadan 2026 starts.");