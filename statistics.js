const $ = (id) => document.getElementById(id);
const numberFormat = new Intl.NumberFormat(undefined, {
  maximumSignificantDigits: 8,
});
const percentFormat = new Intl.NumberFormat(undefined, {
  maximumFractionDigits: 6,
});

function formatNumber(value) {
  return numberFormat.format(Object.is(value, -0) ? 0 : value);
}

function formatProbability(value) {
  return `${percentFormat.format(value * 100)}%`;
}

function readNumber(id, label) {
  const raw = $(id).value.trim();
  const value = Number(raw);
  if (!raw || !Number.isFinite(value)) {
    throw new Error(`${label} must be a finite number.`);
  }
  return value;
}

function readInteger(id, label, min, max) {
  const value = readNumber(id, label);
  if (!Number.isInteger(value) || value < min || value > max) {
    throw new Error(`${label} must be a whole number from ${min} to ${max}.`);
  }
  return value;
}

function showError(id, message) {
  const output = $(id);
  output.classList.add("is-error");
  output.textContent = message;
}

function showResults(id, results) {
  const output = $(id);
  output.classList.remove("is-error");
  const list = document.createElement("dl");
  list.className = "stats-result-list";
  results.forEach(([label, value]) => {
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = label;
    description.textContent = value;
    list.append(term, description);
  });
  output.replaceChildren(list);
}

function runForm(formId, outputId, calculate) {
  $(formId).addEventListener("submit", (event) => {
    event.preventDefault();
    try {
      showResults(outputId, calculate());
    } catch (error) {
      showError(outputId, error.message);
    }
  });
}

function median(values) {
  const middle = Math.floor(values.length / 2);
  return values.length % 2
    ? values[middle]
    : (values[middle - 1] + values[middle]) / 2;
}

function quantile(sorted, probability) {
  const position = (sorted.length - 1) * probability;
  const lower = Math.floor(position);
  const fraction = position - lower;
  return (
    sorted[lower] + (sorted[Math.ceil(position)] - sorted[lower]) * fraction
  );
}

function analyzeDataset() {
  const raw = $("dataset").value.trim();
  if (!raw) throw new Error("Enter at least one data value.");
  const values = raw.split(/[\s,;]+/).map(Number);
  if (values.some((value) => !Number.isFinite(value))) {
    throw new Error(
      "Use finite numbers separated by commas, spaces, or new lines.",
    );
  }

  const sorted = [...values].sort((a, b) => a - b);
  const count = values.length;
  const sum = values.reduce((total, value) => total + value, 0);
  const mean = sum / count;
  const center = median(sorted);
  const frequencies = new Map();
  values.forEach((value) => {
    frequencies.set(value, (frequencies.get(value) || 0) + 1);
  });
  let highestFrequency = 0;
  frequencies.forEach((frequency) => {
    highestFrequency = Math.max(highestFrequency, frequency);
  });
  const modes =
    highestFrequency > 1
      ? [...frequencies]
          .filter(([, frequency]) => frequency === highestFrequency)
          .map(([value]) => value)
          .sort((a, b) => a - b)
          .map(formatNumber)
          .join(", ")
      : "No repeated values";
  const squaredDeviations = values.reduce(
    (total, value) => total + (value - mean) ** 2,
    0,
  );
  const q1 = quantile(sorted, 0.25);
  const q3 = quantile(sorted, 0.75);
  const populationVariance = squaredDeviations / count;
  const sampleVariance = count > 1 ? squaredDeviations / (count - 1) : null;

  return [
    ["Count", formatNumber(count)],
    ["Sum", formatNumber(sum)],
    ["Mean", formatNumber(mean)],
    ["Median", formatNumber(center)],
    ["Mode", modes],
    ["Minimum", formatNumber(sorted[0])],
    ["Maximum", formatNumber(sorted[count - 1])],
    ["Range", formatNumber(sorted[count - 1] - sorted[0])],
    ["First quartile (Q1)", formatNumber(q1)],
    ["Third quartile (Q3)", formatNumber(q3)],
    ["Interquartile range", formatNumber(q3 - q1)],
    ["Population variance", formatNumber(populationVariance)],
    [
      "Population standard deviation",
      formatNumber(Math.sqrt(populationVariance)),
    ],
    [
      "Sample variance",
      sampleVariance === null
        ? "Not defined for one value"
        : formatNumber(sampleVariance),
    ],
    [
      "Sample standard deviation",
      sampleVariance === null
        ? "Not defined for one value"
        : formatNumber(Math.sqrt(sampleVariance)),
    ],
  ];
}

function greatestCommonDivisor(a, b) {
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}

function calculateSingleEvent() {
  const favorable = readInteger("favorable", "Favorable outcomes", 0, 1e9);
  const total = readInteger("total-outcomes", "Total outcomes", 1, 1e9);
  if (favorable > total) {
    throw new Error("Favorable outcomes cannot exceed total outcomes.");
  }
  const unfavorable = total - favorable;
  const divisor = greatestCommonDivisor(favorable, total) || 1;
  const oddsDivisor = greatestCommonDivisor(favorable, unfavorable) || 1;
  return [
    [
      "P(A)",
      `${formatNumber(favorable / total)} (${formatProbability(favorable / total)})`,
    ],
    ["Probability as a fraction", `${favorable / divisor}/${total / divisor}`],
    ["P(not A)", formatProbability(unfavorable / total)],
    [
      "Odds in favor",
      unfavorable === 0
        ? "Certain"
        : `${favorable / oddsDivisor}:${unfavorable / oddsDivisor}`,
    ],
  ];
}

function probabilityInput(id, label) {
  const value = readNumber(id, label);
  if (value < 0 || value > 1) {
    throw new Error(`${label} must be between 0 and 1.`);
  }
  return value;
}

function calculateCombinedEvents() {
  const probabilityA = probabilityInput("prob-a", "P(A)");
  const probabilityB = probabilityInput("prob-b", "P(B)");
  const independent = $("independent-events").checked;
  const probabilityBoth = independent
    ? probabilityA * probabilityB
    : probabilityInput("prob-both", "P(A and B)");
  const lowerBound = Math.max(0, probabilityA + probabilityB - 1);
  const upperBound = Math.min(probabilityA, probabilityB);
  if (
    probabilityBoth < lowerBound - 1e-10 ||
    probabilityBoth > upperBound + 1e-10
  ) {
    throw new Error(
      `P(A and B) must be between ${formatNumber(lowerBound)} and ${formatNumber(upperBound)}.`,
    );
  }
  const probabilityEither = probabilityA + probabilityB - probabilityBoth;
  return [
    [
      "P(A and B)",
      `${formatNumber(probabilityBoth)} (${formatProbability(probabilityBoth)})`,
    ],
    [
      "P(A or B)",
      `${formatNumber(probabilityEither)} (${formatProbability(probabilityEither)})`,
    ],
    [
      "P(A given B)",
      probabilityB === 0
        ? "Undefined because P(B) is 0"
        : formatProbability(probabilityBoth / probabilityB),
    ],
    [
      "Assumption",
      independent
        ? "A and B are independent"
        : "Intersection probability supplied",
    ],
  ];
}

function logCombination(n, k) {
  const terms = Math.min(k, n - k);
  let result = 0;
  for (let i = 1; i <= terms; i++) {
    result += Math.log(n - terms + i) - Math.log(i);
  }
  return result;
}

function binomialProbability(n, k, probability) {
  if (probability === 0) return k === 0 ? 1 : 0;
  if (probability === 1) return k === n ? 1 : 0;
  return Math.exp(
    logCombination(n, k) +
      k * Math.log(probability) +
      (n - k) * Math.log1p(-probability),
  );
}

function calculateBinomial() {
  const trials = readInteger("trials", "Trials", 0, 2000);
  const successes = readInteger("successes", "Successes", 0, trials);
  const probability = probabilityInput("success-probability", "Success chance");
  let cumulative = 0;
  for (let k = 0; k <= successes; k++) {
    cumulative += binomialProbability(trials, k, probability);
  }
  cumulative = Math.min(1, cumulative);
  const exact = binomialProbability(trials, successes, probability);
  return [
    [
      `P(X = ${successes})`,
      `${formatNumber(exact)} (${formatProbability(exact)})`,
    ],
    [
      `P(X ≤ ${successes})`,
      `${formatNumber(cumulative)} (${formatProbability(cumulative)})`,
    ],
    [`P(X > ${successes})`, formatProbability(Math.max(0, 1 - cumulative))],
    ["Expected successes", formatNumber(trials * probability)],
    [
      "Standard deviation",
      formatNumber(Math.sqrt(trials * probability * (1 - probability))),
    ],
  ];
}

function errorFunction(value) {
  const sign = value < 0 ? -1 : 1;
  const x = Math.abs(value);
  const t = 1 / (1 + 0.5 * x);
  const tail =
    t *
    Math.exp(
      -x * x -
        1.26551223 +
        t *
          (1.00002368 +
            t *
              (0.37409196 +
                t *
                  (0.09678418 +
                    t *
                      (-0.18628806 +
                        t *
                          (0.27886807 +
                            t *
                              (-1.13520398 +
                                t *
                                  (1.48851587 +
                                    t * (-0.82215223 + t * 0.17087277)))))))),
    );
  return sign * (1 - tail);
}

function calculateNormal() {
  const mean = readNumber("normal-mean", "Mean");
  const standardDeviation = readNumber("normal-sd", "Standard deviation");
  const value = readNumber("normal-x", "Value");
  if (standardDeviation <= 0) {
    throw new Error("Standard deviation must be greater than 0.");
  }
  const z = (value - mean) / standardDeviation;
  const below = (1 + errorFunction(z / Math.sqrt(2))) / 2;
  return [
    ["z-score", formatNumber(z)],
    ["P(X ≤ x)", `${formatNumber(below)} (${formatProbability(below)})`],
    ["P(X > x)", formatProbability(1 - below)],
    ["Calculation", "Normal CDF estimate"],
  ];
}

runForm("dataset-form", "dataset-results", analyzeDataset);
runForm("event-form", "event-results", calculateSingleEvent);
runForm("compound-form", "compound-results", calculateCombinedEvents);
runForm("binomial-form", "binomial-results", calculateBinomial);
runForm("normal-form", "normal-results", calculateNormal);

$("independent-events").addEventListener("change", (event) => {
  $("prob-both").disabled = event.currentTarget.checked;
  $("prob-both").required = !event.currentTarget.checked;
});
