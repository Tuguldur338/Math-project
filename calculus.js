const show = (work) => {
  try {
    const expression = normalizeMathInput($("f").value).replace(
      /\bln\(/g,
      "log(",
    );
    $("out").textContent = superscriptPowers(work(expression));
  } catch (e) {
    $("out").textContent = "Could not do that: " + e.message;
  }
};
$("der").onclick = () =>
  show((s) => "f'(x) = " + math.derivative(s, "x").toString());
$("sim").onclick = () => show((s) => math.simplify(s).toString());
$("int").onclick = () =>
  show((s) => {
    const f = compileEquation(s);
    const a = math.evaluate($("a").value),
      b = math.evaluate($("b").value);
    const n = 10000,
      h = (b - a) / n; // Simpson's rule
    let sum = f(a) + f(b);
    for (let i = 1; i < n; i++) sum += f(a + i * h) * (i % 2 ? 4 : 2);
    const result = (sum * h) / 3;
    if (!isFinite(result))
      throw new Error("The function is undefined somewhere in this range.");
    return `Integral from ${a} to ${b} ≈ ${round(result)}`;
  });
enableSuperscriptInput($("f"));
