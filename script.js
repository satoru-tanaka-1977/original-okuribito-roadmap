console.log("script.js 読み込めた");

const hokenNow = document.getElementById("hoken-now");
const calcButton = document.getElementById("calc-button");
const hokenAfter = document.getElementById("hoken-after");
const sumahoNow = document.getElementById("sumaho-now");
const sumahoAfter = document.getElementById("sumaho-after");
const sakeNow = document.getElementById("sake-now");
const sakeAfter = document.getElementById("sake-after");

calcButton.addEventListener("click", function () {
  document.getElementById("result").textContent = (Number(hokenNow.value) - Number(hokenAfter.value)) + (Number(sumahoNow.value) - Number(sumahoAfter.value)) + (Number(sakeNow.value) - Number(sakeAfter.value));
});