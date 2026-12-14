// Task 1
let car = {
    manufacturer: "Toyota",
    model: "Camry",
    year: 2018,
    averageSpeed: 90
};

function printCar(car) {
    document.write("<h3>Car</h3>");
    document.write("Manufacturer :: " + car.manufacturer + "<br>");
    document.write("Model :: " + car.model + "<br>");
    document.write("Year :: " + car.year + "<br>");
    document.write("Average speed :: " + car.averageSpeed + " km/h<br>");
}

function getTravelTime(car, distance) {
    let driveTime = distance / car.averageSpeed;
    // break after every 4 full hours, but not when the trip ends exactly then
    let breaks = Math.ceil(driveTime / 4) - 1;
    if (breaks < 0) {
        breaks = 0;
    }
    return driveTime + breaks;
}

// Task 2
function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b != 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

function reduceFraction(fraction) {
    let divider = gcd(fraction.numerator, fraction.denominator);
    let result = {
        numerator: fraction.numerator / divider,
        denominator: fraction.denominator / divider
    };
    if (result.denominator < 0) {
        result.numerator = -result.numerator;
        result.denominator = -result.denominator;
    }
    return result;
}

function addFractions(first, second) {
    return reduceFraction({
        numerator: first.numerator * second.denominator + second.numerator * first.denominator,
        denominator: first.denominator * second.denominator
    });
}

function subtractFractions(first, second) {
    return reduceFraction({
        numerator: first.numerator * second.denominator - second.numerator * first.denominator,
        denominator: first.denominator * second.denominator
    });
}

function multiplyFractions(first, second) {
    return reduceFraction({
        numerator: first.numerator * second.numerator,
        denominator: first.denominator * second.denominator
    });
}

function divideFractions(first, second) {
    return reduceFraction({
        numerator: first.numerator * second.denominator,
        denominator: first.denominator * second.numerator
    });
}

function fractionToString(fraction) {
    return fraction.numerator + "/" + fraction.denominator;
}

// Task 3
let time = {
    hours: 20,
    minutes: 30,
    seconds: 45
};

function twoDigits(number) {
    return number < 10 ? "0" + number : "" + number;
}

function printTime(time) {
    document.write(twoDigits(time.hours) + ":" + twoDigits(time.minutes) + ":" + twoDigits(time.seconds) + "<br>");
}

function addSeconds(time, seconds) {
    let total = time.hours * 3600 + time.minutes * 60 + time.seconds + seconds;
    total = ((total % 86400) + 86400) % 86400;
    time.hours = Math.floor(total / 3600);
    time.minutes = Math.floor(total % 3600 / 60);
    time.seconds = total % 60;
}

function addMinutes(time, minutes) {
    addSeconds(time, minutes * 60);
}

function addHours(time, hours) {
    addSeconds(time, hours * 3600);
}

// Tests
printCar(car);
document.write("Time for 300 km :: " + getTravelTime(car, 300).toFixed(2) + " h<br>");
document.write("Time for 720 km :: " + getTravelTime(car, 720).toFixed(2) + " h<br>");

let a = { numerator: 1, denominator: 2 };
let b = { numerator: 3, denominator: 4 };
document.write("<h3>Fractions</h3>");
document.write("1/2 + 3/4 = " + fractionToString(addFractions(a, b)) + "<br>");
document.write("1/2 - 3/4 = " + fractionToString(subtractFractions(a, b)) + "<br>");
document.write("1/2 * 3/4 = " + fractionToString(multiplyFractions(a, b)) + "<br>");
document.write("1/2 / 3/4 = " + fractionToString(divideFractions(a, b)) + "<br>");
document.write("Reduce 12/16 = " + fractionToString(reduceFraction({ numerator: 12, denominator: 16 })) + "<br>");

document.write("<h3>Time</h3>");
printTime(time);
addSeconds(time, 30);
printTime(time);
addMinutes(time, 45);
printTime(time);
addHours(time, 3);
printTime(time);
