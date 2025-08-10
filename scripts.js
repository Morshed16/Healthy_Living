function calculateBMI() {
    const weight = document.getElementById("weight").value;
    const height = document.getElementById("height").value / 100; // Convert to meters

    if (weight && height) {
        const bmi = weight / (height * height);
        document.getElementById("bmiResult").innerText = `Your BMI is ${bmi.toFixed(2)}`;
    } else {
        document.getElementById("bmiResult").innerText = "Please enter valid weight and height.";
    }
}
