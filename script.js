const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const buttons = document.querySelectorAll(".btn");

let expression = "";

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const action = btn.getAttribute("data-action");

    if (action === "clear") {
      expression = "";
      resultEl.textContent = "0";
      expressionEl.textContent = "";
    } 
    else if (action === "backspace") {
      expression = expression.slice(0, -1);
      expressionEl.textContent = expression;
    } 
    else if (action === "=") {
      try {
        let evalExpr = expression.replace(/÷/g, "/").replace(/×/g, "*");
        // Convert percentages like 50% => (50/100)
        evalExpr = evalExpr.replace(/(\d+)%/g, "($1/100)");
        const result = eval(evalExpr);
        resultEl.textContent = result;
        expression = String(result);
        expressionEl.textContent = expression;
      } catch {
        resultEl.textContent = "Error";
      }
    } 
    else if (action === "+/-") {
      if (expression) {
        if (expression.startsWith("-")) {
          expression = expression.slice(1);
        } else {
          expression = "-" + expression;
        }
        expressionEl.textContent = expression;
      }
    } 
    else {
      expression += action;
      expressionEl.textContent = expression;
    }
  });
});
