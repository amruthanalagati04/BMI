function calculateBMI() {
    let weight = parseFloat(document.getElementById("weight").value);
    let height = parseFloat(document.getElementById("height").value);
    let unit = document.getElementById("unit").value;

    if (!weight || !height) {
        document.getElementById("result").innerHTML =
            "Please enter all values.";
        return;
    }

    // Convert height to meters
    let heightInMeters;

    if (unit === "cm") {
        heightInMeters = height / 100;
    } else if (unit === "ft") {
        heightInMeters = height * 0.3048;
    }

    let bmi = weight / (heightInMeters * heightInMeters);

    let category = "";

    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi < 25) {
        category = "Normal Weight";
    } else if (bmi < 30) {
        category = "Overweight";
    } else {
        category = "Obese";
    }

    document.getElementById("result").innerHTML =
        `BMI: ${bmi.toFixed(2)}<br>Category: ${category}`;
}