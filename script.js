function convertAge() {
    let age = document.getElementById("age").value;

    if(age<0 || age>100 || age ==="")
    {
        document.getElementById("result").innerText = ("inter valid value")
        return;
    }
    let days = Math.floor(age * 365.25);

    document.getElementById("result1").innerText =
        "You are approximately " + days + " days old.";
}
function converthour(){
    let hours = document.getElementById("hour").value;
    let seconds;
    seconds = hours*3600;
    document.getElementById("result2").innerText=(seconds);
}
function find_next_nmbr(){
    let prev_nmbr = Number(document.getElementById("nmbr").value);
    let next_nmbr = prev_nmbr + 1;
    document.getElementById("result3").innerText=(next_nmbr);
}
function convert_to_upperletter() {
    let name = document.getElementById("txt").value.trim().toLowerCase();

    if (name === "") {
        document.getElementById("result4").innerText = "Please enter your name.";
        return;
    }

    let result = name.charAt(0).toUpperCase() + name.slice(1);

    document.getElementById("result4").innerText = result;
}

// ---------- Task 5: BMI Calculator ----------
function calculateBMI() {
    let weight = Number(document.getElementById("weight").value);
    let heightCm = Number(document.getElementById("height").value);

    if (weight <= 0 || heightCm <= 0) {
        document.getElementById("bmiResult").innerText =
            "Please enter valid weight and height.";
        return;
    }

    // Convert height from cm to meters
    let heightM = heightCm / 100;

    // BMI formula
    let bmi = weight / (heightM * heightM);

    let category;
    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi < 25) {
        category = "Normal weight";
    } else if (bmi < 30) {
        category = "Overweight";
    } else {
        category = "Obese";
    }

    document.getElementById("bmiResult").innerText =
        "Your BMI is " + bmi.toFixed(2) + " (" + category + ")";
}


// ---------- Task 6: Random Array ----------
function generateRandomArray() {
    let arr = [];

    for (let i = 0; i < 10; i++) {
        let randomNumber = Math.floor(Math.random() * 100) + 1; // 1 to 100
        arr.push(randomNumber);
    }

    return arr;
}

function pickFirstAndLast(arr) {
    let first = arr[0];
    let last = arr[arr.length - 1];

    return { first: first, last: last };
}

function showFirstAndLast() {
    let randomArray = generateRandomArray();
    let result = pickFirstAndLast(randomArray);

    document.getElementById("arrayResult").innerText =
        "Generated Array: [" + randomArray.join(", ") + "]";

    document.getElementById("firstLastResult").innerText =
        "First Element: " + result.first + " | Last Element: " + result.last;
}