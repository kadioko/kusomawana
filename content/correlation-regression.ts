import type { Topic } from "@/lib/types";

export const correlationRegression: Topic = {
  slug: "correlation-regression",
  title: "Correlation & Regression",
  description:
    "Chapter 6: scatter diagrams, covariance, product-moment and rank correlation, and least-squares regression.",
  emoji: "📉",
  difficulty: "advanced",
  note: {
    title: "Correlation & Linear Regression",
    intro:
      "When we study two variables together we need to know whether they move together (correlation) and how to predict one from the other (regression). Scatter diagrams give a visual first look, then we compute numerical measures.",
    sections: [
      {
        title: "Scatter Diagrams and Correlation",
        paragraphs: [
          "**Correlation** measures the strength of the relationship between two variables X and Y. X and Y are correlated if a change in one variable affects the other.",
          "**Positive correlation**: an increase in one variable is associated with an increase in the other (e.g. stress and blood pressure). **Negative correlation**: an increase in one is associated with a decrease in the other (e.g. maize production up, price down).",
          "A **scatter diagram** plots pairs of data on the Cartesian plane, one dot per point. The independent variable X (the one that affects the other) goes on the horizontal axis and the dependent variable Y on the vertical axis.",
          "If points lie near a straight line the correlation is **linear**; if near a curve it is **nonlinear**; if Y increases with X it is positive, and if Y decreases with X it is negative.",
        ],
      },
      {
        title: "Covariance",
        paragraphs: [
          "**Covariance** measures the covariation between two variables and indicates the degree of association between them.",
          "A negative covariance means the variables move in opposite directions; a positive covariance means they move in the same direction.",
          "The product-moment correlation coefficient is $r = \\frac{\\text{cov}(X,Y)}{s_x s_y}$, the covariance divided by the product of the standard deviations.",
        ],
      },
      {
        title: "The Product-Moment Correlation Coefficient",
        paragraphs: [
          "The coefficient of correlation between variables X and Y, denoted $r$, is a numerical measure of the degree of correlation, computed with the product-moment formula:",
          "$r = \\frac{n\\sum xy - (\\sum x)(\\sum y)}{\\sqrt{[n\\sum x^2 - (\\sum x)^2][n\\sum y^2 - (\\sum y)^2]}}$.",
          "For the data (5,10), (10,19), (12,21), (15,28), (18,34), (24,30): $\\sum x = 84$, $\\sum y = 142$, $\\sum xy = 2244$, $\\sum x^2 = 1394$, $\\sum y^2 = 3742$, giving $r \\approx 0.8879$ — a high degree of positive correlation.",
          "The coefficient of correlation lies between −1 and +1. Values near 1 mean strong positive correlation; near −1 strong negative; near 0 weak or no linear correlation.",
        ],
      },
      {
        title: "Rank Correlation (Spearman)",
        paragraphs: [
          "When data are assigned **ranks**, we assess the relationship using the ranks. Spearman's rank correlation coefficient is the ordinary correlation applied to the ranks.",
          "The formula (when ranks are distinct) is $r_s = 1 - \\frac{6\\sum d^2}{n(n^2 - 1)}$, where d is the difference between the two ranks of each item.",
          "Example: MTT and AE scores of 10 students gave $\\sum d^2 = 104$, so $r_s = 1 - \\frac{6 \\times 104}{10(100-1)} = 1 - \\frac{624}{990} \\approx 0.3697$ — a weak positive correlation.",
        ],
      },
      {
        title: "Regression",
        paragraphs: [
          "A **regression equation** estimates the values of a dependent variable from those of an independent variable. The **regression line** is the line that best fits a set of data.",
          "The simple linear regression model is $y = \\beta_0 + \\beta_1 x + \\epsilon$. $\\beta_0$ is the y-intercept (mean value of Y when X = 0), $\\beta_1$ is the slope (change in mean Y for a one-unit increase in X), and $\\epsilon$ is the error term.",
          "**Least squares estimates**: the slope is $b_1 = \\frac{n\\sum xy - (\\sum x)(\\sum y)}{n\\sum x^2 - (\\sum x)^2}$ and the intercept is $b_0 = \\bar{y} - b_1 \\bar{x}$.",
          "For the earlier data, $\\bar{x} = 14$ and $\\bar{y} = 23.67$. The fitted line was used to estimate Y when X = 20 by substituting into $\\hat{y} = b_0 + b_1 x$.",
          "The fitted line can be used to **predict** the value of the response variable for a given X.",
        ],
      },
    ],
  },
  quiz: {
    title: "Correlation & Regression Quiz",
    description: "Questions from Chapter 6 — covariance, correlation and least-squares regression.",
    questions: [
      {
        id: "cr1",
        prompt: "An increase in rainfall is accompanied by an increase in bean production. This is an example of:",
        options: ["Positive correlation", "Negative correlation", "No correlation", "Nonlinear correlation"],
        correctIndex: 0,
        explanation: "Both variables increase together, so the correlation is positive.",
      },
      {
        id: "cr2",
        prompt: "An increase in maize production is accompanied by a decrease in price. This is:",
        options: ["Negative correlation", "Positive correlation", "No correlation", "Spurious correlation"],
        correctIndex: 0,
        explanation: "One variable increases while the other decreases — negative correlation.",
      },
      {
        id: "cr3",
        prompt: "In a scatter diagram, the independent variable X is plotted on:",
        options: ["The horizontal axis", "The vertical axis", "The diagonal", "Neither axis"],
        correctIndex: 0,
        explanation: "The independent (explanatory) variable goes on the horizontal axis, the dependent variable on the vertical.",
      },
      {
        id: "cr4",
        prompt: "A positive covariance between X and Y indicates that the variables:",
        options: ["Move in the same direction", "Move in opposite directions", "Are unrelated", "Have zero variance"],
        correctIndex: 0,
        explanation: "Positive covariance means X and Y move in the same direction.",
      },
      {
        id: "cr5",
        prompt: "The product-moment correlation coefficient r is computed as:",
        options: ["$\\frac{\\text{cov}(X,Y)}{s_x s_y}$", "$\\frac{s_x s_y}{\\text{cov}(X,Y)}$", "$\\frac{\\text{cov}(X,Y)}{n}$", "$\\sum xy$"],
        correctIndex: 0,
        explanation: "$r = \\frac{\\text{cov}(X,Y)}{s_x s_y}$ — covariance divided by the product of the standard deviations.",
      },
      {
        id: "cr6",
        prompt: "For the data X: 5,10,12,15,18,24 and Y: 10,19,21,28,34,30, the computed correlation is r ≈ 0.8879. This means:",
        options: [
          "High positive correlation",
          "High negative correlation",
          "No correlation",
          "Perfect correlation",
        ],
        correctIndex: 0,
        explanation: "r close to +1 indicates a high degree of positive correlation.",
      },
      {
        id: "cr7",
        prompt: "Spearman's rank correlation coefficient for $\\sum d^2 = 104$ and n = 10 is:",
        options: ["≈ 0.3697", "≈ 0.6303", "≈ 0.8879", "≈ −0.3697"],
        correctIndex: 0,
        explanation: "$r_s = 1 - \\frac{6 \\times 104}{10(100-1)} = 1 - \\frac{624}{990} \\approx 0.3697$ — weak positive.",
      },
      {
        id: "cr8",
        prompt: "In the regression model $y = \\beta_0 + \\beta_1 x + \\epsilon$, the slope $\\beta_1$ represents:",
        options: [
          "The change in mean Y for a one-unit increase in X",
          "The mean value of Y when X = 0",
          "The error term",
          "The correlation coefficient",
        ],
        correctIndex: 0,
        explanation: "$\\beta_1$ is the change in the mean value of Y associated with a one-unit increase in X.",
      },
      {
        id: "cr9",
        prompt: "The least-squares estimate of the slope $b_1$ is:",
        options: ["$\\frac{n\\sum xy - (\\sum x)(\\sum y)}{n\\sum x^2 - (\\sum x)^2}$", "$\\frac{n\\sum x^2 - (\\sum x)^2}{n\\sum xy - (\\sum x)(\\sum y)}$", "$\\bar{y} - b_1 \\bar{x}$", "$\\sum xy$"],
        correctIndex: 0,
        explanation: "This is the standard least-squares formula for the slope.",
      },
      {
        id: "cr10",
        prompt: "If two random variables have covariance 0, what can you say about the correlation?",
        options: ["The correlation coefficient is 0", "The correlation is 1", "The correlation is −1", "The correlation is high"],
        correctIndex: 0,
        explanation: "Since $r = \\frac{\\text{cov}}{s_x s_y}$, a covariance of 0 gives $r = 0$.",
      },
    ],
  },
  flashcards: [
    { id: "crf1", front: "Positive vs negative correlation?", back: "Positive: variables increase together. Negative: one increases as the other decreases." },
    { id: "crf2", front: "What does a scatter diagram show?", back: "Whether and how strongly two variables are related, and whether the relation is linear or nonlinear." },
    { id: "crf3", front: "Product-moment correlation r?", back: "$r = \\frac{\\text{cov}(X,Y)}{s_x s_y}$, ranging from −1 to +1." },
    { id: "crf4", front: "Spearman's rank correlation (distinct ranks)?", back: "$r_s = 1 - \\frac{6\\sum d^2}{n(n^2-1)}$." },
    { id: "crf5", front: "Simple linear regression model?", back: "$y = \\beta_0 + \\beta_1 x + \\epsilon$." },
    { id: "crf6", front: "Least-squares slope?", back: "$b_1 = \\frac{n\\sum xy - (\\sum x)(\\sum y)}{n\\sum x^2 - (\\sum x)^2}$." },
    { id: "crf7", front: "Least-squares intercept?", back: "$b_0 = \\bar{y} - b_1 \\bar{x}$." },
    { id: "crf8", front: "What does covariance measure?", back: "The degree of association between two variables; sign shows direction of movement." },
    { id: "crf9", front: "Which axis for X and Y in a scatter diagram?", back: "Independent X on horizontal, dependent Y on vertical." },
    { id: "crf10", front: "Uses of a regression line?", back: "To judge fit adequacy and to predict the response variable for a given X." },
  ],
};