const chapters = [
  {
    id: "limits",
    category: "Foundations",
    title: "Limits & instantaneous change",
    level: "Core",
    summary:
      "Use limits to describe what a function approaches and to make precise the idea of an instantaneous rate of change.",
    items: [
      ["Limit notation", "limₓ→a f(x) = L", "As x approaches a, the values of f(x) approach L; f(a) need not equal L."],
      ["One-sided limits", "limₓ→a⁻ f(x) · limₓ→a⁺ f(x)", "A two-sided limit exists only when the left and right limits agree."],
      ["Limit laws", "lim(f ± g) = lim f ± lim g", "Sum, product and quotient laws apply when the relevant limits exist and division is defined."],
      ["Indeterminate form", "0/0 is not a value", "Simplify, factor, rationalise or use another valid method before evaluating the limit."],
      ["Derivative as a limit", "f′(x) = limₕ→0 [f(x+h) − f(x)]/h", "The derivative is the limit of average rates of change over shrinking intervals."],
    ],
  },
  {
    id: "continuity",
    category: "Foundations",
    title: "Continuity & discontinuities",
    level: "Core",
    summary:
      "Check whether a function has an unbroken graph at a point and understand common ways continuity can fail.",
    items: [
      ["Continuity at a", "limₓ→a f(x) = f(a)", "The function value exists, the limit exists, and they are equal."],
      ["Removable discontinuity", "limit exists, but value is missing or different", "Often appears as a hole that can be filled by redefining the function."],
      ["Jump discontinuity", "left limit ≠ right limit", "The two one-sided limits are finite but unequal."],
      ["Intermediate Value Theorem", "continuous on [a,b] ⇒ takes every value between f(a), f(b)", "Useful for proving that an equation has a root in an interval."],
      ["Differentiability implies continuity", "differentiable at a ⇒ continuous at a", "The converse is not always true; a sharp corner can be continuous but not differentiable."],
    ],
  },
  {
    id: "first-principles",
    category: "Differentiation",
    title: "Derivative from first principles",
    level: "Core / AS / A-level",
    summary:
      "Derive a gradient function directly from the difference quotient and connect it to the tangent at a point.",
    items: [
      ["Difference quotient", "[f(x+h) − f(x)]/h", "This is the average rate of change from x to x+h."],
      ["First-principles derivative", "f′(x) = limₕ→0 [f(x+h) − f(x)]/h", "Take the limit after simplifying the difference quotient."],
      ["Example: square function", "f(x)=x² ⇒ f′(x)=2x", "Expanding (x+h)² and cancelling the factor h gives the result."],
      ["Tangent gradient", "gradient at x=a is f′(a)", "Substitute the point’s x-coordinate into the derivative."],
      ["Units of a derivative", "output units / input units", "For position in metres against time in seconds, velocity is measured in m s⁻¹."],
    ],
  },
  {
    id: "basic-derivative-rules",
    category: "Differentiation",
    title: "Power, constant & sum rules",
    level: "Core / AS / A-level",
    summary:
      "Differentiate polynomials efficiently using linearity and the power rule.",
    items: [
      ["Power rule", "d/dx(xⁿ) = nxⁿ⁻¹", "For real n where the function is differentiable on the domain considered."],
      ["Constant rule", "d/dx(c) = 0", "A constant function has zero rate of change."],
      ["Constant multiple", "d/dx[cf(x)] = cf′(x)", "A constant factor remains outside the derivative."],
      ["Sum and difference", "(f ± g)′ = f′ ± g′", "Differentiate each term separately."],
      ["Polynomial example", "d/dx(3x⁴ − 2x + 7) = 12x³ − 2", "Apply the power rule term by term."],
    ],
  },
  {
    id: "product-quotient-chain",
    category: "Differentiation",
    title: "Product, quotient & chain rules",
    level: "Core / Extension",
    summary:
      "Differentiate products, quotients and nested functions by tracking how their parts change.",
    items: [
      ["Product rule", "(uv)′ = u′v + uv′", "Differentiate one factor at a time and add the two terms."],
      ["Quotient rule", "(u/v)′ = (u′v − uv′)/v²", "The denominator v must be non-zero."],
      ["Chain rule", "d/dx f(g(x)) = f′(g(x))g′(x)", "Differentiate the outside function, keep the inside, then multiply by the inside derivative."],
      ["Nested power", "d/dx (g(x))ⁿ = n(g(x))ⁿ⁻¹g′(x)", "A direct application of the chain rule."],
      ["Choose a rule", "simplify structure before differentiating", "Identify whether the expression is a product, quotient or composition."],
    ],
  },
  {
    id: "trig-exponential-log-derivatives",
    category: "Differentiation",
    title: "Trigonometric, exponential & logarithmic derivatives",
    level: "Core / AS / A-level",
    summary:
      "Differentiate common trigonometric and exponential functions, remembering the chain rule for composite inputs.",
    items: [
      ["Sine", "d/dx(sin x) = cos x", "Angles are measured in radians in differential calculus."],
      ["Cosine", "d/dx(cos x) = −sin x", "The negative sign is essential."],
      ["Exponential", "d/dx(eˣ) = eˣ", "The exponential function is its own derivative."],
      ["Natural logarithm", "d/dx(ln x) = 1/x", "For x > 0; more generally d/dx ln|x| = 1/x when x ≠ 0."],
      ["Composite example", "d/dx sin(3x) = 3cos(3x)", "Multiply by the derivative of the inner function."],
    ],
  },
  {
    id: "implicit-parametric",
    category: "Differentiation",
    title: "Implicit & parametric differentiation",
    level: "Extension",
    summary:
      "Find gradients when y is not isolated as a function of x or when a curve is described using a parameter.",
    items: [
      ["Implicit derivative", "d/dx(y²) = 2y(dy/dx)", "Treat y as a function of x and apply the chain rule."],
      ["Implicit example", "x² + y² = r² ⇒ dy/dx = −x/y", "Differentiate both sides with respect to x and solve for dy/dx."],
      ["Parametric gradient", "dy/dx = (dy/dt)/(dx/dt)", "Valid where dx/dt ≠ 0."],
      ["Second parametric derivative", "d²y/dx² = [d/dt(dy/dx)]/(dx/dt)", "Differentiate dy/dx with respect to t, then divide by dx/dt."],
      ["Check the point", "substitute x, y or t after differentiating", "Keep track of which variable is the parameter and which is the independent variable."],
    ],
  },
  {
    id: "tangents-normals",
    category: "Applications",
    title: "Tangents, normals & local linearity",
    level: "Core / AS / A-level",
    summary:
      "Use derivatives to write tangent and normal equations and approximate a smooth curve near a known point.",
    items: [
      ["Tangent gradient", "mₜ = f′(a)", "The tangent at (a, f(a)) has the curve’s instantaneous gradient."],
      ["Tangent equation", "y − f(a) = f′(a)(x − a)", "Point-gradient form through (a, f(a))."],
      ["Normal gradient", "mₙ = −1/f′(a)", "For a non-zero tangent gradient; a horizontal tangent has a vertical normal."],
      ["Normal equation", "y − f(a) = mₙ(x − a)", "Use the normal gradient and the same point on the curve."],
      ["Linear approximation", "f(a+h) ≈ f(a) + hf′(a)", "Accuracy improves for small h near a smooth point."],
    ],
  },
  {
    id: "stationary-points-curve-sketching",
    category: "Applications",
    title: "Stationary points & curve sketching",
    level: "Core / AS / A-level",
    summary:
      "Locate stationary points, classify their local behaviour and combine derivative information to sketch a curve.",
    items: [
      ["Stationary point", "f′(x) = 0", "The tangent is horizontal, but the point need not be a maximum or minimum."],
      ["Second derivative test", "f′(a)=0; f″(a)>0 → local minimum", "If f″(a)<0 there is a local maximum; if f″(a)=0 the test is inconclusive."],
      ["Increasing and decreasing", "f′(x)>0 increasing · f′(x)<0 decreasing", "The derivative sign describes local change across an interval."],
      ["Concavity", "f″(x)>0 concave up · f″(x)<0 concave down", "Concavity indicates how the gradient itself changes."],
      ["Inflection point", "concavity changes sign", "A stationary inflection also has f′(a)=0; not every point with f″(a)=0 is an inflection."],
    ],
  },
  {
    id: "optimization-related-rates",
    category: "Applications",
    title: "Optimization & related rates",
    level: "Extension",
    summary:
      "Translate a changing situation into equations, differentiate and interpret the result with its domain and units.",
    items: [
      ["Optimization workflow", "define variable → objective → constraints → differentiate", "Check endpoints and whether a stationary point is a maximum or minimum."],
      ["Critical values", "f′(x)=0 or f′ undefined", "Only values in the problem’s domain are candidates for an optimum."],
      ["Related rates", "differentiate a relation with respect to time t", "Treat each changing quantity as a function of time."],
      ["Chain rule with time", "dV/dt = (dV/dr)(dr/dt)", "Connect the rate of change of volume to the rate of change of radius."],
      ["Units check", "rate units = quantity units / time", "For example, an area rate can be measured in m² s⁻¹."],
    ],
  },
  {
    id: "antiderivatives",
    category: "Integration",
    title: "Antiderivatives & indefinite integrals",
    level: "Core / AS / A-level",
    summary:
      "Reverse differentiation to find families of functions whose derivative is a given expression.",
    items: [
      ["Indefinite integral", "∫f(x)dx = F(x) + C", "F′(x)=f(x); C represents an arbitrary constant."],
      ["Power rule for integration", "∫xⁿdx = xⁿ⁺¹/(n+1) + C", "For n ≠ −1 on an interval where the expression is defined."],
      ["Reciprocal rule", "∫1/x dx = ln|x| + C", "Valid separately on intervals excluding x = 0."],
      ["Constant multiple", "∫cf(x)dx = c∫f(x)dx", "A constant multiplier can be taken outside the integral."],
      ["Check by differentiation", "differentiate the proposed antiderivative", "The result should simplify back to the integrand."],
    ],
  },
  {
    id: "integration-rules",
    category: "Integration",
    title: "Integration rules & standard forms",
    level: "Core / AS / A-level",
    summary:
      "Use linearity and standard antiderivatives to integrate sums, powers, trigonometric and exponential functions.",
    items: [
      ["Linearity", "∫(f ± g)dx = ∫f dx ± ∫g dx", "Integrate each term separately."],
      ["Exponential", "∫eˣ dx = eˣ + C", "The exponential is its own antiderivative."],
      ["Sine", "∫sin x dx = −cos x + C", "Differentiate −cos x to check the sign."],
      ["Cosine", "∫cos x dx = sin x + C", "Differentiate sin x to check."],
      ["Linear inner function", "∫f(ax+b)dx = F(ax+b)/a + C", "When F′ = f and a ≠ 0."],
    ],
  },
  {
    id: "substitution",
    category: "Integration",
    title: "Integration by substitution",
    level: "Extension",
    summary:
      "Simplify a composite integrand by changing variables, transforming the differential and updating bounds when needed.",
    items: [
      ["Choose a substitution", "u = g(x)", "Look for an inner function whose derivative also appears in the integrand."],
      ["Transform the differential", "du = g′(x)dx", "Rewrite the whole integral in terms of u before integrating."],
      ["Reverse substitution", "replace u with g(x)", "For an indefinite integral, return to the original variable and include C."],
      ["Definite bounds", "x=a,b → u=g(a),g(b)", "When integrating fully in u, change both limits."],
      ["Example pattern", "∫2x cos(x²)dx = sin(x²)+C", "Use u=x², so du=2x dx."],
    ],
  },
  {
    id: "integration-by-parts",
    category: "Integration",
    title: "Integration by parts",
    level: "Extension",
    summary:
      "Convert a product integral into a simpler integral using the product rule in reverse.",
    items: [
      ["Integration by parts", "∫u dv = uv − ∫v du", "Choose u and dv so the remaining integral is simpler."],
      ["Definite form", "∫ₐᵇu dv = [uv]ₐᵇ − ∫ₐᵇv du", "Evaluate the boundary term at both limits."],
      ["Repeated parts", "differentiate the polynomial factor", "For polynomial times exponential or trigonometric functions, repeated application may simplify the expression."],
      ["Choice of u", "differentiate u; integrate dv", "A good choice makes du simpler and v manageable."],
      ["Check", "differentiate or compare dimensions", "Use a derivative check when the resulting antiderivative is manageable."],
    ],
  },
  {
    id: "trig-partial-fractions",
    category: "Integration",
    title: "Trigonometric integrals & partial fractions",
    level: "Extension",
    summary:
      "Choose identities or algebraic decomposition to rewrite integrands into standard forms.",
    items: [
      ["Pythagorean identity", "sin²x + cos²x = 1", "Can simplify expressions containing both sine and cosine."],
      ["Double-angle identity", "sin(2x) = 2sin x cos x", "Useful for rewriting products of trigonometric functions."],
      ["Partial fraction form", "1/[(x+a)(x+b)] = A/(x+a)+B/(x+b)", "Find constants by clearing denominators and matching coefficients or substituting roots."],
      ["Repeated linear factor", "A/(x−a) + B/(x−a)²", "Include a term for each power up to the repeated factor’s multiplicity."],
      ["Improper rational function", "divide first if degree(top) ≥ degree(bottom)", "Polynomial division may be needed before partial fractions."],
    ],
  },
  {
    id: "definite-integrals-ftc",
    category: "Integration",
    title: "Definite integrals & the Fundamental Theorem",
    level: "Core / AS / A-level",
    summary:
      "Evaluate accumulated signed change by finding an antiderivative and applying the interval’s endpoints.",
    items: [
      ["Evaluation rule", "∫ₐᵇf(x)dx = F(b) − F(a)", "F is any antiderivative of f; the constant cancels."],
      ["Area sign", "below x-axis contributes negatively", "A definite integral is signed area, not always total geometric area."],
      ["Additivity", "∫ₐᶜf = ∫ₐᵇf + ∫ᵦᶜf", "Split an interval at a convenient point."],
      ["Accumulation function", "A(x)=∫ₐˣ f(t)dt ⇒ A′(x)=f(x)", "A continuous integrand gives this derivative relationship."],
      ["Average value", "f_avg = 1/(b−a) ∫ₐᵇf(x)dx", "The mean function value over an interval of non-zero length."],
    ],
  },
  {
    id: "areas-volumes",
    category: "Applications",
    title: "Area between curves & volumes",
    level: "Extension",
    summary:
      "Apply integration to areas and solids of revolution, carefully selecting which curve or radius is larger.",
    items: [
      ["Area under a curve", "A = ∫ₐᵇ f(x)dx", "For non-negative f on the interval; otherwise split where the curve crosses the axis."],
      ["Area between curves", "A = ∫ₐᵇ [top − bottom] dx", "Find intersection points to determine bounds and which curve lies above."],
      ["Disk volume", "V = π∫ₐᵇ [R(x)]² dx", "Rotate a region about an axis when cross-sections are disks of radius R."],
      ["Washer volume", "V = π∫ₐᵇ [R(x)² − r(x)²] dx", "Subtract the inner radius squared from the outer radius squared."],
      ["Units", "area units² · volume units³", "Check that the result has the dimensions expected."],
    ],
  },
  {
    id: "differential-equations",
    category: "Applications",
    title: "Introductory differential equations",
    level: "Extension",
    summary:
      "Model a quantity whose rate depends on its current value, then use an initial condition to select a particular solution.",
    items: [
      ["Exponential growth model", "dy/dt = ky ⇒ y = Aeᵏᵗ", "k > 0 gives growth; k < 0 gives decay."],
      ["Separation of variables", "g(y)dy = f(x)dx", "Rearrange so each variable appears with its differential on one side."],
      ["Initial condition", "y(x₀)=y₀", "Substitute the known point after integrating to determine the constant."],
      ["Equilibrium solution", "dy/dt = 0", "A constant solution occurs where the rate function is zero."],
      ["Interpret parameters", "units of k = 1/time", "Check that both sides of a rate equation have matching units."],
    ],
  },
  {
    id: "series-approximation",
    category: "Advanced topics",
    title: "Series, local approximation & error",
    level: "Extension",
    summary:
      "Approximate smooth functions near a point using polynomial expansions and understand how omitted terms affect accuracy.",
    items: [
      ["Taylor polynomial", "f(x) ≈ Σ f⁽ⁿ⁾(a)(x−a)ⁿ/n!", "A finite polynomial built from derivatives at a."],
      ["Maclaurin series", "Taylor series centred at a = 0", "A special case of a Taylor expansion."],
      ["Exponential series", "eˣ = 1 + x + x²/2! + x³/3! + …", "The infinite series converges for every real x."],
      ["Sine series", "sin x = x − x³/3! + x⁵/5! − …", "Use radians for these standard expansions."],
      ["Remainder term", "actual value − polynomial approximation", "An error bound often depends on a bound for a higher derivative."],
    ],
  },
];

window.initCoursePath({
  chapters,
  basePath: "/Calculus",
  name: "Calculus",
  entryNoun: "rules",
  detailLabel: "Key idea",
  entryHeading: "Rules, relationships & examples",
});
