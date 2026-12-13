function quadraticOrLinear(f) {
  const c = f(0),
    p = f(1),
    m = f(-1);
  const a = (p + m) / 2 - c,
    b = (p - m) / 2;
  const fits = [2.5, -3.7, 11].every(
    (x) => Math.abs(a * x * x + b * x + c - f(x)) < 1e-7,
  );
  if (!fits) return null;
  if (Math.abs(a) < 1e-10) {
    if (Math.abs(b) < 1e-10)
      return Math.abs(c) < 1e-10 ? "True for every x." : "No solution.";
    return `Linear: ${round(b)}x + (${round(c)}) = 0\nx = ${round(-c / b)}`;
  }
  const d = b * b - 4 * a * c;
  const head = `Quadratic: a = ${round(a)}, b = ${round(b)}, c = ${round(c)}\nDiscriminant b² - 4ac = ${round(d)}\n`;
  const mid = -b / (2 * a),
    off = Math.sqrt(Math.abs(d)) / (2 * Math.abs(a));
  if (Math.abs(d) < 1e-10) return head + `x = ${round(mid)} (repeated)`;
  if (d > 0) return head + `x = ${round(mid - off)}\nx = ${round(mid + off)}`;
  return (
    head +
    `x = ${round(mid)} - ${round(off)}i\nx = ${round(mid)} + ${round(off)}i`
  );
}

function numericRoots(f) {
  const roots = [],
    step = 0.01;
  const add = (r) => {
    if (Math.abs(f(r)) < 1e-6 && !roots.some((q) => Math.abs(q - r) < 1e-4))
      roots.push(r);
  };
  let x0 = -1000,
    y0 = f(x0),
    before = NaN;
  for (let i = 1; i <= 200000; i++) {
    const x1 = -1000 + i * step,
      y1 = f(x1);
    if (y1 === 0) add(x1);
    else if (y0 * y1 < 0) {
      let lo = x0,
        hi = x1;
      for (let k = 0; k < 60; k++) {
        const mid = (lo + hi) / 2;
        if (f(lo) * f(mid) <= 0) hi = mid;
        else lo = mid;
      }
      add((lo + hi) / 2);
    } else if (Math.abs(y0) < Math.abs(before) && Math.abs(y0) < Math.abs(y1)) {
      // the curve may touch zero without crossing it
      let lo = x0 - step,
        hi = x1;
      for (let k = 0; k < 80; k++) {
        const u = lo + (hi - lo) / 3,
          v = hi - (hi - lo) / 3;
        if (Math.abs(f(u)) < Math.abs(f(v))) hi = v;
        else lo = u;
      }
      add((lo + hi) / 2);
    }
    before = y0;
    x0 = x1;
    y0 = y1;
  }
  return roots.sort((a, b) => Math.abs(a) - Math.abs(b));
}

function solve() {
  const text = $("eq").value.trim();
  $("plot").hidden = true;
  try {
    if (!text.includes("=") && !/\bx\b/.test(text.replace(/(\d)x/g, "$1 x"))) {
      $("out").textContent = math.format(
        math.evaluate(normalizeMathInput(text)),
        {
          precision: 12,
        },
      );
      return;
    }
    if (/\by\b/.test(text))
      throw new Error(
        "This page solves for x only. Use the Graph page for x and y.",
      );
    const f = compileEquation(text);
    let answer = quadraticOrLinear(f);
    if (!answer) {
      const r = numericRoots(f);
      answer = r.length
        ? "Numerical solutions between -1000 and 1000:\n" +
          r
            .slice(0, 20)
            .map((v) => "x ≈ " + round(v))
            .join("\n") +
          (r.length > 20
            ? `\n(showing 20 of ${r.length}, closest to zero)`
            : "")
        : "No real solution found between -1000 and 1000.";
    }
    $("out").textContent = answer;
    const [l, r = "0"] = text.split("=");
    $("plot").href =
      "graph.html?eq=" + encodeURIComponent(`y = ${l}\ny = ${r}`);
    $("plot").hidden = false;
  } catch (e) {
    $("out").textContent = "Could not read that: " + e.message;
  }
}
enableSuperscriptInput($("eq"));
$("go").onclick = solve;
$("eq").onkeydown = (e) => {
  if (e.key === "Enter") solve();
};
