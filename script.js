const poundsInput = document.getElementById("pounds");
const button = document.getElementById("btn");
const result = document.getElementById("result");

button.addEventListener("click", convertWeight);

function convertWeight(){

    let pounds = Number(poundsInput.value);

    let kilograms = pounds * 0.453592;

    result.innerText =
    "Weight in Kilograms: " +
    kilograms.toFixed(2) +
    " kg";
}