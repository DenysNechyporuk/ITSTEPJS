// Task 1
function compare(first, second) {
    if (first < second) {
        return -1;
    }
    if (first > second) {
        return 1;
    }
    return 0;
}

// Task 2
function factorial(number) {
    let result = 1;
    for (let i = 2; i <= number; i++) {
        result = result * i;
    }
    return result;
}

// Task 3
function digitsToNumber(first, second, third) {
    return first * 100 + second * 10 + third;
}

// Task 4
function getArea(width, height) {
    if (height == undefined) {
        return width * width;
    }
    return width * height;
}

// Task 5
function isPerfect(number) {
    if (number < 2) {
        return false;
    }
    let sum = 1;
    for (let divider = 2; divider <= number / 2; divider++) {
        if (number % divider == 0) {
            sum = sum + divider;
        }
    }
    return sum == number;
}

// Task 6
function printPerfectNumbers(min, max) {
    let line = "";
    for (let i = min; i <= max; i++) {
        if (isPerfect(i)) {
            line = line + i + " ";
        }
    }
    document.write(line + "<br>");
}

// Task 7
function twoDigits(number) {
    if (number < 10) {
        return "0" + number;
    }
    return "" + number;
}

function printTime(hours, minutes, seconds) {
    if (minutes == undefined) minutes = 0;
    if (seconds == undefined) seconds = 0;
    document.write(twoDigits(hours) + ":" + twoDigits(minutes) + ":" + twoDigits(seconds) + "<br>");
}

// Task 8
function toSeconds(hours, minutes, seconds) {
    return hours * 3600 + minutes * 60 + seconds;
}

// Task 9
function secondsToTime(totalSeconds) {
    let hours = Math.floor(totalSeconds / 3600);
    let minutes = Math.floor(totalSeconds % 3600 / 60);
    let seconds = totalSeconds % 60;
    return twoDigits(hours) + ":" + twoDigits(minutes) + ":" + twoDigits(seconds);
}

// Task 10
function getTimeDifference(hours1, minutes1, seconds1, hours2, minutes2, seconds2) {
    let difference = toSeconds(hours1, minutes1, seconds1) - toSeconds(hours2, minutes2, seconds2);
    if (difference < 0) {
        difference = -difference;
    }
    return secondsToTime(difference);
}

// Tests
document.write("1) compare(3, 7) :: " + compare(3, 7) + "<br>");
document.write("   compare(7, 3) :: " + compare(7, 3) + "<br>");
document.write("   compare(5, 5) :: " + compare(5, 5) + "<br>");

document.write("2) 5! :: " + factorial(5) + "<br>");

document.write("3) 1, 4, 9 :: " + digitsToNumber(1, 4, 9) + "<br>");

document.write("4) Rectangle 3 x 5 :: " + getArea(3, 5) + "<br>");
document.write("   Square 4 :: " + getArea(4) + "<br>");

document.write("5) Is 28 perfect :: " + isPerfect(28) + "<br>");
document.write("   Is 12 perfect :: " + isPerfect(12) + "<br>");

document.write("6) Perfect from 1 to 10000 :: ");
printPerfectNumbers(1, 10000);

document.write("7) ");
printTime(9, 5, 7);
document.write("   ");
printTime(14);

document.write("8) 1:02:03 in seconds :: " + toSeconds(1, 2, 3) + "<br>");

document.write("9) 3723 seconds :: " + secondsToTime(3723) + "<br>");

document.write("10) Difference 18:30:00 - 09:15:30 :: " + getTimeDifference(18, 30, 0, 9, 15, 30) + "<br>");
