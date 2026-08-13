import type { Topic } from "@/lib/types";

export const descriptiveStatistics: Topic = {
  slug: "descriptive-statistics",
  title: "Descriptive Statistics",
  description:
    "Chapter 2: presenting data, measures of central tendency, dispersion and skewness.",
  emoji: "📊",
  difficulty: "intro",
  note: {
    title: "Descriptive Statistics",
    intro:
      "Once data is collected it must be organised and summarised. Graphs make data visual; measures of central tendency tell us where data is centred; measures of dispersion tell us how spread out it is.",
    sections: [
      {
        title: "Presenting Data",
        paragraphs: [
          "A **stem-and-leaf display** splits each number into a stem (the first part) and a leaf (the last part). Write the stems in a vertical column from lowest to highest, then write each leaf in the row containing its stem, sorting each row.",
          "A **pie diagram** shows the percentage of a total made up by its component parts, and is normally used for categorical data. Draw a circle to represent 100% and locate the percentage for each product in the circle.",
          "A **frequency distribution** groups data into classes. To form one: (i) compute the range (largest minus lowest value), (ii) divide the range into a convenient number of class intervals of the same size (usually 5 to 20 classes), (iii) find the class frequencies.",
          "For a class interval such as 20-39: 20 is the lower limit, 39 the upper limit, 19.5 the lower class boundary, 39.5 the upper class boundary, and the midpoint is the **class mark**: $\\frac{20+39}{2} = 29.5$.",
          "A **histogram** is a set of rectangles with bases on the horizontal axis, centered at the class marks. A **bar chart** is used for categorical data — bars are separated by a space and have the same width. A **frequency polygon** joins the class marks of the histogram with straight lines.",
        ],
      },
      {
        title: "Measures of Central Tendency",
        paragraphs: [
          "The **mean** is the arithmetic average. For a population: $\\mu = \\frac{\\sum X}{N}$. For a sample: $\\bar{x} = \\frac{\\sum x}{n}$. If values occur with frequencies, $\\bar{x} = \\frac{\\sum fx}{\\sum f}$.",
          "For grouped data, represent each class by its class mark $x$, so $\\bar{x} = \\frac{\\sum fx}{\\sum f}$ using class marks and class frequencies.",
          "Merits of the mean: every value in the distribution is used, and the mean is unique. Weakness: the mean is very sensitive to outliers.",
          "The **mode** is the value(s) with the highest frequency. Weaknesses: it is sensitive to outliers and may not exist (e.g. when every value occurs once).",
          "The **median** is the value that divides the data into two equal parts after arranging in ascending order. If $N$ is odd, it is the middle value; if $N$ is even, it is the mean of the two middle values.",
          "For grouped data: Mode $= L + \\left(\\frac{\\Delta_1}{\\Delta_1 + \\Delta_2}\\right)c$, where $L$ is the lower class boundary of the modal class, $\\Delta_1$ the difference between modal class frequency and the class before, $\\Delta_2$ the difference with the class after, and $c$ the class size.",
          "For grouped data the median is $L + \\left(\\frac{N/2 - F}{f}\\right)c$, where $L$ is the lower class boundary of the median class, $F$ the sum of frequencies of classes below it, $f$ the median class frequency, and $c$ the class size.",
        ],
      },
      {
        title: "Quartiles, Deciles and Percentiles",
        paragraphs: [
          "The **first quartile** $Q_1$ separates the first quarter of the data from the rest; the **third quartile** $Q_3$ separates the last part from the rest. For grouped data they use the same formula as the median with $N/4$ and $3N/4$ in place of $N/2$.",
          "**Deciles** divide the set into ten equal parts ($D_1, D_2, \\dots, D_9$); $D_5$ corresponds to the median.",
          "**Percentiles** divide the set into one hundred equal parts; $P_{50}$ is the median, while $P_{25}$ and $P_{75}$ correspond to $Q_1$ and $Q_3$.",
          "The **midrange** is the mean of the highest and lowest values. Weaknesses: it is very sensitive to outliers and does not involve all the values.",
        ],
      },
      {
        title: "Measures of Dispersion",
        paragraphs: [
          "Measures of dispersion describe how spread out the data are. The **range** is the difference between the highest and lowest values. Weaknesses: very sensitive to outliers, and two data sets can have the same range but spread differently.",
          "The **interquartile range** is $Q_3 - Q_1$; it is not sensitive to outliers. The **semi-interquartile range** is $\\frac{Q_3 - Q_1}{2}$.",
          "The **mean deviation** is $\\frac{\\sum |X - \\bar{X}|}{N}$; with frequencies it becomes $\\frac{\\sum f|X - \\bar{X}|}{\\sum f}$.",
          "**Variance** squares the deviations instead of using absolute values. Population variance: $\\sigma^2 = \\frac{\\sum (X-\\mu)^2}{N}$. Sample variance uses $n-1$ in the denominator: $s^2 = \\frac{\\sum (X-\\bar{x})^2}{n-1}$.",
          "For grouped data the variance is $\\sigma^2 = \\frac{\\sum fx^2}{N} - \\left(\\frac{\\sum fx}{N}\\right)^2$ using class marks.",
          "The **standard deviation** is the positive square root of the variance: $\\sigma = \\sqrt{\\sigma^2}$.",
        ],
      },
      {
        title: "Skewness",
        paragraphs: [
          "**Skewness** refers to lack of symmetry. In a symmetrical distribution, mean = median = mode.",
          "**Positive skewness** (skewed to the right): longer tail on the right, with mode < median < mean.",
          "**Negative skewness** (skewed to the left): longer tail on the left, with mean < median < mode.",
          "**Karl Pearson's coefficient** of skewness is $SK_p = \\frac{3(\\bar{x} - \\text{Median})}{s}$ or $\\frac{\\bar{x} - \\text{Mode}}{s}$.",
          "**Bowley's coefficient** (quartile coefficient) is $\\frac{Q_3 - 2Q_2 + Q_1}{Q_3 - Q_1}$, useful for open-ended distributions and when extreme values are present.",
        ],
      },
    ],
  },
  quiz: {
    title: "Descriptive Statistics Quiz",
    description: "Questions from Chapter 2 — graphs, central tendency, dispersion and skewness.",
    questions: [
      {
        id: "desc1",
        prompt: "In the class interval 20-39, what is the class mark?",
        options: ["29.5", "19.5", "39.5", "20"],
        correctIndex: 0,
        explanation: "The class mark is the midpoint: $\\frac{20+39}{2} = 29.5$.",
      },
      {
        id: "desc2",
        prompt: "What is the range of the scores 21, 30, 35, 36, 40, 48, 60, 62, 63, 75?",
        options: ["54", "75", "21", "96"],
        correctIndex: 0,
        explanation: "Range = highest − lowest = 75 − 21 = 54.",
      },
      {
        id: "desc3",
        prompt: "For the data 32, 27, 30, 41, 29, 38, 34, what is the mean?",
        options: ["33", "32", "34", "31"],
        correctIndex: 0,
        explanation: "Sum = 231, n = 7, so mean = 231/7 = 33.",
      },
      {
        id: "desc4",
        prompt: "Which measure of central tendency is most sensitive to outliers?",
        options: ["Mean", "Median", "Mode", "All equally"],
        correctIndex: 0,
        explanation: "The mean uses every value, so a single extreme value pulls it. The median is insensitive to extremes.",
      },
      {
        id: "desc5",
        prompt: "The sample variance uses which denominator?",
        options: ["$n - 1$", "$n$", "$N$", "$n + 1$"],
        correctIndex: 0,
        explanation: "Sample variance uses $n-1$ (degrees of freedom), population variance uses $N$.",
      },
      {
        id: "desc6",
        prompt: "The standard deviation is:",
        options: [
          "The positive square root of the variance",
          "The negative square root of the variance",
          "The square of the variance",
          "The range divided by 2",
        ],
        correctIndex: 0,
        explanation: "Standard deviation $\\sigma = \\sqrt{\\sigma^2}$, always taken as the positive root.",
      },
      {
        id: "desc7",
        prompt: "In a distribution with positive skewness (skewed to the right):",
        options: ["Mode < Median < Mean", "Mean < Median < Mode", "Mean = Median = Mode", "Mode > Median > Mean"],
        correctIndex: 0,
        explanation: "Positive skewness has a longer right tail, so mode < median < mean.",
      },
      {
        id: "desc8",
        prompt: "The interquartile range is defined as:",
        options: ["$Q_3 - Q_1$", "$Q_1 - Q_3$", "$Q_3 + Q_1$", "$\\frac{Q_3 + Q_1}{2}$"],
        correctIndex: 0,
        explanation: "IQR = distance between the first and third quartiles = $Q_3 - Q_1$.",
      },
      {
        id: "desc9",
        prompt: "For the data set 19, 22, 23, 30, 32, 35, 35, 38, 45, 48, 49, 56, 58, 62, 63, 68, the median is:",
        options: ["41.5", "38", "45", "49"],
        correctIndex: 0,
        explanation: "16 values (even). The two middle values are the 8th (38) and 9th (45). Median = (38+45)/2 = 41.5.",
      },
      {
        id: "desc10",
        prompt: "The semi-interquartile range of a data set with $Q_1 = 31$ and $Q_3 = 57$ is:",
        options: ["13", "26", "44", "88"],
        correctIndex: 0,
        explanation: "Semi-IQR = (Q3 − Q1)/2 = (57 − 31)/2 = 13.",
      },
    ],
  },
  flashcards: [
    { id: "descf1", front: "Range?", back: "Highest value − lowest value." },
    { id: "descf2", front: "Sample mean formula?", back: "$\\bar{x} = \\frac{\\sum x}{n}$; for grouped data $\\bar{x} = \\frac{\\sum fx}{\\sum f}$." },
    { id: "descf3", front: "Median for an even number of values?", back: "The mean of the two middle values after arranging in ascending order." },
    { id: "descf4", front: "Mode?", back: "The value(s) with the highest frequency." },
    { id: "descf5", front: "Interquartile range?", back: "$Q_3 - Q_1$; semi-IQR = $\\frac{Q_3 - Q_1}{2}$." },
    { id: "descf6", front: "Sample variance?", back: "$s^2 = \\frac{\\sum (x - \\bar{x})^2}{n-1}$." },
    { id: "descf7", front: "Standard deviation?", back: "Positive square root of the variance." },
    { id: "descf8", front: "Class mark?", back: "Midpoint of a class interval = (lower limit + upper limit)/2." },
    { id: "descf9", front: "Positive vs negative skewness order of mean/median/mode?", back: "Positive: Mode < Median < Mean. Negative: Mean < Median < Mode." },
    { id: "descf10", front: "Percentiles ↔ quartiles?", back: "$P_{25}=Q_1$, $P_{50}$ = median, $P_{75}=Q_3$." },
  ],
};