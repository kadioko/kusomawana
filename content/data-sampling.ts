import type { Topic } from "@/lib/types";

export const dataSampling: Topic = {
  slug: "data-sampling",
  title: "Data & Sampling",
  description:
    "Chapter 1: types of data, collection methods, and sampling designs (stratified, cluster, systematic).",
  emoji: "🗂️",
  difficulty: "intro",
  note: {
    title: "Data & Sampling",
    intro:
      "Statistics is the study of how to collect, summarise and interpret data. Before you can analyse anything you must gather data properly — and the way you sample decides whether your results are valid.",
    sections: [
      {
        title: "Statistics and Data",
        paragraphs: [
          "The subject of statistics involves the study of how to collect, summarize and interpret data. There are two branches: **descriptive statistics** (summarising and describing a data set) and **inferential statistics** (using sample data to make an inference about a population).",
          "Data are the information collected for a certain purpose. Data are classified into two groups: **qualitative** (categorical) data, which are comprised of categories, and **quantitative** (numerical) data, which are comprised of numerical values.",
          "Qualitative data has two levels: **nominal** data lack an ordering scheme (e.g. sex: male/female, colour of eyes), while **ordinal** data have an ordering scheme (e.g. social economic status: low, middle, high; exam results).",
          "Quantitative data has two levels: **interval** data let you measure differences between values (e.g. temperature in Celsius), while **ratio** data have a zero starting point (e.g. cash in your pocket).",
        ],
      },
      {
        title: "Data Sources",
        paragraphs: [
          "**Primary data** are the original data collected specifically for the purpose in mind, by the investigator conducting the research. A good example is your own questionnaire.",
          "**Secondary data** are data that have been collected by someone other than the user, for another purpose. They can be obtained from a census, examination records and other databases.",
          "Data can also be obtained from an **observational study** or an **experiment**. In an experiment we apply a treatment and measure its effect; in an observational study no treatment is applied, we simply observe and record.",
        ],
      },
      {
        title: "Random Sampling",
        paragraphs: [
          "A sample is information obtained from a population that will be used in hypothesis testing. Samples are used to save time and money. It is not necessary to involve the whole population in a study.",
          "A **simple random sample** of size $n$ is a sample selected such that every possible sample of size $n$ from the population of size $N$ has the same chance of being selected.",
          "Sampling can be done **with replacement** (the unit chosen is placed back into the population) or **without replacement** (it is not placed back).",
          "The sampling process: (1) define the population, (2) specify a sampling frame, (3) choose a sampling method, (4) determine the sample size, (5) implement the plan, (6) collect the data.",
        ],
      },
      {
        title: "Stratified Sampling",
        paragraphs: [
          "A **stratified random sample** is obtained by partitioning the sampling units into non-overlapping subpopulations called **strata**. Random samples are then selected from each stratum.",
          "Stratify when the population consists of two or more subpopulations which differ from each other with respect to the characteristic under study.",
          "Stratification is most effective when: (i) variability within strata is minimized, (ii) variability between strata is maximized, (iii) the stratification variables are strongly correlated with the desired dependent variable.",
          "Advantages: gives sample information on individual strata and the whole population, provides more accurate estimates, is often less costly, and different approaches can be applied to different strata.",
        ],
      },
      {
        title: "Cluster and Systematic Sampling",
        paragraphs: [
          "**Cluster sampling** divides the population into $N$ groups of elements called **clusters**, so that each element belongs to one and only one cluster. A random sample of clusters is then taken.",
          "Advantages of cluster sampling: cheaper (fewer travel and administration costs, reduced listing), and feasible for very large populations. Disadvantages: biased samples are possible, and other methods give fewer errors.",
          "A **systematic sample** is obtained by selecting every $k$-th element in the population when the elements are ordered from 1 to $N$. It is easy to apply and inexpensive, but it is difficult to obtain the sampling distribution of a statistic from it.",
        ],
      },
    ],
  },
  quiz: {
    title: "Data & Sampling Quiz",
    description: "Questions from Chapter 1 — data types, sources and sampling designs.",
    questions: [
      {
        id: "ds1",
        prompt: "Which branch of statistics uses sample data to make an inference about a population?",
        options: ["Inferential statistics", "Descriptive statistics", "Qualitative statistics", "Experimental statistics"],
        correctIndex: 0,
        explanation: "Inferential statistics is concerned with using sample data to make an inference about a population. Descriptive statistics summarises and describes a data set.",
      },
      {
        id: "ds2",
        prompt: "Colour of eyes (blue, green, brown) is an example of which data level?",
        options: ["Nominal", "Ordinal", "Interval", "Ratio"],
        correctIndex: 0,
        explanation: "Nominal data are qualitative data that lack an ordering scheme, like eye colour.",
      },
      {
        id: "ds3",
        prompt: "Social economic status (low, middle, high) is which data level?",
        options: ["Ordinal", "Nominal", "Ratio", "Interval"],
        correctIndex: 0,
        explanation: "Ordinal data are qualitative data that have an ordering scheme.",
      },
      {
        id: "ds4",
        prompt: "Temperature in Celsius is an example of which data level?",
        options: ["Interval", "Ratio", "Nominal", "Ordinal"],
        correctIndex: 0,
        explanation: "In interval data we can measure the difference between two values; Celsius has no true zero.",
      },
      {
        id: "ds5",
        prompt: "Cash in your pocket is an example of which data level?",
        options: ["Ratio", "Interval", "Ordinal", "Nominal"],
        correctIndex: 0,
        explanation: "Ratio data are numerical data with a zero starting point.",
      },
      {
        id: "ds6",
        prompt: "Which describes PRIMARY data?",
        options: [
          "Original data collected by the investigator for the purpose in mind",
          "Data collected by someone other than the user",
          "Data obtained from a census",
          "Data from examination records",
        ],
        correctIndex: 0,
        explanation: "Primary data are original data collected specifically for the purpose in mind. A good example is your own questionnaire.",
      },
      {
        id: "ds7",
        prompt: "In a simple random sample of size n from a population of size N, every possible sample must have:",
        options: [
          "The same chance of being selected",
          "The highest chance of being selected",
          "No chance of being selected",
          "A chance proportional to its size",
        ],
        correctIndex: 0,
        explanation: "The defining property of a simple random sample is that every possible sample of size n has the same chance of being selected.",
      },
      {
        id: "ds8",
        prompt: "In STRATIFIED sampling, the population is divided into non-overlapping groups called:",
        options: ["Strata", "Clusters", "Frames", "Tracts"],
        correctIndex: 0,
        explanation: "Stratified sampling partitions the population into non-overlapping subpopulations called strata, then samples from each.",
      },
      {
        id: "ds9",
        prompt: "Which sampling method divides the population into groups where each element belongs to one and only one group, then samples whole groups?",
        options: ["Cluster sampling", "Stratified sampling", "Systematic sampling", "Simple random sampling"],
        correctIndex: 0,
        explanation: "Cluster sampling divides the population into clusters; each element belongs to exactly one cluster, and whole clusters are sampled.",
      },
      {
        id: "ds10",
        prompt: "A systematic sample of size 5 from 120 ordered items (lines of code) is taken by selecting every k-th item. The value of k is:",
        options: ["24", "5", "120", "25"],
        correctIndex: 0,
        explanation: "$k = \\frac{N}{n} = \\frac{120}{5} = 24$. A systematic sample selects every k-th element.",
      },
    ],
  },
  flashcards: [
    { id: "dsf1", front: "The two branches of statistics?", back: "Descriptive statistics (summarise data) and inferential statistics (infer about a population from a sample)." },
    { id: "dsf2", front: "Nominal vs ordinal data?", back: "Both are qualitative. Nominal has no ordering scheme; ordinal has an ordering scheme." },
    { id: "dsf3", front: "Interval vs ratio data?", back: "Both quantitative. Ratio has a zero starting point; interval does not." },
    { id: "dsf4", front: "Primary vs secondary data?", back: "Primary = collected by the investigator for the purpose in mind. Secondary = collected by someone else for another purpose." },
    { id: "dsf5", front: "Simple random sample definition?", back: "Every possible sample of size n has the same chance of being selected." },
    { id: "dsf6", front: "What is a stratum?", back: "A non-overlapping subpopulation in stratified sampling, from which random samples are drawn." },
    { id: "dsf7", front: "Cluster sampling?", back: "Divide the population into clusters; each element belongs to exactly one cluster; sample whole clusters." },
    { id: "dsf8", front: "Systematic sampling?", back: "Select every k-th element from the ordered population, where k = N/n." },
    { id: "dsf9", front: "Sampling with vs without replacement?", back: "With replacement: chosen unit is put back. Without: it is not put back." },
    { id: "dsf10", front: "Why use samples?", back: "To save time and money, while getting representative information about the population." },
  ],
};
