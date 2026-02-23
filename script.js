let display = document.getElementById("display");

// Calculator functions
function press(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function calculate(){
    try{
        display.value = eval(display.value);
    }catch{
        display.value = "Error";
    }
}

// Mode Switch
const switchBtn = document.getElementById("switchMode");
const calculator = document.getElementById("calculator");
const moneyCounter = document.getElementById("moneyCounter");

switchBtn.onclick = () => {
    calculator.classList.toggle("active");
    moneyCounter.classList.toggle("active");
};

// Money Counter
function countMoney(){

    let total =
        (document.getElementById("n500").value * 500) +
        (document.getElementById("n200").value * 200) +
        (document.getElementById("n100").value * 100) +
        (document.getElementById("n50").value * 50) +
        (document.getElementById("n20").value * 20) +
        (document.getElementById("n10").value * 10);

    document.getElementById("totalMoney").innerText = total;
}