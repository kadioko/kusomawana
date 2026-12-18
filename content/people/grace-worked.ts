import type { Topic } from "@/lib/types";

/** Grace's worked practice for NECTA Advanced Mathematics: calculus with coordinates, and complex numbers with vectors. */
export const graceWorked: Topic[] = [
  {
    slug: "worked-calculus-and-coordinates",
    title: "Worked practice: calculus and coordinates",
    description: "Tangents, stationary points and definite integrals, worked step by step.",
    emoji: "✏️",
    difficulty: "intermediate",
    note: {
      title: "Worked practice: calculus and coordinates",
      intro:
        "Exam questions often combine two ideas: a derivative to find a gradient, and a point to build a line or a turning point. Work through the steps in order, and write each one down.",
      sections: [
        {
          title: "Tangent at a point",
          paragraphs: [
            "The gradient of a curve at x = a is f'(a). The tangent passes through (a, f(a)), so its equation is y − f(a) = f'(a)(x − a).",
            "Example: for y = x^2 at x = 3, f(3) = 9 and f'(3) = 6. So y − 9 = 6(x − 3), which simplifies to y = 6x − 9.",
          ],
        },
        {
          title: "Stationary points",
          paragraphs: [
            "Solve f'(x) = 0 to find the x-values. Substitute each one back into f(x) to find y. Then check the sign of f''(x): positive means a minimum, and negative means a maximum.",
            "Example: y = x^2 − 6x + 5 has f'(x) = 2x − 6, which is 0 at x = 3. At x = 3, y = 9 − 18 + 5 = −4, so the point is (3, −4).",
          ],
        },
        {
          title: "Area under a curve",
          paragraphs: [
            "Find the integral, then evaluate it between the two x-values: F(b) − F(a).",
            "Example: the integral of 2x from 1 to 3 is [x^2] from 1 to 3 = 9 − 1 = 8.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: calculus and coordinates",
      description: "Gradients, tangents, stationary points and definite integrals.",
      questions: [
        {
          id: "gw-cc-1",
          prompt: "What is the gradient of y = x^2 at x = 3?",
          options: ["3", "6", "9", "2"],
          correctIndex: 1,
          explanation: "f'(x) = 2x, so f'(3) = 6.",
        },
        {
          id: "gw-cc-2",
          prompt: "What is the tangent to y = x^2 at x = 3?",
          options: ["y = 6x − 9", "y = 3x − 9", "y = 6x + 9", "y = x − 3"],
          correctIndex: 0,
          explanation: "f(3) = 9 and the gradient is 6, so y − 9 = 6(x − 3), giving y = 6x − 9.",
        },
        {
          id: "gw-cc-3",
          prompt: "What is the stationary point of y = x^2 − 6x + 5?",
          options: ["(3, −4)", "(3, 4)", "(6, 5)", "(0, 5)"],
          correctIndex: 0,
          explanation: "dy/dx = 2x − 6 = 0 gives x = 3. Then y = 9 − 18 + 5 = −4.",
        },
        {
          id: "gw-cc-4",
          prompt: "Evaluate the integral of 2x from x = 1 to x = 3.",
          options: ["4", "8", "6", "2"],
          correctIndex: 1,
          explanation: "The integral is x^2, so 3^2 − 1^2 = 9 − 1 = 8.",
        },
        {
          id: "gw-cc-5",
          prompt: "At a stationary point, the second derivative is negative. What kind of point is it?",
          options: ["A minimum", "A maximum", "A point of inflection with no turn", "Not a turning point"],
          correctIndex: 1,
          explanation: "A negative second derivative means the curve is concave down at that point, so it is a maximum.",
        },
      ],
    },
    flashcards: [
      { id: "gw-cc-f1", front: "What is the gradient of the tangent at x = a?", back: "f'(a)." },
      { id: "gw-cc-f2", front: "What is the equation of a tangent at (a, f(a))?", back: "y − f(a) = f'(a)(x − a)." },
      { id: "gw-cc-f3", front: "How do you find a stationary point?", back: "Solve f'(x) = 0, then substitute x back into f(x) to find y." },
      { id: "gw-cc-f4", front: "What does a positive second derivative mean?", back: "The stationary point is a minimum." },
      { id: "gw-cc-f5", front: "What does a negative second derivative mean?", back: "The stationary point is a maximum." },
      { id: "gw-cc-f6", front: "How do you evaluate a definite integral?", back: "Find F(b) − F(a), where F is the integral of the function." },
    ],
  },
  {
    slug: "worked-complex-numbers-and-vectors",
    title: "Worked practice: complex numbers and vectors",
    description: "Dividing complex numbers, dot products, modulus, and checking for perpendicular vectors.",
    emoji: "🔷",
    difficulty: "advanced",
    note: {
      title: "Worked practice: complex numbers and vectors",
      intro:
        "These two topics look different but share one habit: write each step on its own line, and check the sign or the component you changed.",
      sections: [
        {
          title: "Dividing complex numbers",
          paragraphs: [
            "To find (3 + 2i) ÷ (1 + i), multiply the top and bottom by the conjugate of the bottom, which is 1 − i.",
            "The top becomes (3 + 2i)(1 − i) = 3 − 3i + 2i − 2i^2 = 5 − i. The bottom becomes (1 + i)(1 − i) = 2. So the answer is 2.5 − 0.5i.",
          ],
        },
        {
          title: "Dot products and the modulus",
          paragraphs: [
            "For vectors a = (x1, y1) and b = (x2, y2), the dot product is a · b = x1x2 + y1y2. If the dot product is zero, the vectors are perpendicular.",
            "The modulus of 5 − 12i is sqrt(5^2 + 12^2) = sqrt(169) = 13.",
          ],
        },
        {
          title: "Probability with two dice",
          paragraphs: [
            "Count the favourable outcomes out of the total. With two dice there are 36 equally likely outcomes, and 6 of them total 7: (1,6), (2,5), (3,4), (4,3), (5,2) and (6,1).",
            "So P(total is 7) = 6/36 = 1/6.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: complex numbers and vectors",
      description: "Complex division, dot products, modulus, perpendicular vectors and dice.",
      questions: [
        {
          id: "gw-cv-1",
          prompt: "What is (3 + 2i) ÷ (1 + i) in the form a + bi?",
          options: ["2.5 − 0.5i", "2.5 + 0.5i", "5 − i", "1 + 2i"],
          correctIndex: 0,
          explanation: "Multiply top and bottom by 1 − i. The top is 5 − i and the bottom is 2, so the answer is 2.5 − 0.5i.",
        },
        {
          id: "gw-cv-2",
          prompt: "Find a · b for a = (2, 1) and b = (3, −4).",
          options: ["2", "10", "−2", "−10"],
          correctIndex: 0,
          explanation: "a · b = 2 × 3 + 1 × (−4) = 6 − 4 = 2.",
        },
        {
          id: "gw-cv-3",
          prompt: "What is the modulus of 5 − 12i?",
          options: ["13", "7", "17", "−7"],
          correctIndex: 0,
          explanation: "The modulus is sqrt(5^2 + (−12)^2) = sqrt(169) = 13.",
        },
        {
          id: "gw-cv-4",
          prompt: "Two fair dice are rolled. What is P(total is 7)?",
          options: ["1/6", "1/7", "7/36", "1/12"],
          correctIndex: 0,
          explanation: "Six of the 36 outcomes total 7, so 6/36 = 1/6.",
        },
        {
          id: "gw-cv-5",
          prompt: "Which pair of vectors is perpendicular?",
          options: ["(1, 2) and (2, 1)", "(1, 2) and (2, −1)", "(1, 1) and (1, 2)", "(4, 1) and (1, 4)"],
          correctIndex: 1,
          explanation: "(1, 2) · (2, −1) = 2 − 2 = 0, so they are perpendicular. The other pairs give 4, 3 and 8.",
        },
      ],
    },
    flashcards: [
      { id: "gw-cv-f1", front: "What is the conjugate of a + bi?", back: "a − bi. Multiply by it to clear i from a denominator." },
      { id: "gw-cv-f2", front: "What is the modulus of a + bi?", back: "sqrt(a^2 + b^2)." },
      { id: "gw-cv-f3", front: "What is the dot product of (x1, y1) and (x2, y2)?", back: "x1x2 + y1y2." },
      { id: "gw-cv-f4", front: "When are two vectors perpendicular?", back: "When their dot product is zero." },
      { id: "gw-cv-f5", front: "How do you find a probability from a tree diagram?", back: "Multiply along each branch, then add the branches that give the outcome you want." },
      { id: "gw-cv-f6", front: "How many outcomes are there when two fair dice are rolled?", back: "36 equally likely outcomes." },
    ],
  },
];
