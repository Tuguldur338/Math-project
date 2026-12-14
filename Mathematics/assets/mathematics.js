const chapters = [
  {
    id: "number-place-value",
    category: "Number",
    title: "Number, place value & estimation",
    level: "Core",
    summary:
      "Use place value, sensible rounding and estimation to make calculations clearer and check whether answers are reasonable.",
    items: [
      ["Place value", "value = digit × place", "In base ten, each place is ten times the place to its right."],
      ["Rounding to significant figures", "keep the first n significant digits", "The first non-zero digit determines where significant figures begin."],
      ["Error interval", "rounded value − ½ unit ≤ x < rounded value + ½ unit", "The unit is the place value of the last retained digit."],
      ["Estimation", "round inputs → calculate → check scale", "Round to convenient values before calculating to estimate a plausible result."],
      ["Order of operations", "brackets → powers → × / → + −", "Apply the conventions consistently; evaluate operations of equal precedence from left to right."],
    ],
  },
  {
    id: "fractions-ratio-percent",
    category: "Number",
    title: "Fractions, ratio & percentages",
    level: "Core",
    summary:
      "Move fluently between fractions, decimals and percentages, and solve direct proportion problems.",
    items: [
      ["Fraction of an amount", "amount × numerator / denominator", "Divide by the denominator first, then multiply by the numerator."],
      ["Percentage change", "new = original × (1 ± r/100)", "Use + for an increase and − for a decrease by r percent."],
      ["Percentage multiplier", "increase r% → 1 + r/100", "For a decrease, use 1 − r/100 as the multiplier."],
      ["Ratio sharing", "one part = total / sum of ratio parts", "Multiply one part by each ratio term to find the shares."],
      ["Direct proportion", "y ∝ x  ⇒  y = kx", "k is the constant of proportionality."],
      ["Inverse proportion", "y ∝ 1/x  ⇒  y = k/x", "The product xy is constant when y is inversely proportional to x."],
    ],
  },
  {
    id: "powers-roots-standard-form",
    category: "Number",
    title: "Powers, roots & standard form",
    level: "Core",
    summary:
      "Simplify expressions involving indices and represent very large or very small numbers efficiently.",
    items: [
      ["Product of powers", "aᵐ × aⁿ = aᵐ⁺ⁿ", "Add exponents when multiplying powers with the same non-zero base."],
      ["Quotient of powers", "aᵐ / aⁿ = aᵐ⁻ⁿ", "Subtract exponents when dividing powers with the same non-zero base."],
      ["Power of a power", "(aᵐ)ⁿ = aᵐⁿ", "Multiply the exponents."],
      ["Zero and negative powers", "a⁰ = 1 · a⁻ⁿ = 1/aⁿ", "For a non-zero base a."],
      ["Fractional index", "a^(1/n) = ⁿ√a", "For positive a in the real numbers; even roots require non-negative inputs."],
      ["Standard form", "N = A × 10ⁿ, 1 ≤ A < 10", "Write A as a number from 1 inclusive to 10 exclusive."],
    ],
  },
  {
    id: "algebraic-notation",
    category: "Algebra",
    title: "Algebraic notation & simplifying",
    level: "Core",
    summary:
      "Translate between words and symbols, collect like terms, substitute values and use algebra to describe general relationships.",
    items: [
      ["Collecting like terms", "3x + 2y − x + 5y = 2x + 7y", "Only combine terms with identical variable parts and powers."],
      ["Substitution", "if x = 3, then 2x² − 1 = 17", "Replace each occurrence of a variable with its value, using brackets for negative numbers."],
      ["Multiplying brackets", "a(b + c) = ab + ac", "Multiply every term inside the bracket by the factor outside."],
      ["Expanding two brackets", "(x + a)(x + b) = x² + (a + b)x + ab", "Multiply each term in the first bracket by each term in the second."],
      ["Factorising a common factor", "6x + 9 = 3(2x + 3)", "Take the greatest common factor outside the brackets."],
      ["Algebraic fractions", "a/b + c/b = (a + c)/b", "Use a common denominator before adding or subtracting."],
    ],
  },
  {
    id: "linear-equations-inequalities",
    category: "Algebra",
    title: "Linear equations & inequalities",
    level: "Core",
    summary:
      "Solve linear equations by preserving equality and represent solution sets with inequalities and number lines.",
    items: [
      ["Balance method", "3x + 5 = 17  ⇒  x = 4", "Apply the same inverse operation to both sides."],
      ["Equation with brackets", "2(x − 3) = 10  ⇒  x = 8", "Expand or divide first, then isolate the variable."],
      ["Inequality reversal", "−2x > 6  ⇒  x < −3", "Reverse the inequality sign when multiplying or dividing by a negative number."],
      ["Rearranging a formula", "v = u + at  ⇒  t = (v − u)/a", "Use inverse operations to make the required variable the subject."],
      ["Compound inequality", "a < x ≤ b", "Show whether each endpoint is included with <, >, ≤ or ≥."],
    ],
  },
  {
    id: "simultaneous-equations",
    category: "Algebra",
    title: "Simultaneous equations",
    level: "Core",
    summary:
      "Find values that satisfy multiple equations at once using elimination, substitution or graph intersections.",
    items: [
      ["Elimination", "add/subtract equations to remove a variable", "Make one variable’s coefficients equal or opposite, then combine the equations."],
      ["Substitution", "x = 2y + 1; replace x in the other equation", "Rearrange one equation, substitute, solve and substitute back."],
      ["Linear intersection", "two lines meet at the common solution", "The intersection coordinates satisfy both line equations."],
      ["Linear and quadratic", "substitute line expression into quadratic", "This can produce zero, one or two real intersection points."],
      ["Check a solution", "substitute values into every original equation", "A valid pair must satisfy all equations, not just one."],
    ],
  },
  {
    id: "quadratics-polynomials",
    category: "Algebra",
    title: "Quadratics & polynomials",
    level: "Core / AS / A-level",
    summary:
      "Factorise, solve and interpret quadratic expressions, including their roots, turning points and graph shape.",
    items: [
      ["Quadratic formula", "x = (−b ± √(b² − 4ac)) / 2a", "For ax² + bx + c = 0 where a ≠ 0."],
      ["Discriminant", "Δ = b² − 4ac", "Δ > 0 gives two distinct real roots; Δ = 0 one repeated real root; Δ < 0 no real roots."],
      ["Difference of squares", "a² − b² = (a − b)(a + b)", "A useful factorisation pattern."],
      ["Completing the square", "x² + bx + c = (x + b/2)² + c − b²/4", "Reveals the vertex form of a monic quadratic."],
      ["Roots and intercepts", "f(x) = 0 at each x-intercept", "Real roots correspond to where the graph meets or touches the x-axis."],
      ["Remainder theorem", "remainder on division by (x − a) = f(a)", "Evaluate the polynomial at a to find the remainder."],
    ],
  },
  {
    id: "sequences-series",
    category: "Algebra",
    title: "Sequences & series",
    level: "Core / AS / A-level",
    summary:
      "Describe patterns with term-to-term rules, nth terms and sums of arithmetic or geometric sequences.",
    items: [
      ["Arithmetic nth term", "uₙ = a + (n − 1)d", "a is the first term and d is the common difference."],
      ["Arithmetic series sum", "Sₙ = n/2 [2a + (n − 1)d]", "Equivalently, Sₙ = n/2(first term + last term)."],
      ["Geometric nth term", "uₙ = arⁿ⁻¹", "a is the first term and r is the common ratio."],
      ["Finite geometric sum", "Sₙ = a(1 − rⁿ)/(1 − r)", "For r ≠ 1."],
      ["Infinite geometric sum", "S∞ = a/(1 − r)", "Converges only when |r| < 1."],
      ["Quadratic sequences", "constant second difference", "A constant second difference indicates a quadratic nth-term rule."],
    ],
  },
  {
    id: "functions-transformations",
    category: "Functions & graphs",
    title: "Functions, notation & transformations",
    level: "Core / AS / A-level",
    summary:
      "Read function notation, compose and invert functions, and predict how transformations change graphs.",
    items: [
      ["Function notation", "f(x) = 2x + 3", "f(4) means evaluate the rule with input x = 4."],
      ["Composite functions", "(f ∘ g)(x) = f(g(x))", "Apply g first, then apply f to the result."],
      ["Inverse function", "f⁻¹(f(x)) = x", "An inverse reverses the input-output mapping where the function is one-to-one."],
      ["Vertical translation", "y = f(x) + a", "Shifts the graph up by a when a is positive, down when negative."],
      ["Horizontal translation", "y = f(x − a)", "Shifts the graph right by a when a is positive."],
      ["Vertical scaling", "y = af(x)", "Multiplies every output by a; a reflection in the x-axis occurs when a < 0."],
    ],
  },
  {
    id: "coordinate-geometry",
    category: "Functions & graphs",
    title: "Coordinate geometry & straight lines",
    level: "Core / AS / A-level",
    summary:
      "Use coordinates, gradients and line equations to describe geometric relationships in the plane.",
    items: [
      ["Gradient", "m = (y₂ − y₁)/(x₂ − x₁)", "Change in y divided by change in x between two distinct points."],
      ["Line equation", "y = mx + c", "m is gradient and c is the y-intercept."],
      ["Point-gradient form", "y − y₁ = m(x − x₁)", "A line with gradient m passing through (x₁, y₁)."],
      ["Distance formula", "d = √[(x₂ − x₁)² + (y₂ − y₁)²]", "Derived from Pythagoras’ theorem."],
      ["Midpoint", "M = ((x₁ + x₂)/2, (y₁ + y₂)/2)", "The midpoint averages the corresponding coordinates."],
      ["Perpendicular gradients", "m₁m₂ = −1", "For non-vertical perpendicular lines in a Cartesian plane."],
    ],
  },
  {
    id: "geometry-angle-rules",
    category: "Geometry & measure",
    title: "Geometry, angles & polygons",
    level: "Core",
    summary:
      "Use angle facts, parallel-line rules and polygon properties to construct clear geometric arguments.",
    items: [
      ["Angles on a straight line", "sum = 180°", "Adjacent angles on a straight line are supplementary."],
      ["Angles around a point", "sum = 360°", "The angles around one point make a complete turn."],
      ["Triangle angles", "A + B + C = 180°", "Interior angles of every Euclidean triangle sum to 180°."],
      ["Interior angle sum", "(n − 2) × 180°", "For a simple n-sided polygon."],
      ["Regular polygon interior angle", "[(n − 2) × 180°]/n", "All interior angles are equal in a regular polygon."],
      ["Parallel-line angles", "alternate equal · corresponding equal", "These relationships apply when a transversal crosses parallel lines."],
    ],
  },
  {
    id: "area-perimeter-volume",
    category: "Geometry & measure",
    title: "Perimeter, area, surface area & volume",
    level: "Core",
    summary:
      "Choose the correct measure and formula for common two-dimensional shapes and three-dimensional solids.",
    items: [
      ["Triangle area", "A = ½bh", "b is the base and h is the perpendicular height."],
      ["Circle circumference", "C = 2πr = πd", "r is radius and d is diameter."],
      ["Circle area", "A = πr²", "The radius must be expressed in the same units as the result’s length scale."],
      ["Prism volume", "V = cross-sectional area × length", "The cross-section is constant along the prism."],
      ["Cylinder volume", "V = πr²h", "The circular base area is multiplied by the perpendicular height."],
      ["Scale factors", "length k · area k² · volume k³", "A linear scale factor k changes area and volume by its square and cube."],
    ],
  },
  {
    id: "right-triangle-trigonometry",
    category: "Geometry & measure",
    title: "Right-triangle trigonometry",
    level: "Core",
    summary:
      "Relate angles and side lengths in right-angled triangles and use inverse functions to find unknown angles.",
    items: [
      ["Sine ratio", "sin θ = opposite / hypotenuse", "Identify the sides relative to angle θ."],
      ["Cosine ratio", "cos θ = adjacent / hypotenuse", "The hypotenuse is opposite the right angle."],
      ["Tangent ratio", "tan θ = opposite / adjacent", "A useful ratio when the hypotenuse is not involved."],
      ["Pythagoras", "a² + b² = c²", "For a right-angled triangle, c is the hypotenuse."],
      ["Find an angle", "θ = sin⁻¹(opposite/hypotenuse)", "Use inverse trigonometric functions with the correct calculator mode."],
      ["Exact values", "sin 30° = 1/2 · cos 60° = 1/2", "Learn common exact values for 0°, 30°, 45°, 60° and 90°."],
    ],
  },
  {
    id: "circular-measure",
    category: "Geometry & measure",
    title: "Circular measure",
    level: "AS / A-level",
    summary:
      "Use radians to measure angles and calculate arc lengths and sector areas.",
    items: [
      ["Radians", "θ = s/r", "The radian measure is the arc length s divided by the radius r."],
      ["Degrees to radians", "θ radians = θ × π/180", "Convert degrees to radians before using calculus or circular-measure formulas."],
      ["Arc length", "s = rθ", "Use θ in radians and r in consistent length units."],
      ["Sector area", "A = ½r²θ", "Use θ in radians; the result has square units."],
      ["Full turn", "2π radians = 360°", "A half-turn is π radians and a quarter-turn is π/2 radians."],
    ],
  },
  {
    id: "trigonometric-functions-identities",
    category: "Functions & graphs",
    title: "Trigonometric functions, identities & equations",
    level: "AS / A-level",
    summary:
      "Work with trigonometric graphs, identities and equations over a stated interval.",
    items: [
      ["Sine and cosine identity", "sin²x + cos²x = 1", "Use this identity to rewrite expressions or relate sine and cosine."],
      ["Tangent identity", "tan x = sin x / cos x", "The ratio is defined where cos x ≠ 0."],
      ["Double-angle identity", "sin 2x = 2sin x cos x", "A common identity for simplifying products and equations."],
      ["Period of sine and cosine", "2π radians", "The graphs repeat every 2π; tan x repeats every π."],
      ["Solve a trigonometric equation", "find all roots in the stated interval", "Use periodicity and symmetry to include every solution in the requested range."],
    ],
  },
  {
    id: "sine-cosine-rules",
    category: "Geometry & measure",
    title: "Sine rule, cosine rule & triangle area",
    level: "Extension",
    summary:
      "Solve non-right-angled triangles by pairing sides with opposite angles and using included-angle information.",
    items: [
      ["Sine rule", "a/sin A = b/sin B = c/sin C", "Each side is paired with its opposite angle."],
      ["Cosine rule for a side", "c² = a² + b² − 2ab cos C", "C is the included angle between sides a and b."],
      ["Cosine rule for an angle", "cos C = (a² + b² − c²)/(2ab)", "Rearrange to find the included angle C."],
      ["Triangle area", "A = ½ab sin C", "a and b are two sides and C is their included angle."],
      ["Ambiguous sine-rule case", "sin θ = sin(180° − θ)", "Check whether both an acute and an obtuse angle could satisfy the given measurements."],
    ],
  },
  {
    id: "vectors",
    category: "Geometry & measure",
    title: "Vectors & geometric reasoning",
    level: "Extension",
    summary:
      "Represent directed quantities, combine vectors and use ratios to reason about points and lines.",
    items: [
      ["Vector magnitude", "|a| = √(aₓ² + aᵧ²)", "The magnitude is the vector’s length."],
      ["Vector addition", "(aₓ, aᵧ) + (bₓ, bᵧ) = (aₓ+bₓ, aᵧ+bᵧ)", "Add corresponding components."],
      ["Scalar multiplication", "k(aₓ, aᵧ) = (kaₓ, kaᵧ)", "Scales the magnitude and reverses direction if k is negative."],
      ["Displacement vector", "AB = b − a", "Subtract the position vector of A from the position vector of B."],
      ["Collinearity", "one vector is a scalar multiple of the other", "Parallel direction vectors provide a test for points lying on the same line."],
    ],
  },
  {
    id: "exponentials-logarithms",
    category: "Advanced algebra",
    title: "Exponentials & logarithms",
    level: "Extension",
    summary:
      "Use logarithms as inverse powers and solve equations involving exponential growth or decay.",
    items: [
      ["Logarithm definition", "logₐ(x) = y  ⇔  aʸ = x", "For a > 0, a ≠ 1 and x > 0."],
      ["Product law", "logₐ(xy) = logₐx + logₐy", "For positive x and y."],
      ["Power law", "logₐ(xⁿ) = n logₐx", "The exponent becomes a multiplier."],
      ["Change of base", "logₐx = log_bx / log_ba", "Choose a base supported by the calculator, commonly 10 or e."],
      ["Exponential model", "y = Aeᵏᵗ", "A is the initial value; k > 0 models growth and k < 0 decay."],
      ["Compound growth", "A = P(1 + r/n)ⁿᵗ", "r is the annual rate as a decimal and n is compounding periods per year."],
    ],
  },
  {
    id: "matrices",
    category: "Advanced algebra",
    title: "Matrices & transformations",
    level: "Extension",
    summary:
      "Add, multiply and invert small matrices, and connect matrix operations with transformations of the plane.",
    items: [
      ["Matrix addition", "add corresponding entries", "Matrices must have the same dimensions."],
      ["Matrix multiplication", "(m × n)(n × p) → m × p", "The inner dimensions must match; order generally matters."],
      ["2 × 2 determinant", "det([[a,b],[c,d]]) = ad − bc", "A matrix is invertible when its determinant is non-zero."],
      ["2 × 2 inverse", "A⁻¹ = 1/(ad−bc) [[d,−b],[−c,a]]", "Valid when ad − bc ≠ 0."],
      ["Reflection in x-axis", "[[1,0],[0,−1]]", "Multiply a coordinate column vector by the transformation matrix."],
      ["Rotation 90° anticlockwise", "[[0,−1],[1,0]]", "A standard Cartesian rotation about the origin."],
    ],
  },
  {
    id: "counting-probability",
    category: "Data & chance",
    title: "Counting, probability & expected value",
    level: "Core / Extension",
    summary:
      "Count outcomes systematically and connect event probabilities to complements, combined events and long-run averages.",
    items: [
      ["Complement", "P(Aᶜ) = 1 − P(A)", "A and its complement cover all outcomes and cannot occur together."],
      ["Addition rule", "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)", "Subtract the overlap once because it was counted twice."],
      ["Independent events", "P(A ∩ B) = P(A)P(B)", "Independence means the occurrence of one event does not change the probability of the other."],
      ["Expected value", "E(X) = Σ xP(X = x)", "A probability-weighted mean outcome for a discrete random variable."],
      ["Permutations", "nPr = n!/(n−r)!", "Counts ordered selections of r distinct objects from n."],
      ["Combinations", "nCr = n!/[r!(n−r)!]", "Counts selections where order does not matter."],
    ],
  },
  {
    id: "data-statistics",
    category: "Data & chance",
    title: "Data, averages & spread",
    level: "Core",
    summary:
      "Summarise a dataset with measures of centre and variation, and choose statistics that reflect the data.",
    items: [
      ["Mean", "x̄ = Σx/n", "Uses every value but can be strongly affected by outliers."],
      ["Weighted mean", "x̄ = Σ(wx)/Σw", "Use when observations contribute different weights or frequencies."],
      ["Range", "maximum − minimum", "A simple measure of spread that depends only on the two extreme values."],
      ["Population variance", "σ² = Σ(x − μ)²/N", "The mean squared distance from the population mean."],
      ["Sample standard deviation", "s = √[Σ(x − x̄)²/(n − 1)]", "A common unbiased estimator of population variance uses n − 1 in the denominator."],
      ["Interquartile range", "IQR = Q₃ − Q₁", "The spread of the middle half of the ordered data."],
    ],
  },
  {
    id: "proof-reasoning",
    category: "Advanced algebra",
    title: "Proof, reasoning & mathematical language",
    level: "Extension",
    summary:
      "Build valid arguments with definitions, logical steps and clear notation rather than relying on examples alone.",
    items: [
      ["Direct proof", "assumptions → valid steps → conclusion", "Each step should follow from a definition, known result or stated assumption."],
      ["Proof by contradiction", "assume opposite → derive impossibility", "The contradiction shows the original statement must hold under its assumptions."],
      ["Proof by induction", "base case + inductive step", "Show a statement for an initial value and prove that one case implies the next."],
      ["Counterexample", "one valid case that disproves a universal claim", "A single counterexample is enough to disprove an “all” statement."],
      ["Necessary and sufficient", "A ⇒ B vs A ⇔ B", "A biconditional requires proving both directions."],
    ],
  },
  {
    id: "numerical-methods",
    category: "Advanced algebra",
    title: "Numerical methods & approximation",
    level: "Extension",
    summary:
      "Approximate roots and areas when exact algebra is difficult, while checking convergence and error.",
    items: [
      ["Iteration", "xₙ₊₁ = g(xₙ)", "Repeatedly apply a rearranged equation; convergence depends on the function and starting value."],
      ["Newton–Raphson", "xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ)", "Approximates a root when f′(xₙ) is non-zero and the iteration converges."],
      ["Trapezium rule", "∫ₐᵇ f(x)dx ≈ h/2[y₀ + 2Σyᵢ + yₙ]", "Uses equally spaced ordinates with h = (b − a)/n."],
      ["Absolute error", "|estimate − exact value|", "Measures the difference in the original units."],
      ["Percentage error", "absolute error / |exact value| × 100%", "Useful for comparing error sizes across quantities."],
    ],
  },
];

window.initCoursePath({
  chapters,
  basePath: "/Mathematics",
  name: "Mathematics",
  entryNoun: "ideas",
  detailLabel: "Key idea",
  entryHeading: "Concepts, rules & examples",
});
