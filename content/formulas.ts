import type { FormulaSheet } from "@/lib/types";

export const formulaSheets: FormulaSheet[] = [
  {
    slug: "data-sampling",
    title: "Data & Sampling",
    emoji: "🗂️",
    sections: [
      {
        name: "Frequency distributions",
        formulas: [
          { name: "Class width", formula: "$\\text{width} = \\frac{\\text{range}}{\\text{number of classes}}$", when: "Range = max − min; round the width up to a convenient number." },
          { name: "Relative frequency", formula: "$\\text{rel. freq} = \\frac{\\text{class frequency}}{\\text{total observations}}$", when: "Sum of relative frequencies is always 1." },
          { name: "Percentage", formula: "$\\% = \\text{relative frequency} \\times 100$" },
        ],
      },
      {
        name: "Sampling methods",
        formulas: [
          { name: "Simple random sample", formula: "$P(\\text{selected}) = \\frac{1}{N}$", when: "Every member has an equal chance of being chosen (e.g. using random numbers)." },
          { name: "Stratified sample size", formula: "$n_i = \\left(\\frac{N_i}{N}\\right) n$", when: "Split population into strata, then sample proportionally from each." },
        ],
      },
      {
        name: "Types of statistics",
        formulas: [
          { name: "Descriptive statistics", formula: "$\\text{describe the sample}$", when: "Averages, spread, tables, charts — summarising the data collected." },
          { name: "Inferential statistics", formula: "$\\text{estimate the population from the sample}$", when: "Confidence intervals, hypothesis tests — generalising beyond the data." },
        ],
      },
    ],
  },
  {
    slug: "descriptive-statistics",
    title: "Descriptive Statistics",
    emoji: "📊",
    sections: [
      {
        name: "Measures of central tendency",
        formulas: [
          { name: "Mean (ungrouped)", formula: "$\\bar{x} = \\frac{\\sum x}{n}$" },
          { name: "Mean (grouped)", formula: "$\\bar{x} = \\frac{\\sum fx}{\\sum f}$", when: "$x$ = class midpoint, $f$ = class frequency." },
          { name: "Median (ungrouped)", formula: "$\\text{median} = \\frac{n+1}{2}\\,^{\\text{th}} \\text{ value (sorted)}$" },
          { name: "Median (grouped)", formula: "$\\text{median} = L + \\frac{\\frac{n}{2} - CF}{f} \\times w$", when: "$L$ = lower boundary of median class, $CF$ = cumulative frequency before it, $f$ = median class frequency, $w$ = width." },
          { name: "Mode (grouped)", formula: "$\\text{mode} = L + \\frac{d_1}{d_1 + d_2} \\times w$", when: "$d_1$ = frequency of modal class − previous, $d_2$ = frequency of modal class − next." },
        ],
      },
      {
        name: "Measures of dispersion",
        formulas: [
          { name: "Range", formula: "$\\text{range} = \\max - \\min$" },
          { name: "Sample variance", formula: "$s^2 = \\frac{\\sum (x - \\bar{x})^2}{n-1} = \\frac{\\sum x^2 - \\frac{(\\sum x)^2}{n}}{n-1}$", when: "Divide by $n-1$ for a sample; the second form is easier to compute by hand." },
          { name: "Population variance", formula: "$\\sigma^2 = \\frac{\\sum (x - \\bar{x})^2}{N}$", when: "Divide by $N$ when the data is the whole population." },
          { name: "Standard deviation", formula: "$s = \\sqrt{s^2}$" },
          { name: "Coefficient of variation", formula: "$CV = \\frac{s}{\\bar{x}} \\times 100\\%$", when: "Compares variability between datasets with different units or means." },
        ],
      },
      {
        name: "Measures of position",
        formulas: [
          { name: "Quartiles", formula: "$Q_k = \\frac{k(n+1)}{4}\\,^{\\text{th}} \\text{ value (sorted)}$", when: "$k = 1, 2, 3$ for the first, second and third quartile." },
          { name: "Interquartile range", formula: "$IQR = Q_3 - Q_1$", when: "Robust measure of spread; not affected by outliers." },
        ],
      },
    ],
  },
  {
    slug: "probability",
    title: "Introduction to Probability",
    emoji: "🎲",
    sections: [
      {
        name: "Counting",
        formulas: [
          { name: "Permutation", formula: "$\\,^nP_r = \\frac{n!}{(n-r)!}$", when: "Order matters." },
          { name: "Combination", formula: "$\\,^nC_r = \\frac{n!}{r!(n-r)!}$", when: "Order does not matter." },
        ],
      },
      {
        name: "Rules of probability",
        formulas: [
          { name: "Classical probability", formula: "$P(A) = \\frac{n(A)}{n(S)}$", when: "All outcomes equally likely." },
          { name: "Complement rule", formula: "$P(A') = 1 - P(A)$" },
          { name: "Special addition rule", formula: "$P(A \\cup B) = P(A) + P(B)$", when: "A and B mutually exclusive." },
          { name: "General addition rule", formula: "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$" },
          { name: "Conditional probability", formula: "$P(A|B) = \\frac{P(A \\cap B)}{P(B)}$", when: "$P(B) > 0$." },
          { name: "General multiplication rule", formula: "$P(A \\cap B) = P(A)\\,P(B|A) = P(B)\\,P(A|B)$" },
          { name: "Independence", formula: "$P(A \\cap B) = P(A)P(B)$", when: "If this holds, A and B are independent." },
        ],
      },
      {
        name: "Bayes & total probability",
        formulas: [
          { name: "Law of total probability", formula: "$P(A) = \\sum P(A|B_i)P(B_i)$", when: "The $B_i$ partition the sample space." },
          { name: "Bayes' theorem", formula: "$P(B_i|A) = \\frac{P(A|B_i)P(B_i)}{\\sum P(A|B_j)P(B_j)}$", when: "Updates the probability of a cause after an effect is observed." },
        ],
      },
    ],
  },
  {
    slug: "probability-distributions",
    title: "Probability Distributions",
    emoji: "📈",
    sections: [
      {
        name: "Discrete distributions",
        formulas: [
          { name: "Expected value", formula: "$E(X) = \\sum x_i P(x_i)$" },
          { name: "Variance", formula: "$V(X) = \\sum (x_i - \\mu)^2 P(x_i) = E(X^2) - [E(X)]^2$" },
          { name: "Binomial probability", formula: "$P(X = x) = \\,^nC_x\\, p^x (1-p)^{n-x}$", when: "n trials, constant success probability p, x successes." },
          { name: "Binomial mean", formula: "$\\mu = np$" },
          { name: "Binomial variance", formula: "$\\sigma^2 = np(1-p)$" },
          { name: "Poisson probability", formula: "$P(X = x) = \\frac{e^{-\\lambda}\\lambda^x}{x!}$", when: "Counts of events in a fixed interval; $\\lambda$ = average rate." },
          { name: "Poisson mean & variance", formula: "$\\mu = \\lambda, \\quad \\sigma^2 = \\lambda$" },
        ],
      },
      {
        name: "Continuous distributions",
        formulas: [
          { name: "z-score", formula: "$z = \\frac{x - \\mu}{\\sigma}$", when: "Standardises a normal observation." },
          { name: "Normal CDF link", formula: "$P(X \\le x) = \\Phi(z) = P(Z \\le z)$", when: "Read the area from the standard normal (z) table." },
          { name: "Back-solve for x", formula: "$x = \\mu + z\\sigma$", when: "Given a probability, find the raw value." },
          { name: "Empirical rule", formula: "$\\mu \\pm \\sigma$: 68%, $\\; \\mu \\pm 2\\sigma$: 95%, $\\; \\mu \\pm 3\\sigma$: 99.7%", when: "Approximate probabilities for a normal distribution." },
        ],
      },
    ],
  },
  {
    slug: "hypothesis-testing",
    title: "Test of Hypothesis",
    emoji: "🧪",
    sections: [
      {
        name: "Confidence intervals",
        formulas: [
          { name: "Large sample (z)", formula: "$\\bar{x} \\pm z_{\\alpha/2}\\,\\frac{\\sigma}{\\sqrt{n}}$", when: "n large (≥30), or σ known; z = 1.96 for 95%." },
          { name: "Small sample (t)", formula: "$\\bar{x} \\pm t_{\\alpha/2,\\,df}\\,\\frac{s}{\\sqrt{n}}$", when: "n small, σ unknown; df = n − 1." },
          { name: "Standard error", formula: "$SE = \\frac{s}{\\sqrt{n}}$" },
        ],
      },
      {
        name: "Hypothesis tests (one mean)",
        formulas: [
          { name: "Test statistic (z)", formula: "$z = \\frac{\\bar{x} - \\mu_0}{\\sigma/\\sqrt{n}}$", when: "Large sample or known σ; compare with $z_{\\alpha/2}$." },
          { name: "Test statistic (t)", formula: "$t = \\frac{\\bar{x} - \\mu_0}{s/\\sqrt{n}}$", when: "Small sample, unknown σ; df = n − 1." },
          { name: "Decision rule (two-sided)", formula: "$\\text{Reject } H_0 \\text{ if } |z| > z_{\\alpha/2}$" },
          { name: "p-value (two-sided)", formula: "$p = 2\\,P(Z > |z|)$", when: "Reject $H_0$ if $p < \\alpha$." },
        ],
      },
      {
        name: "Common critical values",
        formulas: [
          { name: "z critical values", formula: "$z_{0.10} = 1.645,\\; z_{0.05} = 1.96,\\; z_{0.01} = 2.576$", when: "For two-sided tests at 90%, 95%, 99% confidence." },
        ],
      },
    ],
  },
  {
    slug: "correlation-regression",
    title: "Correlation & Regression",
    emoji: "🔗",
    sections: [
      {
        name: "Correlation",
        formulas: [
          { name: "Sample correlation coefficient", formula: "$r = \\frac{n\\sum xy - (\\sum x)(\\sum y)}{\\sqrt{[n\\sum x^2 - (\\sum x)^2]\\,[n\\sum y^2 - (\\sum y)^2]}}$", when: "$-1 \\le r \\le 1$. Near ±1 strong, near 0 weak." },
          { name: "Covariance", formula: "$\\text{Cov}(x,y) = \\frac{\\sum (x-\\bar{x})(y-\\bar{y})}{n-1}$" },
        ],
      },
      {
        name: "Regression",
        formulas: [
          { name: "Least-squares slope", formula: "$b_1 = \\frac{n\\sum xy - (\\sum x)(\\sum y)}{n\\sum x^2 - (\\sum x)^2}$", when: "Slope of the regression line of y on x." },
          { name: "Intercept", formula: "$b_0 = \\bar{y} - b_1\\bar{x}$" },
          { name: "Regression line", formula: "$\\hat{y} = b_0 + b_1 x$", when: "Use to predict y from a new x." },
          { name: "Coefficient of determination", formula: "$R^2 = r^2$", when: "The fraction of variation in y explained by x (multiply by 100 for %)." },
        ],
      },
    ],
  },
];