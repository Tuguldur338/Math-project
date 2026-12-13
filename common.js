const $ = (id) => document.getElementById(id);

const superscriptDigits = {
  0: "⁰",
  1: "¹",
  2: "²",
  3: "³",
  4: "⁴",
  5: "⁵",
  6: "⁶",
  7: "⁷",
  8: "⁸",
  9: "⁹",
  "-": "⁻",
};
const regularDigits = Object.fromEntries(
  Object.entries(superscriptDigits).map(([regular, superscript]) => [
    superscript,
    regular,
  ]),
);

function superscriptPowers(text) {
  return text.replace(/\s*\^\s*\(?(-?\d+)\)?/g, (_, exponent) =>
    [...exponent].map((digit) => superscriptDigits[digit]).join(""),
  );
}

function normalizeMathInput(text) {
  return text.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, (exponent) => {
    const digits = [...exponent].map((digit) => regularDigits[digit]).join("");
    return `^${digits}`;
  });
}

function enableSuperscriptInput(input) {
  input.value = superscriptPowers(input.value);
  input.addEventListener("input", (event) => {
    if (event.isComposing) return;
    const start = input.selectionStart;
    const end = input.selectionEnd;
    const value = input.value;
    const formatted = superscriptPowers(value);
    if (formatted === value) return;
    input.value = formatted;
    input.setSelectionRange(
      superscriptPowers(value.slice(0, start)).length,
      superscriptPowers(value.slice(0, end)).length,
    );
  });
}

// Turns "lhs = rhs" into a function of {x, y} that equals lhs - rhs
function compileEquation(text) {
  const clean = normalizeMathInput(text).replace(/\bln\(/g, "log(");
  const sides = clean.split("=");
  if (sides.length > 2) throw new Error("Use only one = sign.");
  const source = sides.length === 2 ? `(${sides[0]}) - (${sides[1]})` : clean;
  const code = math.compile(source);
  return (x, y = 0) => {
    try {
      const v = code.evaluate({ x, y });
      return typeof v === "number" ? v : NaN;
    } catch {
      return NaN;
    }
  };
}
const round = (n) => Number(n.toFixed(8));
