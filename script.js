console.log("script.js 読み込めた");

const hokenNow = document.getElementById("hoken-now");
const calcButton = document.getElementById("calc-button");
const hokenAfter = document.getElementById("hoken-after");

calcButton.addEventListener("click", function () {
  document.getElementById("result").textContent = Number(hokenNow.value) - Number(hokenAfter.value);
});