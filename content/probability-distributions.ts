import type { Topic } from "@/lib/types";

export const distributions: Topic = {
  slug: "probability-distributions",
  title: "Probability Distributions",
  description:
    "Chapter 4: random variables, discrete and continuous distributions — Bernoulli, binomial, Poisson, geometric, uniform, exponential and normal.",
  emoji: "🌐",
  difficulty: "intermediate",
  note: {
    title: "Probability Distributions",
    intro:
      "A random variable is a real-valued function defined on the sample space of an experiment. Its distribution lists the possible values and their probabilities. We split them into discrete (countable) and continuous (any value in an interval).",
    sections: [
      {
        title: "Discrete Random Variables",
        paragraphs: [
          "A **discrete random variable** can assume only a countable number of values, e.g. the number of students in a program: $0, 1, 2, 3, \\dots$.",
          "The **probability distribution** of X is a table, graph or formula giving $p(x) = P(X=x)$ for each value x.",
          "Properties: (i) $0 \\le p(x) \\le 1$ for every x; (ii) $\\sum p(x) = 1$ (the probabilities sum to one).",
          "The **expected value** is $E[X] = \\sum x\\, p(x)$ and more generally $E[h(X)] = \\sum h(x)\\, p(x)$.",
          "The **variance** is $\\text{Var}(X) = \\sum (x - \\mu)^2 p(x) = E[X^2] - (E[X])^2$. The standard deviation is the positive square root of the variance.",
          "The **mode** is the value of X which maximises $p(x)$. The **median** is the value M satisfying $P(X < M) \\le 0.5$ and $P(X \\le M) \\ge 0.5$.",
          "The **cumulative distribution function** is $F(x) = P(X \\le x) = \\sum_{t \\le x} p(t)$.",
        ],
      },
      {
        title: "Bernoulli Distribution",
        paragraphs: [
          "A **Bernoulli trial** is a random experiment with only two mutually exclusive outcomes: success (1) with probability $p$, and failure (0) with probability $1-p$.",
          "Examples: observing sex (male/female), tossing a coin (head/tail), sitting an exam (pass/fail).",
          "Bernoulli trials require: a finite number of trials, independent trials, exactly two outcomes, and a constant probability of success.",
          "For a Bernoulli random variable: $p(x) = p^x (1-p)^{1-x}$ for $x \\in \\{0,1\\}$. Mean $\\mu = p$ and variance $\\sigma^2 = p(1-p)$.",
        ],
      },
      {
        title: "Binomial Distribution",
        paragraphs: [
          "A **binomial experiment** has: (i) a fixed number of trials n, (ii) each outcome classified as success or failure, (iii) independent trials, and (iv) constant probability of success p.",
          "The probability of x successes in n trials is $P(X=x) = \\binom{n}{x} p^x (1-p)^{n-x}$, for $x = 0, 1, \\dots, n$.",
          "Example: guessing on 5 true/false questions, $P(\\text{2 correct}) = \\binom{5}{2}(0.5)^2(0.5)^3 = 10 \\times 0.03125 = 0.3125$.",
          "Mean $\\mu = np$, variance $\\sigma^2 = np(1-p)$, standard deviation $\\sigma = \\sqrt{np(1-p)}$.",
        ],
      },
      {
        title: "Geometric and Hypergeometric Distributions",
        paragraphs: [
          "The **geometric distribution** counts trials until the FIRST success (the number of trials is not fixed). $P(X=x) = (1-p)^{x-1}p$ for $x = 1, 2, 3, \\dots$.",
          "Mean of the geometric distribution is $\\frac{1}{p}$ and variance is $\\frac{1-p}{p^2}$.",
          "Example: a basketball player who makes a free throw with probability 0.8 — the probability of the first success on the 4th attempt is $(0.2)^3(0.8) = 0.0064$.",
          "The **hypergeometric distribution** applies when sampling WITHOUT replacement from a finite population: $P(X=x) = \\frac{\\binom{k}{x}\\binom{N-k}{n-x}}{\\binom{N}{n}}$, where N is population size, k successes in population, n draws.",
          "If sampling is with replacement, the hypergeometric becomes a binomial distribution with $p = \\frac{k}{N}$.",
        ],
      },
      {
        title: "Poisson and Discrete Uniform",
        paragraphs: [
          "The **Poisson distribution** is the limiting form of the binomial when the probability of success is very small and n is large.",
          "Examples: number of arrivals per minute at an airport, accidents per week in Dar es Salaam, customers waiting at a restaurant.",
          "Formula: $P(X=x) = \\frac{e^{-\\lambda} \\lambda^x}{x!}$ for $x = 0, 1, 2, \\dots$, where $\\lambda$ is the mean rate.",
          "Both the mean and the variance of the Poisson distribution equal $\\lambda$.",
          "A **discrete uniform distribution** assigns equal probability to each of n values: $p(x) = \\frac{1}{n}$. Mean is the midpoint of the values and variance is $\\frac{n^2 - 1}{12}$ for $x = 1, \\dots, n$.",
        ],
      },
      {
        title: "Continuous Random Variables and PDFs",
        paragraphs: [
          "A **continuous random variable** can assume any value in one or more intervals, e.g. heights, weights, length of life.",
          "A function $f(x)$ is a **probability density function (p.d.f)** if (i) $f(x) \\ge 0$ for all x, and (ii) $\\int_{-\\infty}^{\\infty} f(x)\\, dx = 1$ (total area under the curve is 1).",
          "Probabilities are areas under the curve: $P(a \\le X \\le b) = \\int_a^b f(x)\\, dx$. The **cumulative distribution function** is $F(x) = \\int_{-\\infty}^x f(t)\\, dt$.",
          "The expected value is $E[X] = \\int x f(x)\\, dx$; variance is $\\text{Var}(X) = \\int x^2 f(x)\\, dx - (E[X])^2$.",
          "The **mode** maximises $f(x)$; the **median** M satisfies $\\int_{-\\infty}^M f(x)\\, dx = 0.5$.",
        ],
      },
      {
        title: "Exponential and Continuous Uniform",
        paragraphs: [
          "A continuous random variable has an **exponential distribution** with parameter $\\lambda$ if $f(x) = \\lambda e^{-\\lambda x}$ for $x \\ge 0$.",
          "Its mean is $\\frac{1}{\\lambda}$ and variance is $\\frac{1}{\\lambda^2}$.",
          "A continuous **uniform distribution** has p.d.f $f(x) = \\frac{1}{b-a}$ for $a \\le x \\le b$.",
          "Its mean is $\\frac{a+b}{2}$ and variance is $\\frac{(b-a)^2}{12}$.",
        ],
      },
      {
        title: "The Normal Distribution",
        paragraphs: [
          "A continuous random variable X has a **normal distribution** with mean $\\mu$ and standard deviation $\\sigma$ if its p.d.f is $f(x) = \\frac{1}{\\sigma \\sqrt{2\\pi}} e^{-(x-\\mu)^2 / 2\\sigma^2}$.",
          "The normal curve is bell-shaped and symmetrical about the line $x = \\mu$. For the normal distribution, mean = median = mode.",
          "A larger standard deviation makes the curve flatter and more spread; the spread is controlled by $\\sigma$.",
          "The **standard normal distribution** has $\\mu = 0$ and $\\sigma = 1$. We standardise any normal value by $z = \\frac{x - \\mu}{\\sigma}$.",
          "The value z is the number of standard deviations from the mean (the standard score). Use the standard normal table to find areas.",
          "Example: grades have mean 70 and sd 10. To find the percent scoring above 80, compute $z = \\frac{80-70}{10} = 1$; the area above z = 1 is 15.87%.",
          "**Normal approximation of the binomial**: for large n, a binomial variable X is approximately $N(np, np(1-p))$.",
        ],
      },
    ],
  },
  quiz: {
    title: "Probability Distributions Quiz",
    description: "Questions from Chapter 4 — discrete and continuous distributions.",
    questions: [
      {
        id: "pd1",
        prompt: "A discrete probability distribution must satisfy:",
        options: [
          "$0 \\le p(x) \\le 1$ and $\\sum p(x) = 1$",
          "$p(x) \\ge 1$ for all x",
          "$\\sum p(x) = 0$",
          "$0 \\le p(x) \\le 1$ and $\\sum p(x) = 0$",
        ],
        correctIndex: 0,
        explanation: "Every probability is between 0 and 1, and they must sum to exactly 1.",
      },
      {
        id: "pd2",
        prompt: "The expected value of a discrete random variable X is:",
        options: ["$E[X] = \\sum x\\, p(x)$", "$E[X] = \\sum p(x)$", "$E[X] = \\sum x^2$", "$E[X] = \\frac{\\sum x}{n}$"],
        correctIndex: 0,
        explanation: "By definition $E[X] = \\sum x\\, p(x)$.",
      },
      {
        id: "pd3",
        prompt: "For the distribution x = 0,1,2 with p = 0.25, 0.50, 0.25, what is $E[X]$?",
        options: ["1", "0.5", "1.5", "2"],
        correctIndex: 0,
        explanation: "$E[X] = 0(0.25) + 1(0.50) + 2(0.25) = 0 + 0.5 + 0.5 = 1$.",
      },
      {
        id: "pd4",
        prompt: "A Bernoulli trial is a random experiment with:",
        options: [
          "Exactly two mutually exclusive outcomes",
          "Exactly three outcomes",
          "No possible outcomes",
          "Continuous outcomes",
        ],
        correctIndex: 0,
        explanation: "A Bernoulli trial has only two outcomes: success and failure.",
      },
      {
        id: "pd5",
        prompt: "For a binomial distribution with n trials and success probability p, the variance is:",
        options: ["$np(1-p)$", "$np$", "$\\sqrt{np(1-p)}$", "$p(1-p)$"],
        correctIndex: 0,
        explanation: "Variance of the binomial is $np(1-p)$; the mean is $np$ and sd is $\\sqrt{np(1-p)}$.",
      },
      {
        id: "pd6",
        prompt: "The probability of getting exactly 2 correct on 5 true/false guesses (p = 0.5) is:",
        options: ["$\\binom{5}{2}(0.5)^2(0.5)^3 = 0.3125$", "$(0.5)^2 = 0.25$", "$\\binom{5}{2} = 10$", "$5 \\times 0.5 = 2.5$"],
        correctIndex: 0,
        explanation: "$\\binom{5}{2}(0.5)^2(0.5)^3 = 10 \\times 0.03125 = 0.3125$.",
      },
      {
        id: "pd7",
        prompt: "The geometric distribution counts:",
        options: [
          "The number of trials until the first success",
          "The number of successes in n fixed trials",
          "Events in a fixed interval with no upper bound",
          "The number of failures in a fixed population",
        ],
        correctIndex: 0,
        explanation: "Unlike the binomial, the number of trials is not fixed; trials continue until the first success.",
      },
      {
        id: "pd8",
        prompt: "For a Poisson distribution, the mean and variance are both equal to:",
        options: ["$\\lambda$", "$np$", "$\\lambda^2$", "$e$"],
        correctIndex: 0,
        explanation: "The Poisson has mean $\\lambda$ and variance $\\lambda$.",
      },
      {
        id: "pd9",
        prompt: "For a standard normal distribution, the mean and standard deviation are:",
        options: ["$\\mu = 0$, $\\sigma = 1$", "$\\mu = 1$, $\\sigma = 0$", "$\\mu = 0$, $\\sigma = 0$", "$\\mu = 1$, $\\sigma = 1$"],
        correctIndex: 0,
        explanation: "The standard normal distribution has mean 0 and standard deviation 1.",
      },
      {
        id: "pd10",
        prompt: "Grades have mean 70 and standard deviation 10. The z-score of a grade of 80 is:",
        options: ["1", "2", "0.5", "10"],
        correctIndex: 0,
        explanation: "$z = \\frac{80 - 70}{10} = 1$.",
      },
    ],
  },
  flashcards: [
    { id: "pdf1", front: "Bernoulli mean and variance?", back: "Mean $= p$; variance $= p(1-p)$." },
    { id: "pdf2", front: "Binomial probability formula?", back: "$P(X=x) = \\binom{n}{x}p^x(1-p)^{n-x}$." },
    { id: "pdf3", front: "Binomial mean, variance, sd?", back: "$\\mu = np$, $\\sigma^2 = np(1-p)$, $\\sigma = \\sqrt{np(1-p)}$." },
    { id: "pdf4", front: "Geometric probability formula?", back: "$P(X=x) = (1-p)^{x-1}p$; mean $= \\frac{1}{p}$." },
    { id: "pdf5", front: "Poisson probability formula?", back: "$P(X=x) = \\frac{e^{-\\lambda}\\lambda^x}{x!}$; mean $=$ variance $= \\lambda$." },
    { id: "pdf6", front: "Conditions for a p.d.f?", back: "$f(x) \\ge 0$ and $\\int_{-\\infty}^{\\infty} f(x)\\, dx = 1$." },
    { id: "pdf7", front: "Exponential distribution p.d.f?", back: "$f(x) = \\lambda e^{-\\lambda x}$, $x \\ge 0$; mean $= \\frac{1}{\\lambda}$." },
    { id: "pdf8", front: "Continuous uniform p.d.f?", back: "$f(x) = \\frac{1}{b-a}$, $a \\le x \\le b$; mean $= \\frac{a+b}{2}$." },
    { id: "pdf9", front: "Standardising a normal value?", back: "$z = \\frac{x - \\mu}{\\sigma}$." },
    { id: "pdf10", front: "When is binomial approx. normal?", back: "For large n, $X \\approx N(np, np(1-p))$." },
  ],
};