
// Navigation between screens
function showScreen(screenId) {
    let screens = document.querySelectorAll(".screen");

    screens.forEach(function(screen) {
        screen.classList.add("hidden");
    });

    document.getElementById(screenId).classList.remove("hidden");
}


// Length Converter
function convertLength() {
    let value = parseFloat(
        document.getElementById("lengthValue").value
    );

    let from = document.getElementById("lengthFrom").value;
    let to = document.getElementById("lengthTo").value;

    if (isNaN(value) || value < 0) {
        alert("Enter a valid value!");
        return;
    }

    let units = {
        meter: 1,
        kilometer: 1000,
        centimeter: 0.01,
        mile: 1609.344
    };

    let result = value * units[from] / units[to];

    document.getElementById("lengthResult").textContent =
        "Result: " + result.toFixed(4) + " " + to;
}


// Weight Converter
function convertWeight() {
    let value = parseFloat(
        document.getElementById("weightValue").value
    );

    let from = document.getElementById("weightFrom").value;
    let to = document.getElementById("weightTo").value;

    if (isNaN(value) || value < 0) {
        alert("Enter a valid value!");
        return;
    }

    let units = {
        kg: 1,
        gram: 0.001,
        pound: 0.45359237
    };

    let result = value * units[from] / units[to];

    document.getElementById("weightResult").textContent =
        "Result: " + result.toFixed(4) + " " + to;
}


// Temperature Converter
function convertTemperature() {
    let value = parseFloat(
        document.getElementById("tempValue").value
    );

    let from = document.getElementById("tempFrom").value;
    let to = document.getElementById("tempTo").value;

    if (isNaN(value)) {
        alert("Enter a valid value!");
        return;
    }

    // Convert to Celsius first
    let celsius;

    if (from === "celsius") {
        celsius = value;
    }
    else if (from === "fahrenheit") {
        celsius = (value - 32) * 5 / 9;
    }
    else {
        celsius = value - 273.15;
    }

    if (celsius < -273.15) {
        alert("Temperature cannot be below absolute zero!");
        return;
    }

    // Convert Celsius to selected unit
    let result;

    if (to === "celsius") {
        result = celsius;
    }
    else if (to === "fahrenheit") {
        result = (celsius * 9 / 5) + 32;
    }
    else {
        result = celsius + 273.15;
    }

    document.getElementById("tempResult").textContent =
        "Result: " + result.toFixed(2) + " " + to;
}
