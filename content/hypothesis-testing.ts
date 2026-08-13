import type { Topic } from "@/lib/types";

export const hypothesisTesting: Topic = {
  slug: "hypothesis-testing",
  title: "Test of Hypothesis",
  description:
    "Chapter 5: confidence intervals, the 5 steps of hypothesis testing, and tests for means and proportions.",
  emoji: "⚖️",
  difficulty: "advanced",
  note: {
    title: "Test of Hypothesis",
    intro:
      "Hypothesis testing is a procedure to determine whether a claim about a population parameter is valid, invalid, or somewhere in between. Confidence intervals give a range of plausible values for a parameter with a stated level of confidence.",
    sections: [
      {
        title: "Confidence Intervals for a Mean (Large Samples)",
        paragraphs: [
          "A **point estimate** of a parameter is the value of a statistic that estimates the parameter; the sample mean is the best estimate of the population mean.",
          "A **confidence interval** is an interval of numbers along with a probability that the interval contains the unknown parameter. The **level of confidence** is the percentage of intervals that will contain the parameter if many repeated samples are taken.",
          "The standard deviation of the sample mean is $\\frac{\\sigma}{\\sqrt{n}}$, and the **margin of error** is $E = z_{\\alpha/2} \\frac{\\sigma}{\\sqrt{n}}$, where $z_{\\alpha/2}$ is the critical value.",
          "For large samples ($n \\ge 30$) the confidence interval for the mean is $\\bar{x} \\pm E$.",
          "Critical values: 90% confidence uses $z = 1.645$, 95% uses $z = 1.96$, 99% uses $z = 2.575$.",
          "Example: sample of 150 students, mean 25.4 hours, sd 12 hours. For 95% confidence: $E = 1.96 \\times \\frac{12}{\\sqrt{150}} \\approx 1.92$, so the interval is $25.4 \\pm 1.92 = [23.48, 27.32]$.",
          "Because 29 hours is not in this interval, the claim that the average is at least 29 hours is unlikely to be valid.",
        ],
      },
      {
        title: "Confidence Intervals for a Mean (Small Samples)",
        paragraphs: [
          "For small samples ($n < 30$) we use the **Student's t-distribution** instead of the normal.",
          "The t-distribution is symmetric and bell-shaped with mean 0. It depends on the degrees of freedom, $\\text{df} = n - 1$. As n grows, the t-distribution approaches the z-distribution.",
          "The margin of error is $E = t_{\\alpha/2} \\frac{s}{\\sqrt{n}}$ where $s$ is the sample standard deviation, and the interval is $\\bar{x} \\pm E$.",
          "Example: 20 calls with mean 7.1 min and sd 1.89 min. df = 19, and for 95% confidence $t = 2.093$. $E = 2.093 \\times \\frac{1.89}{\\sqrt{20}} \\approx 0.884$, interval $[6.22, 7.98]$. All values are below 10, consistent with the company's claim.",
        ],
      },
      {
        title: "Confidence Intervals for a Proportion",
        paragraphs: [
          "A **sample proportion** $\\hat{p}$ estimates the population proportion $\\pi$. This is based on the normal approximation to the binomial; we need at least 5 successes and 5 failures.",
          "The margin of error is $E = z_{\\alpha/2} \\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$ and the interval is $\\hat{p} \\pm E$.",
          "Example: 60 of 400 pregnant women smoke, so $\\hat{p} = 0.15$. For 95% confidence: $E = 1.96 \\sqrt{\\frac{0.15 \\times 0.85}{400}} \\approx 0.035$, interval $[0.115, 0.185]$ i.e. 11.50% to 18.50%.",
          "To find the **required sample size** for a desired margin of error E, solve $E = z_{\\alpha/2} \\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$ for n.",
        ],
      },
      {
        title: "The Five Steps of a Hypothesis Test",
        paragraphs: [
          "The **null hypothesis** $H_0$ is the statement to be tested. The **alternative hypothesis** $H_A$ is the statement accepted if there is convincing evidence that it is true. The **claim** is the statement we are investigating.",
          "We assume the null hypothesis is true and look for sample evidence that it is false — 'innocent until proven guilty'.",
          "The five steps are: (1) State the claim and the hypotheses ($H_0$ and $H_A$); (2) Choose a level of significance $\\alpha$; (3) Choose the test statistic; (4) State the decision rule (critical value); (5) Draw a conclusion.",
          "Tests can be two-tailed ($H_A: \\mu \\neq \\mu_0$), left-tailed ($H_A: \\mu < \\mu_0$), or right-tailed ($H_A: \\mu > \\mu_0$).",
        ],
      },
      {
        title: "Test Statistics",
        paragraphs: [
          "**Single mean, large sample** ($n \\ge 30$): $z = \\frac{\\bar{x} - \\mu}{s/\\sqrt{n}}$.",
          "**Single mean, small sample** ($n < 30$): $t = \\frac{\\bar{x} - \\mu}{s/\\sqrt{n}}$ with $\\text{df} = n - 1$.",
          "**Single proportion, large sample**: $z = \\frac{\\hat{p} - \\pi}{\\sqrt{\\pi(1-\\pi)/n}}$, where $\\pi$ is the claimed population proportion.",
          "Example (mean, large sample): instructor claims mean age is 24; sample of 116 has mean 22.7 and sd 5.68. $z = \\frac{22.7 - 24}{5.68/\\sqrt{116}} \\approx -2.47$. Since $-2.47 < -1.96$, reject $H_0$: there is sufficient evidence to reject the claim.",
          "Example (proportion): physician claims 13.6% of pregnant women smoke; 60 of 400 smoke so $\\hat{p} = 0.15$. $z = \\frac{0.15 - 0.136}{\\sqrt{0.136(0.864)/400}} \\approx 0.82$. Since $0.82 < 1.96$, we fail to reject $H_0$: the claim is not rejected.",
        ],
      },
      {
        title: "Goodness of Fit (Chi-square)",
        paragraphs: [
          "The **chi-square ($\\chi^2$) distribution** is positively skewed and its values are always positive. The decision rule for a goodness-of-fit test is right-tailed.",
          "Test statistic: $\\chi^2 = \\sum \\frac{(f_o - f_e)^2}{f_e}$ with degrees of freedom $k - 1$, where the expected frequency is $f_e = n \\pi$.",
          "Example: 400 consumers choose among designs A, B, C, D with counts 107, 105, 122, 66. Under the claim all are equally liked, $f_e = 100$ each. $\\chi^2 = 0.49 + 0.25 + 4.84 + 11.56 = 17.14$. With df = 3 and $\\alpha = 0.05$, the critical value is 7.815. Since $17.14 > 7.815$, reject $H_0$.",
        ],
      },
    ],
  },
  quiz: {
    title: "Test of Hypothesis Quiz",
    description: "Questions from Chapter 5 — confidence intervals and hypothesis testing.",
    questions: [
      {
        id: "ht1",
        prompt: "For a 95% confidence interval, the critical z value is:",
        options: ["1.96", "1.645", "2.575", "0.05"],
        correctIndex: 0,
        explanation: "The z-value associated with the middle 95% is 1.96.",
      },
      {
        id: "ht2",
        prompt: "For a 90% confidence interval, the critical z value is:",
        options: ["1.645", "1.96", "2.575", "0.90"],
        correctIndex: 0,
        explanation: "The z-value associated with the middle 90% is 1.645.",
      },
      {
        id: "ht3",
        prompt: "The margin of error for a large-sample mean interval is:",
        options: ["$E = z_{\\alpha/2} \\frac{\\sigma}{\\sqrt{n}}$", "$E = z_{\\alpha/2} \\sigma$", "$E = \\frac{\\sigma}{\\sqrt{n}}$", "$E = z_{\\alpha/2} \\sqrt{n}$"],
        correctIndex: 0,
        explanation: "Margin of error $E = z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}$.",
      },
      {
        id: "ht4",
        prompt: "A sample of 150 students has mean 25.4 hours and sd 12. What is the margin of error for a 95% confidence interval?",
        options: ["≈ 1.92", "≈ 12", "≈ 3.13", "≈ 0.98"],
        correctIndex: 0,
        explanation: "$E = 1.96 \\times \\frac{12}{\\sqrt{150}} \\approx 1.92$.",
      },
      {
        id: "ht5",
        prompt: "For small samples (n < 30), the appropriate distribution for a confidence interval for the mean is:",
        options: ["Student's t-distribution", "Normal distribution", "Chi-square distribution", "Binomial distribution"],
        correctIndex: 0,
        explanation: "For small samples we use the Student's t-distribution with df = n − 1.",
      },
      {
        id: "ht6",
        prompt: "The degrees of freedom for a t-test on a single mean with sample size n are:",
        options: ["$n - 1$", "$n$", "$n + 1$", "$k - 1$"],
        correctIndex: 0,
        explanation: "For a single-mean t-test, df = n − 1.",
      },
      {
        id: "ht7",
        prompt: "60 of 400 pregnant women smoke. The sample proportion $\\hat{p}$ is:",
        options: ["0.15", "0.60", "0.015", "400/60"],
        correctIndex: 0,
        explanation: "$\\hat{p} = \\frac{60}{400} = 0.15$.",
      },
      {
        id: "ht8",
        prompt: "Which is the correct order of the five steps of a hypothesis test?",
        options: [
          "State hypotheses, choose level of significance, choose test statistic, state decision rule, draw conclusion",
          "Choose test statistic, state hypotheses, draw conclusion, choose level, state rule",
          "Draw conclusion, state hypotheses, choose level, state rule, choose statistic",
          "State rule, choose level, state hypotheses, draw conclusion, choose statistic",
        ],
        correctIndex: 0,
        explanation: "The five steps: claim & hypotheses → significance level → test statistic → decision rule → conclusion.",
      },
      {
        id: "ht9",
        prompt: "For a two-tailed test at α = 0.05, the decision rule is to reject $H_0$ if:",
        options: ["$z < -1.96$ or $z > 1.96$", "$z < 1.96$", "$z > 1.96$", "$z = 0$"],
        correctIndex: 0,
        explanation: "A two-tailed test at α = 0.05 rejects H0 when z is beyond ±1.96.",
      },
      {
        id: "ht10",
        prompt: "In a goodness-of-fit test with 4 categories, the degrees of freedom are:",
        options: ["3", "4", "5", "2"],
        correctIndex: 0,
        explanation: "df = k − 1 = 4 − 1 = 3.",
      },
    ],
  },
  flashcards: [
    { id: "htf1", front: "Margin of error (large-sample mean)?", back: "$E = z_{\\alpha/2} \\frac{\\sigma}{\\sqrt{n}}$." },
    { id: "htf2", front: "Critical z for 90%, 95%, 99%?", back: "1.645, 1.96, 2.575." },
    { id: "htf3", front: "When to use t instead of z?", back: "Small samples (n < 30); t-distribution with df = n − 1." },
    { id: "htf4", front: "Margin of error for a proportion?", back: "$E = z_{\\alpha/2} \\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$." },
    { id: "htf5", front: "Null vs alternative hypothesis?", back: "H0 is the statement to be tested; HA is accepted if evidence supports it." },
    { id: "htf6", front: "Test statistic for single mean (large sample)?", back: "$z = \\frac{\\bar{x} - \\mu}{s/\\sqrt{n}}$." },
    { id: "htf7", front: "Test statistic for single proportion?", back: "$z = \\frac{\\hat{p} - \\pi}{\\sqrt{\\pi(1-\\pi)/n}}$." },
    { id: "htf8", front: "Chi-square goodness-of-fit statistic?", back: "$\\chi^2 = \\sum \\frac{(f_o - f_e)^2}{f_e}$, df = k − 1, $f_e = n\\pi$." },
    { id: "htf9", front: "Decision rule for two-tailed test at α = 0.05?", back: "Reject H0 if z < −1.96 or z > 1.96." },
    { id: "htf10", front: "What is the level of confidence?", back: "The percentage of repeated-sample intervals that contain the parameter." },
  ],
};