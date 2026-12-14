const screen = document.getElementById("screen");


let expr = "";


document.getElementById("keys").addEventListener("click", (e) => {


  if (e.target.tagName !== "BUTTON") return;
  const key = e.target.textContent
  if (key === "C") expr = "";
  else if (key === "⌫") expr = expr.slice(0, -1);
  else if (key === "=") expr = calculate(expr);
  else expr += key;
  

  screen.textContent = expr || "0";
});


function calculate(text) {
  try {
    const code = text.replace(/×/g, "*").replace(/÷/g, "/");
    const result = Function("return " + code)();
    return Number.isFinite(result) ? String(+result.toFixed(8)) : "";
  } catch {
    return "";
  }
}
