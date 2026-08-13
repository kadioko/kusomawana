import type { SolutionGroup } from "@/lib/types";

export const solutionGroups: SolutionGroup[] = [
  {
    slug: "assignment-1",
    title: "Assignment 1 — Building Ages & the Nature of Statistics",
    source: "Assignment 1",
    intro:
      "Frequency tables, histograms and percentages from the raw building-age data.",
    solutions: [
      {
        id: "a1-data",
        question:
          "The age (in years) of 30 residential houses in a village was recorded as: $$10, 12, 11, 11, 18, 14, 37, 15, 27, 21, 15, 7, 2, 12, 11, 15, 25, 4, 3, 9, 16, 10, 24, 2, 20, 18, 3, 12, 29, 12$$",
        answer:
          "Frequency table below; about $56.7\\%$ of houses are under 15 years old.",
        steps: [
          "First sort the data to make counting easy: $$2, 2, 3, 3, 4, 7, 9, 10, 10, 11, 11, 11, 12, 12, 12, 12, 14, 15, 15, 15, 16, 18, 18, 20, 21, 24, 25, 27, 29, 37$$",
          "Range $= 37 - 2 = 35$ years. With 6 classes the class width is about $35/6 \\approx 5.8$, so we round up to a width of 6.",
          "Build classes of width 6: $2-7,\\; 8-13,\\; 14-19,\\; 20-25,\\; 26-31,\\; 32-37$.",
          "Count the observations in each class and build the frequency table: $$\\begin{array}{c|c} \\text{Class (years)} & \\text{Frequency} \\\\ \\hline 2-7 & 6 \\\\ 8-13 & 10 \\\\ 14-19 & 7 \\\\ 20-25 & 4 \\\\ 26-31 & 2 \\\\ 32-37 & 1 \\\\ \\hline \\text{Total} & 30 \\end{array}$$",
          "Check: $6+10+7+4+2+1 = 30$ ✓",
          "**Histogram:** draw a bar for each class with height equal to its frequency. Because the class widths are equal, frequency can be used directly on the vertical axis.",
          "Houses under 15 years: count every value below 15 — there are 17 of them.",
          "Percentage $= \\frac{17}{30} \\times 100\\% = 56.7\\%$.",
        ],
      },
      {
        id: "a1-limitations",
        question:
          "What are the limitations of statistics?",
        answer:
          "Statistics studies aggregates, not individuals; it deals with numerical data only, is not perfectly exact, can be misused, and needs clearly defined problems and suitable methods.",
        steps: [
          "Statistics deals with **aggregates** of facts — it says little about a single individual case.",
          "It is concerned with **quantitative** data; qualitative facts are largely outside its scope.",
          "Statistical results are true only **on average** — they are not exact laws.",
          "Statistics can be **misused** (misleading averages or diagrams) when applied carelessly.",
          "It is not a substitute for subject knowledge: correct interpretation still requires judgment.",
        ],
      },
    ],
  },
  {
    slug: "assignment-2",
    title: "Assignment 2 — Frequency Table & Sample Variance",
    source: "Assignment 2",
    intro:
      "Reproducing the frequency table and computing the variance of annual airline accidents.",
    solutions: [
      {
        id: "a2-freq",
        question:
          "Using the same building-age data as Assignment 1, construct the frequency distribution table.",
        answer:
          "See the six classes below; the class $8-13$ contains the most houses (10).",
        steps: [
          "Range $= 37 - 2 = 35$; choose 6 classes of width 6.",
          "Classes and frequencies: $$\\begin{array}{c|c} \\text{Class (years)} & \\text{Frequency} \\\\ \\hline 2-7 & 6 \\\\ 8-13 & 10 \\\\ 14-19 & 7 \\\\ 20-25 & 4 \\\\ 26-31 & 2 \\\\ 32-37 & 1 \\end{array}$$",
          "Check: $6+10+7+4+2+1 = 30$ observations ✓",
        ],
      },
      {
        id: "a2-variance",
        question:
          "The number of airline accidents in the world from 1985 to 1993 was $22, 22, 26, 28, 27, 25, 30, 29, 24$. Compute the sample variance of the number of accidents.",
        answer: "Sample variance $s^2 \\approx 8.36$ accidents squared.",
        steps: [
          "Number of years $n = 9$.",
          "Sum of the data: $\\sum x = 22+22+26+28+27+25+30+29+24 = 233$.",
          "Mean: $\\bar{x} = \\frac{233}{9} = 25.89$.",
          "Sum of squares: $\\sum x^2 = 22^2+22^2+26^2+28^2+27^2+25^2+30^2+29^2+24^2 = 6099$.",
          "Sum of squared deviations from the mean: $$\\sum (x-\\bar{x})^2 = \\sum x^2 - \\frac{(\\sum x)^2}{n} = 6099 - \\frac{233^2}{9} = 6099 - 6032.11 = 66.89$$",
          "Sample variance (divide by $n-1$): $s^2 = \\frac{66.89}{8} = 8.36$.",
          "(The population variance, dividing by $n$, would be $\\sigma^2 = \\frac{66.89}{9} = 7.43$.)",
        ],
      },
    ],
  },
  {
    slug: "assignment-3",
    title: "Assignment 3 — Permutations, Combinations & Joint Probability",
    source: "Assignment 3",
    intro:
      "The counting notes required in the assignment, plus the probability of both jobs.",
    solutions: [
      {
        id: "a3-counting",
        question:
          "Write short notes on permutations and combinations.",
        answer:
          "A permutation is an ordered arrangement; a combination is an unordered selection.",
        steps: [
          "**Permutation:** the number of ways to arrange $r$ objects chosen from $n$ distinct objects is $\\,^nP_r = \\frac{n!}{(n-r)!}$. Order matters. Example: choosing a president, vice, secretary and treasurer from 24 members gives $\\,^{24}P_4 = \\frac{24!}{20!} = 255024$ ways.",
          "**Combination:** the number of ways to select $r$ objects from $n$ distinct objects is $\\,^nC_r = \\frac{n!}{r!(n-r)!}$. Order does not matter. Example: choosing 4 of 24 members for a conference gives $\\,^{24}C_4 = \\frac{24!}{4!\\,20!} = 10626$ ways.",
          "Key difference: in a combination $r!$ arrangements are counted as one selection, which is why the formula has the extra $r!$ in the denominator.",
        ],
      },
      {
        id: "a3-joint",
        question:
          "The probability that a consulting firm gets job A is 0.45 and the probability that it gets job B given that it got job A is 0.90. Find the probability that the firm gets both jobs.",
        answer: "$P(A \\cap B) = 0.405$",
        steps: [
          "Use the general multiplication rule: $P(A \\cap B) = P(A) \\times P(B|A)$.",
          "Substitute: $P(A \\cap B) = 0.45 \\times 0.90$.",
          "$P(A \\cap B) = 0.405$, i.e. there is a 40.5% chance the firm gets both jobs.",
        ],
      },
    ],
  },
  {
    slug: "self-test-3",
    title: "Self Test 3 — Probability Exercises",
    source: "Self Test 3",
    intro:
      "Worked answers to the chapter-3 self-test questions, including a Bayes' theorem example.",
    solutions: [
      {
        id: "st3-1",
        question:
          "A fair coin is tossed twice. Find the probability of: (a) two heads, (b) one head and one tail, (c) at least one head or one tail, (d) four heads.",
        answer: "$P(A)=\\tfrac{1}{4},\\; P(B)=\\tfrac{1}{2},\\; P(C)=1,\\; P(D)=0$",
        steps: [
          "Sample space: $S = \\{HH, HT, TH, TT\\}$, so $n(S) = 4$.",
          "(a) Two heads: $A = \\{HH\\}$, so $P(A) = \\frac{1}{4}$.",
          "(b) One head, one tail: $B = \\{HT, TH\\}$, so $P(B) = \\frac{2}{4} = \\frac{1}{2}$.",
          "(c) At least one head **or** one tail: every outcome has at least one head or one tail, so $P(C) = 1$.",
          "(d) Four heads is impossible with only two tosses: $P(D) = 0$.",
        ],
      },
      {
        id: "st3-2",
        question:
          "A newspaper boy sold the following numbers of copies during 365 days: fewer than 80 copies on 212 days, 80–90 copies on 7 days, 95 copies on 62 days, 100 copies on 84 days. Find the probability that on a given day he sells more than 90 copies.",
        answer: "$P(>90) \\approx 0.40$",
        steps: [
          "More than 90 copies means 95 copies (62 days) or 100 copies (84 days).",
          "Favourable days $= 62 + 84 = 146$.",
          "$P(>90) = \\frac{146}{365} = 0.40$.",
        ],
      },
      {
        id: "st3-3",
        question:
          "A man applies for jobs in firms A and B. He estimates $P(\\text{offer from A}) = 0.45$ and $P(\\text{offer from B}) = 0.55$. He estimates the probability of receiving an offer from **both** as 0.30. What is the probability he receives at least one offer?",
        answer: "$P(A \\cup B) = 0.70$",
        steps: [
          "Use the general addition rule: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.",
          "$P(A \\cup B) = 0.45 + 0.55 - 0.30 = 0.70$.",
        ],
      },
      {
        id: "st3-4",
        question:
          "A card is drawn from a pack of 52 cards. Find the probability it is a king or a queen.",
        answer: "$P = \\frac{8}{52} = \\frac{2}{13}$",
        steps: [
          "There are 4 kings and 4 queens in the pack, and the events are mutually exclusive.",
          "Special addition rule: $P = \\frac{4}{52} + \\frac{4}{52} = \\frac{8}{52}$.",
          "Simplify: $\\frac{8}{52} = \\frac{2}{13}$.",
        ],
      },
      {
        id: "st3-6",
        question:
          "A problem is given to 5 students whose chances of solving it are $\\tfrac{1}{2},\\tfrac{1}{3},\\tfrac{1}{3},\\tfrac{1}{4},\\tfrac{1}{5}$. Find the probability that the problem is solved.",
        answer: "$P(\\text{solved}) = \\frac{13}{15}$",
        steps: [
          "It is easier to find the probability that **no one** solves it (all fail).",
          "Chances of failing are $1 - p_i$: $\\tfrac{1}{2},\\;\\tfrac{2}{3},\\;\\tfrac{2}{3},\\;\\tfrac{3}{4},\\;\\tfrac{4}{5}$.",
          "$P(\\text{none}) = \\frac{1}{2} \\times \\frac{2}{3} \\times \\frac{2}{3} \\times \\frac{3}{4} \\times \\frac{4}{5} = \\frac{2}{15}$.",
          "Complement rule: $P(\\text{solved}) = 1 - \\frac{2}{15} = \\frac{13}{15}$.",
        ],
      },
      {
        id: "st3-9",
        question:
          "Due to the likely rupee appreciation, an importer considers buying in the open market. The probability the rupee appreciates (H) is 0.3, depreciates (L) is 0.2 and remains constant (M) is 0.5. Given the rupee appreciates, the probability he buys is 0.7; given it remains constant, 0.4; given it depreciates, 0.2. What is the probability that he will buy? If he did buy, what is the probability the rupee appreciated?",
        answer: "$P(\\text{buy}) = 0.45$; $P(H|\\text{buy}) = \\frac{0.21}{0.45} \\approx 0.47$",
        steps: [
          "Law of total probability: $P(B) = P(B|H)P(H) + P(B|M)P(M) + P(B|L)P(L)$.",
          "$P(B) = (0.7)(0.3) + (0.4)(0.5) + (0.2)(0.2) = 0.21 + 0.20 + 0.04 = 0.45$.",
          "Bayes' theorem: $P(H|B) = \\frac{P(B|H)P(H)}{P(B)} = \\frac{0.21}{0.45} = 0.4667$.",
          "So if he bought, there is about a 47% chance the rupee appreciated.",
        ],
      },
    ],
  },
  {
    slug: "self-test-6",
    title: "Self Test 6 — Correlation & Regression",
    source: "Self Test 6",
    intro:
      "The correlation between MTT and AE scores for the group of 20 students.",
    solutions: [
      {
        id: "st6-correlation",
        question:
          "For a sample of 20 students, scores on the Mock Test (MTT) and Annual Examination (AE) were recorded. Compute the correlation coefficient $r$ between MTT and AE scores and interpret it.",
        answer: "$r \\approx 0.66$ — a moderate to strong positive linear relationship.",
        steps: [
          "Use the computing formula: $$r = \\frac{n\\sum xy - (\\sum x)(\\sum y)}{\\sqrt{[n\\sum x^2 - (\\sum x)^2]\\,[n\\sum y^2 - (\\sum y)^2]}}$$",
          "From the data: $n = 15$ (after removing the two incomplete cases), $\\sum x = 1001$, $\\sum y = 1174$.",
          "$\\sum x^2 = 70497$, $\\quad \\sum y^2 = 93874$, $\\quad \\sum xy = 80142$.",
          "Numerator: $n\\sum xy - (\\sum x)(\\sum y) = 15(80142) - (1001)(1174) = 1202130 - 1175174 = 26956$.",
          "Denominator part 1: $15(70497) - 1001^2 = 1057455 - 1002001 = 55454$.",
          "Denominator part 2: $15(93874) - 1174^2 = 1408110 - 1378276 = 29834$.",
          "$$r = \\frac{26956}{\\sqrt{55454 \\times 29834}} = \\frac{26956}{40673.7} \\approx 0.66$$",
          "Interpretation: $r$ is positive and fairly large, so students who score higher on the MTT also tend to score higher on the AE — a moderate to strong association.",
        ],
      },
    ],
  },
  {
    slug: "review-questions",
    title: "Review Questions — Estimation & Confidence Intervals",
    source: "Review questions",
    intro:
      "Confidence intervals and t-critical values — the exam-style inference questions.",
    solutions: [
      {
        id: "rq-1",
        question:
          "A survey of 150 OU students found a mean study time of 25.4 hours per week with a standard deviation of 12 hours. Construct a 95% confidence interval for the population mean and comment on a claim that the true mean is 29 hours.",
        answer: "95% CI $= [23.48,\\; 27.32]$; 29 is outside the interval, so the claim is not supported.",
        steps: [
          "For a 95% confidence level, the critical value is $z = 1.96$ (large sample).",
          "Standard error: $SE = \\frac{s}{\\sqrt{n}} = \\frac{12}{\\sqrt{150}} = \\frac{12}{12.247} = 0.9798$.",
          "Margin of error: $E = 1.96 \\times 0.9798 = 1.9204$.",
          "Interval: $25.4 \\pm 1.92 \\Rightarrow [23.48,\\; 27.32]$.",
          "Since 29 is not in the interval, the data do not support the claim that the mean is 29 hours.",
        ],
      },
      {
        id: "rq-2",
        question:
          "For a t-distribution with $df = 11$, give the critical values for 90%, 95% and 99% confidence.",
        answer: "$t_{11}$: $1.796$ (90%), $2.201$ (95%), $3.106$ (99%)",
        steps: [
          "90% confidence: $\\alpha = 0.10$, so use $t_{0.05}$ with $df=11$: $1.796$.",
          "95% confidence: $\\alpha = 0.05$, so use $t_{0.025}$ with $df=11$: $2.201$.",
          "99% confidence: $\\alpha = 0.01$, so use $t_{0.005}$ with $df=11$: $3.106$.",
          "Note these come from the t-table row for $df = 11$.",
        ],
      },
      {
        id: "rq-3",
        question:
          "In a study of 20 telephone calls, the mean duration was 7.1 minutes with a standard deviation of 1.89 minutes. Construct a 95% confidence interval for the true mean call duration.",
        answer: "95% CI $= [6.22,\\; 7.98]$ minutes",
        steps: [
          "Small sample, so use the t-distribution. With $df = 20 - 1 = 19$ and 95% confidence, $t = 2.093$.",
          "Standard error: $SE = \\frac{1.89}{\\sqrt{20}} = \\frac{1.89}{4.472} = 0.4226$.",
          "Margin of error: $E = 2.093 \\times 0.4226 = 0.8845$.",
          "Interval: $7.1 \\pm 0.885 \\Rightarrow [6.22,\\; 7.98]$ minutes.",
          "The interval suggests the mean call duration is between about 6.2 and 8.0 minutes.",
        ],
      },
    ],
  },
];