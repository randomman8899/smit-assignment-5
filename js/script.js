const btnAlert = document.getElementById("btnAlert");
const btnNumber = document.getElementById("btnNumber");
const btnVars = document.getElementById("btnVars");
const btnCase = document.getElementById("btnCase");
const btnSum = document.getElementById("btnSum");
const btnSub = document.getElementById("btnSub");
const btnMul = document.getElementById("btnMul");
const btnDiv = document.getElementById("btnDiv");
const btnCal = document.getElementById("btnCal");

btnAlert.addEventListener("click", function () {
  document.getElementById("statementDiv").innerHTML = "Talha Shahbaz";
  window.alert('alert("Talha Shahbaz")');
});
btnNumber.addEventListener("click", function () {
  document.getElementById("statementDiv").innerHTML = "alert(123)";
  window.alert("alert(123)");
});
btnVars.addEventListener("click", function () {
  document.getElementById("statementDiv").innerHTML = "";
  document.getElementById("outputDiv").innerHTML =
    "<ul><li>A variable name can't contain any spaces</li><li>A variable name can contain only letters, numbers, dollar signs and underscores.</li><li>Though a variable name can't be any of JavaScript's keywords, it can contain keywords. For example, userAlert and myVar are legal.</li><li>Capital letters are fine, but be careful. Variable names are case sensitive. A rose is not a Rose. If you assign the string 'Floribundas' to the variable rose, and then ask JavaScript for the value assigned to Rose, you will come up empty.</li></ul>";
});

btnCase.addEventListener("click", function () {

  document.getElementById("statementDiv").innerHTML = "";
  document.getElementById("outputDiv").innerHTML = "<ul><li>user</li><li>userResponse</li><li>userResponseTime</li><li>ResponseTimeLimit</li></ul>";
});

btnSum.addEventListener("click", function () {
  document.getElementById("statementDiv").innerHTML =
    "let num1 = 9;<br>let num2 = 7;<br>let sum = num1 + num2;";
  let num1 = 9;
  let num2 = 7;
  document.getElementById("outputDiv").innerHTML = num1 + num2;
});

btnSub.addEventListener("click", function () {
  document.getElementById("statementDiv").innerHTML =
    "let num1 = 9;<br>let num2 = 7;<br>let sum = num1 + num2;";
  let num1 = 9;
  let num2 = 7;
  document.getElementById("outputDiv").innerHTML = num1 - num2;
});

btnMul.addEventListener("click", function () {
  document.getElementById("statementDiv").innerHTML =
    "let num1 = 9;<br>let num2 = 7;<br>let sum = num1 * num2;";
  let num1 = 9;
  let num2 = 7;
  document.getElementById("outputDiv").innerHTML = num1 * num2;
});

btnDiv.addEventListener("click", function () {
  document.getElementById("statementDiv").innerHTML =
    "let num1 = 9;<br>let num2 = 7;<br>let sum = num1 / num2;";
  let num1 = 9;
  let num2 = 7;
  document.getElementById("outputDiv").innerHTML = num1 / num2;
});

btnCal.addEventListener("click", function () {
  document.getElementById("statementDiv").innerHTML =
    "(2 * 4) * (4 + 2)/3 + 4/2";
  document.getElementById("outputDiv").innerHTML =
    (2 * 4 * (4 + 2)) / 3 + 4 / 2;
});

document
  .getElementById("btnClearStatement")
  .addEventListener("click", function () {
    document.getElementById("statementDiv").innerHTML = "";
  });
document
  .getElementById("btnClearOutput")
  .addEventListener("click", function () {
    document.getElementById("outputDiv").innerHTML = "";
  });
