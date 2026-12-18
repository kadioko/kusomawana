import type { Topic } from "@/lib/types";

/** Jennifer's short drills: predict what a line of Python prints, then check. */
export const jenniferPredict: Topic[] = [
  {
    slug: "predict-the-output",
    title: "Predict the output",
    description:
      "Read a short line of Python, predict what it prints, then check. Catching small surprises early saves time when you debug.",
    emoji: "🔮",
    difficulty: "intro",
    note: {
      title: "Predict the output before you run it",
      intro:
        "Reading code and working out what it does is a core skill, both in exams and in real programs. Predict the output first, then run the code and compare. A wrong prediction shows you exactly which idea needs more work.",
      sections: [
        {
          title: "Arithmetic operators",
          paragraphs: [
            "The / operator always gives a decimal answer, so 7 / 2 is 3.5. The // operator is floor division: it keeps the whole number part and rounds down, so 7 // 2 is 3.",
            "The % operator gives the remainder after division. 10 % 3 is 1, because 3 goes into 10 three times with 1 left over.",
          ],
        },
        {
          title: "Strings and len",
          paragraphs: [
            "Multiplying a string by a whole number repeats it, so 'ab' * 3 gives ababab. Count the characters in the repeated string carefully, spaces included.",
            "len counts the characters in a string, including spaces. len('Kusoma') is 6.",
          ],
        },
        {
          title: "Two names, one list",
          paragraphs: [
            "Assigning a list to a new name does not copy it. After y = x, both names point at the same list, so changing y also changes x.",
            "To make a real copy, use y = list(x). Then changing y leaves x alone.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: predict the output",
      description: "Arithmetic, strings and lists, all predicted before you check.",
      questions: [
        {
          id: "po-1",
          prompt: "What does print(7 // 2) show?",
          options: ["3.5", "3", "4", "2"],
          correctIndex: 1,
          explanation: "// is floor division. It divides and rounds down to a whole number, so 7 // 2 gives 3.",
        },
        {
          id: "po-2",
          prompt: "What does print(10 % 3) show?",
          options: ["3", "1", "0", "3.3"],
          correctIndex: 1,
          explanation: "% gives the remainder after division. 10 divided by 3 leaves 1 over.",
        },
        {
          id: "po-3",
          prompt: "After x = [1, 2], then y = x, then y.append(3), what does print(x) show?",
          options: ["[1, 2]", "[1, 2, 3]", "[3]", "An error"],
          correctIndex: 1,
          explanation: "x and y name the same list, so changing y also changes x.",
        },
        {
          id: "po-4",
          prompt: "What does print('ab' * 3) show?",
          options: ["ab3", "ababab", "aaa", "An error"],
          correctIndex: 1,
          explanation: "Multiplying a string by a whole number repeats the string.",
        },
        {
          id: "po-5",
          prompt: "What does print(len('Kusoma')) show?",
          options: ["5", "6", "7", "An error"],
          correctIndex: 1,
          explanation: "len counts the characters. Kusoma has six: K, u, s, o, m and a.",
        },
      ],
    },
    flashcards: [
      { id: "po-f1", front: "What does 7 // 2 give in Python?", back: "3. // is floor division: it divides and rounds down to a whole number." },
      { id: "po-f2", front: "What does 10 % 3 give?", back: "1. % gives the remainder after division." },
      { id: "po-f3", front: "What is list aliasing?", back: "Two names pointing at the same list. A change through one name shows through the other." },
      { id: "po-f4", front: "What does 'ab' * 3 give?", back: "ababab. Multiplying a string by a whole number repeats it." },
      { id: "po-f5", front: "What does len count?", back: "The characters in a string, or the items in a list." },
      { id: "po-f6", front: "Why predict before you run the code?", back: "A prediction shows what you understand. A wrong one points to the exact idea to revisit." },
    ],
  },
];
