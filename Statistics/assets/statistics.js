const chapters = [
  {
    id: "data-types-study-design",
    category: "Data & study design",
    title: "Data types, variables & study design",
    level: "Core",
    summary:
      "Identify what kind of data has been collected and plan a study that can answer a clear question.",
    items: [
      ["Categorical data", "labels or groups", "Nominal categories have no natural order; ordinal categories do."],
      ["Quantitative data", "numerical measurements or counts", "Discrete values are countable; continuous measurements can take values across an interval."],
      ["Explanatory and response variables", "predictor → outcome", "A study may investigate association without proving that one variable causes the other."],
      ["Population and sample", "population → selected sample", "A sample is used to learn about a larger population."],
      ["Observational study", "record variables without assigning treatment", "Can reveal associations, but confounding may prevent causal conclusions."],
      ["Experiment", "assign treatments → measure outcomes", "Random assignment can help balance confounders between groups."],
    ],
  },
  {
    id: "sampling-methods-bias",
    category: "Data & study design",
    title: "Sampling methods, bias & reliability",
    level: "Core",
    summary:
      "Compare ways of selecting participants and recognise how selection, non-response and measurement can distort results.",
    items: [
      ["Simple random sample", "every sample of size n has equal chance", "A random mechanism selects units from a defined sampling frame."],
      ["Systematic sample", "choose every k-th unit after a random start", "Can be efficient, but periodic patterns in the list may introduce bias."],
      ["Stratified sample", "sample within groups proportional to group size", "Helps ensure important subgroups are represented."],
      ["Convenience sample", "select whoever is easiest to reach", "Fast, but often poorly representative of the target population."],
      ["Non-response bias", "responders differ from non-responders", "A large sample can still be biased when participation is selective."],
      ["Randomisation", "use chance to allocate or select", "Reduces systematic selection effects; it does not guarantee a perfectly balanced sample."],
    ],
  },
  {
    id: "tables-charts",
    category: "Descriptive statistics",
    title: "Frequency tables & data displays",
    level: "Core / AS / A-level",
    summary:
      "Organise observations and select a display that matches the variable type and the question.",
    items: [
      ["Relative frequency", "frequency / total frequency", "Relative frequencies sum to 1, subject to rounding."],
      ["Bar chart", "separate bars for categories or discrete values", "Bar width does not represent a continuous interval."],
      ["Histogram density", "frequency density = frequency / class width", "Area of each bar represents frequency; bar heights need not equal frequencies."],
      ["Cumulative frequency", "running total of frequencies", "A cumulative frequency curve can help estimate medians and percentiles."],
      ["Time-series plot", "value against time", "Shows trends and repeated patterns over time."],
      ["Misleading graph check", "axes · scales · bins · missing context", "Check whether truncated axes or unequal intervals exaggerate a difference."],
    ],
  },
  {
    id: "measures-of-center",
    category: "Descriptive statistics",
    title: "Mean, median, mode & weighted averages",
    level: "Core / AS / A-level",
    summary:
      "Choose a measure of centre that suits the distribution and explain how unusual values affect it.",
    items: [
      ["Arithmetic mean", "x̄ = Σxᵢ/n", "Uses every value, but can be pulled by extreme observations."],
      ["Frequency mean", "x̄ = Σ(fx)/Σf", "Multiply each value by its frequency before summing."],
      ["Weighted mean", "x̄ = Σ(wᵢxᵢ)/Σwᵢ", "Use weights when observations contribute different amounts."],
      ["Median", "middle ordered value", "For even n, average the two central values in the usual numerical convention."],
      ["Mode", "most frequent value or category", "A dataset can have more than one mode or no uniquely most frequent value."],
      ["Robust centre", "median resists extreme values", "The median is often more representative for a strongly skewed distribution."],
    ],
  },
  {
    id: "measures-of-spread",
    category: "Descriptive statistics",
    title: "Range, variance, standard deviation & quartiles",
    level: "Core / AS / A-level",
    summary:
      "Describe how spread out observations are and understand what different measures reveal.",
    items: [
      ["Range", "maximum − minimum", "Quick to calculate but depends entirely on two observations."],
      ["Interquartile range", "IQR = Q₃ − Q₁", "Measures the spread of the middle half of ordered data."],
      ["Population variance", "σ² = Σ(xᵢ − μ)²/N", "The average squared distance from the population mean."],
      ["Population standard deviation", "σ = √[Σ(xᵢ − μ)²/N]", "Returns spread to the same units as the observations."],
      ["Sample variance", "s² = Σ(xᵢ − x̄)²/(n − 1)", "The n−1 denominator is commonly used for an unbiased estimate of population variance."],
      ["Outlier rule", "below Q₁ − 1.5 IQR or above Q₃ + 1.5 IQR", "A common boxplot flag, not proof that a value is erroneous."],
    ],
  },
  {
    id: "grouped-data-estimates",
    category: "Descriptive statistics",
    title: "Grouped data & estimated statistics",
    level: "Core / AS / A-level",
    summary:
      "Estimate summaries from class intervals while recognising that grouping loses information about individual observations.",
    items: [
      ["Class midpoint", "(lower boundary + upper boundary)/2", "Use the midpoint as a representative value for an interval."],
      ["Estimated grouped mean", "Σ(f × midpoint)/Σf", "An estimate because individual values within each class are unknown."],
      ["Modal class", "class with the greatest frequency", "For unequal class widths, compare frequency densities instead."],
      ["Histogram area", "frequency density × class width = frequency", "The area, rather than bar height alone, represents frequency."],
      ["Grouped median", "interpolate within the median class", "Assumes observations are spread evenly through the class interval."],
    ],
  },
  {
    id: "probability-basics",
    category: "Probability",
    title: "Probability rules & sample spaces",
    level: "Core / AS / A-level",
    summary:
      "Describe uncertainty numerically and use sample spaces, complements and event unions consistently.",
    items: [
      ["Probability bounds", "0 ≤ P(A) ≤ 1", "Probability 0 means impossible under the model; 1 means certain."],
      ["Complement", "P(Aᶜ) = 1 − P(A)", "A and its complement are mutually exclusive and cover the sample space."],
      ["Addition rule", "P(A ∪ B) = P(A)+P(B)−P(A ∩ B)", "Subtract the overlap to avoid counting it twice."],
      ["Mutually exclusive events", "P(A ∩ B) = 0", "They cannot occur together, so P(A ∪ B) = P(A)+P(B)."],
      ["Equally likely outcomes", "P(A) = favourable outcomes / total outcomes", "Use only when outcomes are equally likely."],
      ["Relative frequency", "estimated P(A) ≈ occurrences / trials", "The estimate often stabilises as the number of comparable trials grows."],
    ],
  },
  {
    id: "counting-combinatorics",
    category: "Probability",
    title: "Counting principles, permutations & combinations",
    level: "AS / A-level",
    summary:
      "Count possible outcomes by splitting choices into stages and deciding whether order matters.",
    items: [
      ["Product rule", "m choices then n choices → mn outcomes", "Multiply the number of choices at each independent stage."],
      ["Factorial", "n! = n(n−1)…2·1", "The number of ways to arrange n distinct objects."],
      ["Permutation", "nPr = n!/(n−r)!", "Counts ordered selections of r distinct objects from n."],
      ["Combination", "nCr = n!/[r!(n−r)!]", "Counts selections of r objects when order does not matter."],
      ["Binomial coefficient symmetry", "nCr = nC(n−r)", "Choosing r objects to include is equivalent to choosing n−r to leave out."],
      ["With replacement", "number of outcomes per choice stays available", "Check whether an item can be selected again before using a counting formula."],
    ],
  },
  {
    id: "conditional-probability",
    category: "Probability",
    title: "Conditional probability & tree diagrams",
    level: "Core / AS / A-level",
    summary:
      "Update probabilities when information is known and follow branches through multi-stage experiments.",
    items: [
      ["Conditional probability", "P(A|B) = P(A ∩ B)/P(B)", "Requires P(B) > 0."],
      ["Multiplication rule", "P(A ∩ B) = P(A|B)P(B)", "Read a tree diagram by multiplying probabilities along a path."],
      ["Total probability", "P(A) = Σ P(A|Bᵢ)P(Bᵢ)", "Partition the sample space into mutually exclusive, exhaustive cases."],
      ["Bayes’ theorem", "P(B|A) = P(A|B)P(B)/P(A)", "Reverse a conditional probability using the joint event."],
      ["Tree diagram", "branches · multiply along · add across", "Update branch probabilities when sampling without replacement."],
    ],
  },
  {
    id: "independence",
    category: "Probability",
    title: "Independence & combined events",
    level: "Core / AS / A-level",
    summary:
      "Distinguish independent events from mutually exclusive events and calculate combined probabilities.",
    items: [
      ["Independent events", "P(A ∩ B) = P(A)P(B)", "Equivalently, P(A|B)=P(A) when P(B)>0."],
      ["Not independent", "P(A|B) ≠ P(A)", "Knowing B occurred changes the probability of A."],
      ["Mutually exclusive is not independent", "P(A ∩ B)=0", "If both events have positive probability, mutual exclusivity means they are dependent."],
      ["At least one", "P(A or B) = 1 − P(neither)", "The complement method can simplify multi-event calculations."],
      ["With replacement", "probabilities often remain unchanged", "Independence follows only when the experiment model supports it."],
    ],
  },
  {
    id: "random-variables-expectation",
    category: "Distributions",
    title: "Discrete random variables, expectation & variance",
    level: "Core / AS / A-level",
    summary:
      "Summarise the possible values of a random variable and calculate its long-run mean and spread.",
    items: [
      ["Probability distribution", "Σ P(X=x) = 1", "List every possible value with its probability."],
      ["Expectation", "E(X) = Σ xP(X=x)", "The long-run average value predicted by the model."],
      ["Variance", "Var(X)=E(X²)−[E(X)]²", "An equivalent form to the mean squared deviation."],
      ["Linear transformation", "E(aX+b)=aE(X)+b", "Adding b shifts the mean; multiplying by a scales it."],
      ["Variance scaling", "Var(aX+b)=a²Var(X)", "Adding a constant does not change variance."],
      ["Standard deviation", "SD(X)=√Var(X)", "Expresses spread in the original units of X."],
    ],
  },
  {
    id: "binomial-distribution",
    category: "Distributions",
    title: "Binomial distribution",
    level: "Core / AS / A-level",
    summary:
      "Model the number of successes in a fixed number of independent trials with the same success probability.",
    items: [
      ["Binomial conditions", "fixed n · two outcomes · independent · constant p", "Check the assumptions before using a binomial model."],
      ["Probability mass function", "P(X=k)=nCk pᵏ(1−p)ⁿ⁻ᵏ", "For k = 0,1,…,n."],
      ["Mean", "E(X)=np", "The expected number of successes."],
      ["Variance", "Var(X)=np(1−p)", "The spread of a binomial count."],
      ["At least one success", "P(X≥1)=1−P(X=0)", "Often simpler to calculate using the complement."],
    ],
  },
  {
    id: "geometric-poisson",
    category: "Distributions",
    title: "Geometric & Poisson models",
    level: "Extension",
    summary:
      "Model the waiting time to a first success or the count of events in a fixed interval under appropriate assumptions.",
    items: [
      ["Geometric model", "P(X=k)=(1−p)ᵏ⁻¹p", "Counts the trial number of the first success for independent trials with constant p."],
      ["Geometric mean", "E(X)=1/p", "The expected number of trials up to and including the first success."],
      ["Poisson probability", "P(X=k)=e⁻λ λᵏ/k!", "For k = 0,1,2,… and rate parameter λ > 0."],
      ["Poisson mean and variance", "E(X)=Var(X)=λ", "A defining property of the Poisson distribution."],
      ["Poisson assumptions", "events occur independently at a steady average rate", "Check whether the setting is plausibly modelled by a constant rate."],
    ],
  },
  {
    id: "continuous-random-variables",
    category: "Distributions",
    title: "Continuous random variables & density",
    level: "Extension",
    summary:
      "Interpret a probability density as a curve whose area over an interval gives probability.",
    items: [
      ["Density conditions", "f(x) ≥ 0 · ∫ f(x)dx = 1", "The total area under a probability density function is 1."],
      ["Interval probability", "P(a ≤ X ≤ b)=∫ₐᵇ f(x)dx", "For a continuous variable, a single exact value has probability zero."],
      ["Cumulative distribution", "F(x)=P(X≤x)", "For a continuous distribution, F′(x)=f(x) where differentiable."],
      ["Expectation", "E(X)=∫ x f(x)dx", "Integrate over the full support of the distribution."],
      ["Variance", "Var(X)=E(X²)−[E(X)]²", "The second moment is E(X²), not [E(X)]²."],
    ],
  },
  {
    id: "normal-distribution",
    category: "Distributions",
    title: "Normal distribution & standard scores",
    level: "Core / AS / A-level",
    summary:
      "Standardise values from a normal model and use cumulative probabilities to compare observations with the distribution.",
    items: [
      ["Normal notation", "X ~ N(μ, σ²)", "This convention uses μ for the mean and σ² for the variance; verify your course notation."],
      ["Standard score", "z = (x − μ)/σ", "Counts how many standard deviations x lies above or below the mean."],
      ["Standard normal", "Z ~ N(0,1)", "A standardised normal variable has mean 0 and standard deviation 1."],
      ["Symmetry", "P(X ≤ μ) = 0.5", "The mean, median and mode coincide for a normal distribution."],
      ["Empirical rule", "about 68%, 95%, 99.7% within 1, 2, 3 SD", "These are approximate proportions for a normal model."],
      ["Inverse normal", "find x from a cumulative probability", "Check whether the required area is left-tail, right-tail or between two values."],
    ],
  },
  {
    id: "sampling-distributions",
    category: "Inference",
    title: "Sampling distributions & standard error",
    level: "Extension",
    summary:
      "Understand how a statistic varies from sample to sample and why larger samples usually give more precise estimates.",
    items: [
      ["Sample mean", "E(X̄)=μ", "For independent observations with common population mean μ."],
      ["Standard error of the mean", "SE(X̄)=σ/√n", "Applies to independent observations with population SD σ."],
      ["Estimated standard error", "SE ≈ s/√n", "Uses the sample standard deviation when σ is unknown."],
      ["Central Limit Theorem", "standardised sample mean approaches normality", "Under common conditions, the approximation improves as sample size grows."],
      ["Sample proportion", "p̂ = successes/n", "A sample estimate of the population proportion p."],
    ],
  },
  {
    id: "confidence-intervals",
    category: "Inference",
    title: "Confidence intervals & estimation",
    level: "Extension",
    summary:
      "Construct an interval estimate and explain what its confidence level means under repeated sampling.",
    items: [
      ["Known-SD mean interval", "x̄ ± z* σ/√n", "A standard normal critical value z* is used under the model assumptions."],
      ["Estimated-SD mean interval", "x̄ ± t* s/√n", "A t critical value is commonly used when estimating the mean with unknown population SD."],
      ["Confidence level", "long-run coverage of the procedure", "A 95% method captures the fixed parameter in about 95% of repeated samples under its assumptions."],
      ["Margin of error", "critical value × standard error", "Larger samples generally reduce standard error when other conditions stay the same."],
      ["Interval interpretation", "estimate ± uncertainty", "Do not interpret a frequentist confidence interval as a probability statement about a fixed parameter after observing the data."],
    ],
  },
  {
    id: "hypothesis-testing",
    category: "Inference",
    title: "Hypothesis tests, p-values & errors",
    level: "Extension",
    summary:
      "Evaluate evidence against a null model using a test statistic, a significance level and an appropriate conclusion.",
    items: [
      ["Null and alternative", "H₀: parameter = value · H₁: alternative claim", "Specify hypotheses about a population parameter before examining the test result."],
      ["p-value", "P(result at least as extreme | H₀ true)", "A p-value is not the probability that H₀ is true."],
      ["Decision rule", "reject H₀ if p-value ≤ α", "α is the chosen significance level; state the conclusion in context."],
      ["Type I error", "reject a true H₀", "Its probability is controlled by the test’s significance level under the model."],
      ["Type II error", "fail to reject a false H₀", "Power is the probability of rejecting H₀ when a specified alternative is true."],
      ["One- and two-sided tests", "directional H₁ vs any difference", "Choose the alternative hypothesis to match the question before seeing the data."],
    ],
  },
  {
    id: "correlation-regression",
    category: "Relationships",
    title: "Correlation, regression & residuals",
    level: "Core / Extension",
    summary:
      "Describe association between paired variables, fit a linear model and examine how well it represents the data.",
    items: [
      ["Pearson correlation", "−1 ≤ r ≤ 1", "Measures strength and direction of linear association, not causation."],
      ["Least-squares line", "ŷ = a + bx", "The fitted line minimises the sum of squared vertical residuals."],
      ["Residual", "e = observed y − predicted ŷ", "Residual plots can reveal patterns that a linear model misses."],
      ["Coefficient of determination", "R² = 1 − SSE/SST", "In a standard regression setting, it describes the proportion of response variation explained by the fitted model."],
      ["Extrapolation", "predict beyond observed x-range", "May be unreliable when the relationship changes outside the measured range."],
      ["Correlation is not causation", "association alone ≠ causal effect", "Confounding, selection and reverse causality can explain observed relationships."],
    ],
  },
  {
    id: "chi-square-tests",
    category: "Inference",
    title: "Chi-square tests & categorical data",
    level: "Extension",
    summary:
      "Compare observed category counts with expected counts to test a stated model or association.",
    items: [
      ["Chi-square statistic", "χ² = Σ (O−E)²/E", "O is an observed count and E is the corresponding expected count."],
      ["Goodness-of-fit degrees of freedom", "df = categories − 1 − estimated parameters", "The exact degrees of freedom depend on constraints and fitted parameters."],
      ["Independence expected count", "E = row total × column total / grand total", "Construct expected counts under the assumption that row and column variables are independent."],
      ["Test assumptions", "counts · independent observations · adequate expected values", "Check the course’s required minimum expected-count rule before using the approximation."],
      ["Conclusion", "compare p-value with α", "A significant result indicates evidence of a difference or association, not its cause."],
    ],
  },
];

window.initCoursePath({
  chapters,
  basePath: "/Statistics",
  name: "Statistics & Probability",
  entryNoun: "ideas",
  detailLabel: "Key idea",
  entryHeading: "Concepts, rules & formulas",
});
