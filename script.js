function convertTemperature() {
    let value = document.getElementById("tempInput").value;
    let unit = document.getElementById("unitInput").value;
    let resultText = document.getElementById("resultText");

    // validation
    if (isNaN(value) || value === "") {
        resultText.innerHTML = "Invalid Input!";
        return;
    }

    value = parseFloat(value);
    let result = "";

    if (unit === "F") {
        let c = (value - 32) * 5/9;
        result = c.toFixed(4) + " °C";
    }

    else if (unit === "C") {
        let f = (value * 9/5) + 32;
        result = f.toFixed(4) + " °F";
    }

    else if (unit === "K") {
        let c = value - 273.15;
        result = c.toFixed(4) + " °C";
    }

    resultText.innerHTML = result;
}