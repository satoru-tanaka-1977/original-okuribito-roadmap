console.log("script.js 読み込めた");
const hokenNow = document.getElementById("hoken-now");
const calcButton = document.getElementById("calc-button");

calcButton.addEventListener("click", function () {
  console.log(hokenNow.value);
});