function getBMIRange() {
    const age = document.getElementById("age").value;
    const gender = document.getElementById("gender").value;
    const bmiRangeResult = document.getElementById("bmiRangeResult");

    if (!age || !gender) {
        bmiRangeResult.innerText = "Please enter both age and gender.";
        return;
    }

    let bmiRange = "";

    if (age >= 18) {
        bmiRange = "18.5 - 24.9 (Healthy range for adults)";
    } else {
        // Different BMI ranges for children and teens
        if (age >= 2 && age <= 5) {
            bmiRange = "14.5 - 16.5 (Healthy range for toddlers)";
        } else if (age >= 6 && age <= 12) {
            bmiRange = "15.0 - 18.0 (Healthy range for children)";
        } else if (age >= 13 && age <= 17) {
            bmiRange = "16.0 - 22.0 (Healthy range for teens)";
        } else {
            bmiRange = "BMI range not available for this age group.";
        }
    }

    bmiRangeResult.innerText = `For a ${gender} aged ${age}, the ideal BMI range is: ${bmiRange}`;
}
