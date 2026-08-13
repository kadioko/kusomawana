import type { Topic } from "@/lib/types";

export const probability: Topic = {
  slug: "probability",
  title: "Introduction to Probability",
  description:
    "Chapter 3: permutations, combinations, sample spaces, rules of probability, conditional probability and independence.",
  emoji: "🎲",
  difficulty: "intermediate",
  note: {
    title: "Introduction to Probability",
    intro:
      "Probability quantifies uncertainty. We start with counting (permutations and combinations), then define sample spaces and events, and build the rules that let us compute probabilities of real situations.",
    sections: [
      {
        title: "Counting: Permutations and Combinations",
        paragraphs: [
          "A **permutation** is an ordered arrangement of a group of objects. The number of permutations of $r$ objects selected from a set of $n$ distinct objects is $\\,^nP_r = \\frac{n!}{(n-r)!}$.",
          "Example: the Christian fellowship group has 24 members. The number of ways to select a president, vice president, secretary and treasurer is $\\,^{24}P_4 = \\frac{24!}{20!} = 255024$ ways.",
          "A **combination** is like a permutation except that order does not matter. The number of combinations of $r$ objects selected from $n$ distinct objects is $\\,^nC_r = \\frac{n!}{r!(n-r)!}$.",
          "Example: selecting four of 24 members to go to a conference: $\\,^{24}C_4 = \\frac{24!}{4! \\, 20!} = 10626$ ways.",
          "A **tree diagram** is a systematic, graphic way to list all possible outcomes. Tossing a coin three times gives the sample space $S = \\{HHH, HHT, HTH, HTT, THH, THT, TTH, TTT\\}$ — 8 outcomes.",
        ],
      },
      {
        title: "Sample Spaces and Events",
        paragraphs: [
          "A **random experiment** is any process of observation that has an uncertain outcome. The **sample space** is the set of all possible outcomes of an experiment.",
          "An **event** is a subset of the sample space. For example, rolling a die once has $S = \\{1,2,3,4,5,6\\}$; the even numbers form the event $A = \\{2,4,6\\}$.",
          "Under the **classical interpretation**, if all outcomes are equally likely, then $P(A) = \\frac{n(A)}{n(S)}$, where $n(A)$ is the number of ways A can occur and $n(S)$ the total number of outcomes.",
          "Other interpretations: **empirical probability** uses relative frequency from real data ($P(E) = \\frac{\\text{frequency of E}}{\\text{total frequency}}$), and **subjective probability** reflects personal judgement.",
        ],
      },
      {
        title: "Basic Rules of Probability",
        paragraphs: [
          "For any event A, $0 \\le P(A) \\le 1$. A certain event has probability 1 and an impossible event has probability 0.",
          "**Special addition rule** (mutually exclusive events): $P(A \\cup B) = P(A) + P(B)$ when A and B cannot both occur.",
          "**Complement rule**: $P(A') = 1 - P(A)$, where $A'$ is the event that A does not occur. Example: if the probability it rains is 0.8, the probability it does not rain is $1 - 0.8 = 0.2$.",
          "**General addition rule** (not mutually exclusive): $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.",
        ],
      },
      {
        title: "Conditional Probability and Independence",
        paragraphs: [
          "The **conditional probability** of A given that B has occurred is $P(A|B) = \\frac{P(A \\cap B)}{P(B)}$, provided $P(B) > 0$.",
          "The **general multiplication rule** follows by rearranging: $P(A \\cap B) = P(A) \\, P(B|A) = P(B) \\, P(A|B)$.",
          "Events A and B are **independent** if $P(A \\cap B) = P(A)P(B)$. In that case, the occurrence of one does not affect the occurrence of the other. If not independent, they are **dependent**.",
          "The **law of total probability**: if $B$ and $B'$ are complementary events, then $P(A) = P(A|B)P(B) + P(A|B')P(B')$.",
          "**Bayes' law**: $P(B|A) = \\frac{P(A|B)P(B)}{P(A|B)P(B) + P(A|B')P(B')}$. It updates the probability of a cause given an observed effect.",
        ],
      },
      {
        title: "Worked Example (Conditional Probability)",
        paragraphs: [
          "Paul is known to have two children and is invited to a father-son dinner (so he has at least one son). What is the conditional probability that both children are boys?",
          "Sample space for two children: $\\{BB, BG, GB, GG\\}$. Let C = both boys = $\\{BB\\}$, D = at least one boy = $\\{BB, BG, GB\\}$.",
          "$P(C \\cap D) = P(\\{BB\\}) = \\frac{1}{4}$ and $P(D) = \\frac{3}{4}$, so $P(C|D) = \\frac{1/4}{3/4} = \\frac{1}{3}$.",
        ],
      },
    ],
  },
  quiz: {
    title: "Probability Quiz",
    description: "Questions from Chapter 3 — counting, probability rules, conditional probability and independence.",
    questions: [
      {
        id: "pr1",
        prompt: "A club has 24 members. In how many ways can a president, VP, secretary and treasurer be selected?",
        options: ["$\\,^{24}P_4 = 255024$", "$\\,^{24}C_4 = 10626$", "$24^4$", "$4!$"],
        correctIndex: 0,
        explanation: "Order matters for different offices, so it is a permutation: $\\,^{24}P_4 = \\frac{24!}{20!} = 255024$.",
      },
      {
        id: "pr2",
        prompt: "Selecting four of 24 members to attend a conference (order does not matter) is a:",
        options: ["Combination: $\\,^{24}C_4 = 10626$", "Permutation: $\\,^{24}P_4$", "Tree diagram", "Factorial of 24"],
        correctIndex: 0,
        explanation: "Order does not matter, so it is a combination: $\\,^{24}C_4 = \\frac{24!}{4!\\,20!} = 10626$.",
      },
      {
        id: "pr3",
        prompt: "A fair six-sided die is rolled. What is $P(\\text{even})$?",
        options: ["$\\frac{1}{2}$", "$\\frac{1}{3}$", "$\\frac{1}{6}$", "$\\frac{2}{3}$"],
        correctIndex: 0,
        explanation: "Even outcomes {2,4,6}: $P = \\frac{3}{6} = \\frac{1}{2}$.",
      },
      {
        id: "pr4",
        prompt: "The probability that Ana gets an A is 0.25 and a B is 0.35 (mutually exclusive). $P(\\text{A or B})$ = ?",
        options: ["0.60", "0.10", "0.35", "0.0875"],
        correctIndex: 0,
        explanation: "Special addition rule for mutually exclusive events: $0.25 + 0.35 = 0.60$.",
      },
      {
        id: "pr5",
        prompt: "If the probability that it rains today is 0.8, the probability it does NOT rain is:",
        options: ["0.2", "0.8", "0.4", "1.8"],
        correctIndex: 0,
        explanation: "Complement rule: $P(A') = 1 - P(A) = 1 - 0.8 = 0.2$.",
      },
      {
        id: "pr6",
        prompt: "The general addition rule for events that are NOT mutually exclusive is:",
        options: ["$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$", "$P(A \\cup B) = P(A) + P(B)$", "$P(A \\cap B) = P(A)P(B)$", "$P(A \\cup B) = P(A)P(B)$"],
        correctIndex: 0,
        explanation: "You must subtract the intersection that was counted twice.",
      },
      {
        id: "pr7",
        prompt: "The conditional probability $P(A|B)$ is defined as:",
        options: ["$\\frac{P(A \\cap B)}{P(B)}$", "$\\frac{P(A \\cup B)}{P(B)}$", "$\\frac{P(B)}{P(A \\cap B)}$", "$\\frac{P(A \\cap B)}{P(A)}$"],
        correctIndex: 0,
        explanation: "$P(A|B) = \\frac{P(A \\cap B)}{P(B)}$ for $P(B) > 0$.",
      },
      {
        id: "pr8",
        prompt: "Events A and B are independent when:",
        options: ["$P(A \\cap B) = P(A)P(B)$", "$P(A \\cup B) = P(A) + P(B)$", "$P(A|B) = 0$", "$P(A \\cap B) = P(A) + P(B)$"],
        correctIndex: 0,
        explanation: "Independence means the occurrence of one does not affect the other: $P(A \\cap B) = P(A)P(B)$.",
      },
      {
        id: "pr9",
        prompt: "A consulting firm gets job A with probability 0.45, and if it gets A, there is a 0.90 probability of also getting job B. The chance of getting both jobs is:",
        options: ["0.405", "0.90", "0.45", "1.35"],
        correctIndex: 0,
        explanation: "General multiplication rule: $P(A \\cap B) = P(A)P(B|A) = 0.45 \\times 0.90 = 0.405$.",
      },
      {
        id: "pr10",
        prompt: "Paul has two children and at least one is a boy. The conditional probability that both are boys is:",
        options: ["$\\frac{1}{3}$", "$\\frac{1}{4}$", "$\\frac{1}{2}$", "$\\frac{3}{4}$"],
        correctIndex: 0,
        explanation: "$P(\\text{both boys | at least one boy}) = \\frac{1/4}{3/4} = \\frac{1}{3}$.",
      },
    ],
  },
  flashcards: [
    { id: "prf1", front: "Permutation formula?", back: "$\\,^nP_r = \\frac{n!}{(n-r)!}$ — ordered arrangement." },
    { id: "prf2", front: "Combination formula?", back: "$\\,^nC_r = \\frac{n!}{r!(n-r)!}$ — order does not matter." },
    { id: "prf3", front: "Classical probability definition?", back: "$P(A) = \\frac{n(A)}{n(S)}$ for equally likely outcomes." },
    { id: "prf4", front: "Complement rule?", back: "$P(A') = 1 - P(A)$." },
    { id: "prf5", front: "Special addition rule?", back: "$P(A \\cup B) = P(A) + P(B)$ when A and B are mutually exclusive." },
    { id: "prf6", front: "General addition rule?", back: "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$." },
    { id: "prf7", front: "Conditional probability formula?", back: "$P(A|B) = \\frac{P(A \\cap B)}{P(B)}$." },
    { id: "prf8", front: "General multiplication rule?", back: "$P(A \\cap B) = P(A) \\, P(B|A)$." },
    { id: "prf9", front: "Independence condition?", back: "$P(A \\cap B) = P(A)P(B)$." },
    { id: "prf10", front: "Bayes' law?", back: "$P(B|A) = \\frac{P(A|B)P(B)}{P(A|B)P(B) + P(A|B')P(B')}$." },
  ],
};