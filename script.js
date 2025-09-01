function calculate() {
  let num1 = parseFloat(document.getElementById("num1").value);
  let num2 = parseFloat(document.getElementById("num2").value);
  let operator = document.getElementById("operator").value;
  let result;

  if (isNaN(num1) || isNaN(num2)) {
    result = "❌ لطفاً هر دو عدد را وارد کنید";
  } else if (operator === "+") {
    result = num1 + num2;
  } else if (operator === "-") {
    result = num1 - num2;
  } else if (operator === "*") {
    result = num1 * num2;
  } else if (operator === "/") {
    if (num2 === 0) {
      result = "❌ تقسیم بر صفر مجاز نیست!";
    } else {
      result = num1 / num2;
    }
  } else {
    result = "❌ عملگر نامعتبر است!";
  }

  document.getElementById("result").innerText = "نتیجه: " + result;
}