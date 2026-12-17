import type { Topic } from "@/lib/types";

/** Grace's NECTA Advanced Mathematics topics, paper 2 (Advanced Mathematics 2). Topic names follow the NECTA 2022 Advanced Mathematics CIRA report. */
export const graceAdvancedTwo: Topic[] = [
  {
    slug: "probability",
    title: "Probability",
    description:
      "Probability rules, the addition and multiplication rules, and tree diagrams.",
    emoji: "🎲",
    difficulty: "intermediate",
    note: {
      title: "Probability",
      intro:
        "Probability measures how likely an event is, from 0 (impossible) to 1 (certain). Most NECTA questions use equally likely outcomes, combined events, or tree diagrams.",
      sections: [
        {
          title: "Basic rules",
          paragraphs: [
            "With equally likely outcomes, P(A) = number of favourable outcomes ÷ total number of outcomes. A probability is always between 0 and 1.",
            "The complement rule: P(A′) = 1 - P(A). If P(rain) = 0.3, then P(no rain) = 0.7.",
          ],
        },
        {
          title: "Combined events",
          paragraphs: [
            "For any two events, P(A ∪ B) = P(A) + P(B) - P(A ∩ B). If the events are mutually exclusive, P(A ∩ B) = 0, so you simply add.",
            "If A and B are independent, P(A ∩ B) = P(A) × P(B). Ask whether one event changes the other. Two coin tosses are independent, but drawing two cards without replacement is not.",
          ],
        },
        {
          title: "Tree diagrams",
          paragraphs: [
            "Draw one branch for each outcome and write its probability on the branch. Multiply along a path to get the probability of that path, then add the paths that give the outcome you want.",
            "For two fair coins, P(two heads) = 1/2 × 1/2 = 1/4.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: probability",
      description: "Basic rules, combined events and independence.",
      questions: [
        {
          id: "pr-1",
          prompt: "A fair die is rolled. What is P(even number)?",
          options: ["1/6", "1/3", "1/2", "2/3"],
          correctIndex: 2,
          explanation: "Three of the six outcomes (2, 4 and 6) are even, so 3/6 = 1/2.",
        },
        {
          id: "pr-2",
          prompt: "P(A) = 0.3. What is P(A′)?",
          options: ["0.3", "0.7", "0.4", "0.03"],
          correctIndex: 1,
          explanation: "P(A′) = 1 - 0.3 = 0.7.",
        },
        {
          id: "pr-3",
          prompt: "P(A) = 0.5, P(B) = 0.4 and P(A ∩ B) = 0.2. What is P(A ∪ B)?",
          options: ["0.9", "0.7", "0.1", "0.2"],
          correctIndex: 1,
          explanation: "0.5 + 0.4 - 0.2 = 0.7.",
        },
        {
          id: "pr-4",
          prompt: "A and B are independent with P(A) = 1/3 and P(B) = 1/4. What is P(A ∩ B)?",
          options: ["7/12", "1/12", "1/7", "1/3"],
          correctIndex: 1,
          explanation: "Independent events multiply: 1/3 × 1/4 = 1/12.",
        },
        {
          id: "pr-5",
          prompt: "Two fair coins are tossed. What is P(two heads)?",
          options: ["1/2", "1/4", "1/3", "3/4"],
          correctIndex: 1,
          explanation: "Each coin gives heads with probability 1/2, so P(HH) = 1/2 × 1/2 = 1/4.",
        },
        {
          id: "pr-6",
          prompt: "Which statement is true for mutually exclusive events A and B?",
          options: ["P(A ∩ B) = 0", "P(A ∪ B) = 0", "P(A) = P(B)", "P(A ∩ B) = 1"],
          correctIndex: 0,
          explanation: "Mutually exclusive events cannot happen together, so their intersection is empty.",
        },
      ],
    },
    flashcards: [
      { id: "pr-f1", front: "What is the range of a probability?", back: "From 0 (impossible) to 1 (certain)." },
      { id: "pr-f2", front: "What is P(A) with equally likely outcomes?", back: "Favourable outcomes ÷ total outcomes." },
      { id: "pr-f3", front: "What is P(A′)?", back: "1 - P(A)." },
      { id: "pr-f4", front: "What is the addition rule?", back: "P(A ∪ B) = P(A) + P(B) - P(A ∩ B)." },
      { id: "pr-f5", front: "When are events mutually exclusive?", back: "When they cannot happen at the same time, so P(A ∩ B) = 0." },
      { id: "pr-f6", front: "When are events independent?", back: "When one does not affect the other, so P(A ∩ B) = P(A) × P(B)." },
      { id: "pr-f7", front: "How do you use a tree diagram?", back: "Multiply along each branch to get a path's probability, then add the paths that give the outcome you want." },
      { id: "pr-f8", front: "What is a common mistake with independent events?", back: "Adding the probabilities when both events must happen. Multiply them instead." },
    ],
  },
  {
    slug: "logic",
    title: "Logic: statements and truth",
    description:
      "Statements, and, or, implication, converse and contrapositive, and negation.",
    emoji: "🧠",
    difficulty: "intermediate",
    note: {
      title: "Logic: statements and truth",
      intro:
        "Logic is the language of proof. A statement is either true or false, and words such as 'and', 'or' and 'if ... then' combine statements in exact ways.",
      sections: [
        {
          title: "Statements and connectives",
          paragraphs: [
            "A statement is a sentence that is true or false, but not both. The negation of p, written ¬p, is true exactly when p is false. The conjunction p ∧ q is true only when both p and q are true. The disjunction p ∨ q is true when at least one is true.",
            "A truth table lists every combination of true (T) and false (F), so you can check a compound statement one row at a time.",
          ],
        },
        {
          title: "Implication",
          paragraphs: [
            "p ⇒ q ('if p then q') is false in only one case: p is true and q is false. In every other case it is true, including when p is false.",
            "The converse of p ⇒ q is q ⇒ p. The contrapositive is ¬q ⇒ ¬p, and it always has the same truth value as p ⇒ q. The converse does not have to be true.",
          ],
        },
        {
          title: "Negation and tautologies",
          paragraphs: [
            "The negation of 'every x is positive' is 'some x is not positive'. Negation changes 'every' to 'some', and it flips the statement inside.",
            "A tautology is always true, such as p ∨ ¬p. A contradiction is always false, such as p ∧ ¬p.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: logic",
      description: "Implication, contrapositive, negation and tautologies.",
      questions: [
        {
          id: "lg-1",
          prompt: "When is p ⇒ q false?",
          options: [
            "p is true and q is false",
            "p is false and q is true",
            "both p and q are false",
            "both p and q are true",
          ],
          correctIndex: 0,
          explanation: "An implication fails only when the first part is true and the second part is false.",
        },
        {
          id: "lg-2",
          prompt: "Which statement is the contrapositive of p ⇒ q?",
          options: ["q ⇒ p", "¬q ⇒ ¬p", "¬p ⇒ ¬q", "p ⇔ q"],
          correctIndex: 1,
          explanation: "The contrapositive swaps and negates both parts: ¬q ⇒ ¬p. It has the same truth value as p ⇒ q.",
        },
        {
          id: "lg-3",
          prompt: "What is the negation of 'every number is positive'?",
          options: [
            "Every number is negative",
            "Some number is not positive",
            "No number is positive",
            "Some number is positive",
          ],
          correctIndex: 1,
          explanation: "The negation is 'some number is not positive'. 'No number is positive' is a stronger statement than the negation needs.",
        },
        {
          id: "lg-4",
          prompt: "When is p ∧ q true?",
          options: [
            "When both p and q are true",
            "When at least one of p and q is true",
            "When p is false only",
            "When q is false only",
          ],
          correctIndex: 0,
          explanation: "A conjunction ('and') needs both parts to be true.",
        },
        {
          id: "lg-5",
          prompt: "What is a tautology?",
          options: [
            "A contradiction",
            "A statement that is always true",
            "The converse of an implication",
            "A conjunction of two statements",
          ],
          correctIndex: 1,
          explanation: "Like p ∨ ¬p, a tautology is true in every case.",
        },
        {
          id: "lg-6",
          prompt: "What is the converse of p ⇒ q?",
          options: ["¬p ⇒ ¬q", "q ⇒ p", "¬q ⇒ ¬p", "p ⇔ q"],
          correctIndex: 1,
          explanation: "The converse swaps the two parts: q ⇒ p. It is not always true.",
        },
      ],
    },
    flashcards: [
      { id: "lg-f1", front: "What is a statement?", back: "A sentence that is either true or false, but not both." },
      { id: "lg-f2", front: "What is ¬p?", back: "The negation of p. It is true when p is false." },
      { id: "lg-f3", front: "When is p ∧ q true?", back: "Only when both p and q are true." },
      { id: "lg-f4", front: "When is p ∨ q true?", back: "When at least one of p and q is true." },
      { id: "lg-f5", front: "When is p ⇒ q false?", back: "Only when p is true and q is false." },
      { id: "lg-f6", front: "What is the converse of p ⇒ q?", back: "q ⇒ p. It is not always true." },
      { id: "lg-f7", front: "What is the contrapositive of p ⇒ q?", back: "¬q ⇒ ¬p. It has the same truth value as p ⇒ q." },
      { id: "lg-f8", front: "What is a tautology?", back: "A statement that is always true, such as p ∨ ¬p." },
    ],
  },
  {
    slug: "vectors",
    title: "Vectors",
    description:
      "Components, magnitude, adding and scaling vectors, the dot product and the angle between vectors.",
    emoji: "➡️",
    difficulty: "intermediate",
    note: {
      title: "Vectors",
      intro:
        "A vector has both size (magnitude) and direction. In NECTA questions you add and subtract vectors, find magnitudes, use the dot product to test perpendicularity, and find angles between vectors.",
      sections: [
        {
          title: "Components and magnitude",
          paragraphs: [
            "The vector (x, y) moves x units across and y units up. Its magnitude is |a| = sqrt(x^2 + y^2). For (3, 4), |a| = 5. In three dimensions, add z^2 under the square root.",
            "A unit vector has magnitude 1. To find one, divide the vector by its magnitude: the unit vector in the direction of (3, 4) is (3/5, 4/5).",
          ],
        },
        {
          title: "Adding and scaling",
          paragraphs: [
            "To add vectors, add their components. To multiply by a scalar k, multiply each component by k. For example, 2(1, 3) - (4, 1) = (2, 6) - (4, 1) = (-2, 5).",
            "Two vectors are parallel when one is a scalar multiple of the other. (2, 6) = 2(1, 3), so they are parallel.",
          ],
        },
        {
          title: "The dot product",
          paragraphs: [
            "a · b = x1 x2 + y1 y2. The result is a number, not a vector. For (1, 2) and (3, 4), the dot product is 3 + 8 = 11.",
            "If a · b = 0, the vectors are perpendicular. Use cos θ = (a · b) / (|a| |b|) to find the angle between two vectors.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: vectors",
      description: "Magnitude, dot product, parallel and perpendicular vectors.",
      questions: [
        {
          id: "vc-1",
          prompt: "What is the magnitude of (3, 4)?",
          options: ["7", "5", "12", "25"],
          correctIndex: 1,
          explanation: "sqrt(3^2 + 4^2) = sqrt(25) = 5.",
        },
        {
          id: "vc-2",
          prompt: "What is (1, 2) · (3, 4)?",
          options: ["11", "10", "14", "7"],
          correctIndex: 0,
          explanation: "1 × 3 + 2 × 4 = 3 + 8 = 11.",
        },
        {
          id: "vc-3",
          prompt: "Are the vectors (2, -1) and (1, 2) parallel, perpendicular, or neither?",
          options: ["Parallel", "Perpendicular", "Equal", "Opposite"],
          correctIndex: 1,
          explanation: "Their dot product is 2 × 1 + (-1) × 2 = 0, so they are perpendicular.",
        },
        {
          id: "vc-4",
          prompt: "What is 2(1, 3) - (4, 1)?",
          options: ["(-2, 5)", "(6, 5)", "(-2, 7)", "(2, -5)"],
          correctIndex: 0,
          explanation: "2(1, 3) = (2, 6), then (2, 6) - (4, 1) = (-2, 5).",
        },
        {
          id: "vc-5",
          prompt: "Which vector is parallel to (1, 3)?",
          options: ["(2, 5)", "(3, 1)", "(2, 6)", "(-1, 2)"],
          correctIndex: 2,
          explanation: "(2, 6) = 2 × (1, 3), so it is a multiple of (1, 3).",
        },
        {
          id: "vc-6",
          prompt: "What is the unit vector in the direction of (3, 4)?",
          options: ["(3/5, 4/5)", "(3, 4)", "(1, 1)", "(5, 5)"],
          correctIndex: 0,
          explanation: "Divide by the magnitude 5: (3/5, 4/5).",
        },
      ],
    },
    flashcards: [
      { id: "vc-f1", front: "What is a vector?", back: "A quantity with both magnitude and direction." },
      { id: "vc-f2", front: "How do you find the magnitude of (x, y)?", back: "sqrt(x^2 + y^2)." },
      { id: "vc-f3", front: "What is a unit vector?", back: "A vector with magnitude 1, found by dividing a vector by its magnitude." },
      { id: "vc-f4", front: "How do you add vectors?", back: "Add their corresponding components." },
      { id: "vc-f5", front: "What is the dot product of (x1, y1) and (x2, y2)?", back: "x1 x2 + y1 y2. It is a number, not a vector." },
      { id: "vc-f6", front: "When are two vectors perpendicular?", back: "When their dot product is zero." },
      { id: "vc-f7", front: "What is the angle formula using the dot product?", back: "cos θ = (a · b) / (|a| |b|)." },
      { id: "vc-f8", front: "When are two vectors parallel?", back: "When one is a scalar multiple of the other." },
    ],
  },
  {
    slug: "complex-numbers",
    title: "Complex numbers",
    description:
      "The number i, arithmetic with a + bi, conjugates, modulus and solving equations with no real roots.",
    emoji: "🔷",
    difficulty: "advanced",
    note: {
      title: "Complex numbers",
      intro:
        "A complex number has a real part and an imaginary part. It lets you solve equations that have no real solutions, such as x^2 + 1 = 0.",
      sections: [
        {
          title: "The number i",
          paragraphs: [
            "i is defined by i^2 = -1. A complex number has the form z = a + bi, where a is the real part and b is the imaginary part.",
            "Powers of i repeat in a cycle: i, -1, -i, 1. Divide the power by 4 and use the remainder to find the value. For example, i^3 = -i.",
          ],
        },
        {
          title: "Arithmetic",
          paragraphs: [
            "Add and subtract by combining real parts and imaginary parts separately. To multiply, expand and replace i^2 with -1. For example, (2 + 3i)(1 - i) = 2 - 2i + 3i - 3i^2 = 5 + i.",
            "To divide, multiply the top and bottom by the conjugate of the denominator. The conjugate of a + bi is a - bi.",
          ],
        },
        {
          title: "Modulus and solving equations",
          paragraphs: [
            "The modulus of z = a + bi is |z| = sqrt(a^2 + b^2). For 3 + 4i, |z| = 5.",
            "With real coefficients, complex roots come in conjugate pairs. For example, x^2 + 1 = 0 has roots x = i and x = -i.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: complex numbers",
      description: "The number i, conjugates, modulus and multiplication.",
      questions: [
        {
          id: "cn-1",
          prompt: "What is i^2?",
          options: ["1", "-1", "i", "-i"],
          correctIndex: 1,
          explanation: "By definition, i^2 = -1.",
        },
        {
          id: "cn-2",
          prompt: "What is the conjugate of 3 - 4i?",
          options: ["-3 + 4i", "3 + 4i", "-3 - 4i", "-4 + 3i"],
          correctIndex: 1,
          explanation: "The conjugate changes the sign of the imaginary part, giving 3 + 4i.",
        },
        {
          id: "cn-3",
          prompt: "What is the modulus of 3 + 4i?",
          options: ["7", "5", "1", "25"],
          correctIndex: 1,
          explanation: "|z| = sqrt(3^2 + 4^2) = sqrt(25) = 5.",
        },
        {
          id: "cn-4",
          prompt: "What is (2 + 3i)(1 - i)?",
          options: ["5 + i", "2 + 3i", "-1 + i", "5 - i"],
          correctIndex: 0,
          explanation: "Expand: 2 - 2i + 3i - 3i^2 = 2 + i + 3 = 5 + i.",
        },
        {
          id: "cn-5",
          prompt: "What are the solutions of z^2 + 1 = 0?",
          options: ["±1", "±i", "0", "±2i"],
          correctIndex: 1,
          explanation: "z^2 = -1, so z = ±i.",
        },
        {
          id: "cn-6",
          prompt: "What is (1 + i)^2?",
          options: ["2", "2i", "0", "1 + 2i"],
          correctIndex: 1,
          explanation: "(1 + i)^2 = 1 + 2i + i^2 = 1 + 2i - 1 = 2i.",
        },
      ],
    },
    flashcards: [
      { id: "cn-f1", front: "What is i?", back: "The imaginary unit, defined by i^2 = -1." },
      { id: "cn-f2", front: "What is the form of a complex number?", back: "z = a + bi, where a is the real part and b is the imaginary part." },
      { id: "cn-f3", front: "What is the conjugate of a + bi?", back: "a - bi." },
      { id: "cn-f4", front: "What is the modulus of a + bi?", back: "sqrt(a^2 + b^2)." },
      { id: "cn-f5", front: "How do you multiply complex numbers?", back: "Expand the brackets and replace i^2 with -1." },
      { id: "cn-f6", front: "How do you divide complex numbers?", back: "Multiply the top and bottom by the conjugate of the denominator." },
      { id: "cn-f7", front: "What is i^3?", back: "-i, because i^3 = i^2 × i = -i." },
      { id: "cn-f8", front: "What is an Argand diagram?", back: "A diagram that plots a complex number a + bi as the point (a, b)." },
    ],
  },
  {
    slug: "trigonometry",
    title: "Trigonometry: identities and triangles",
    description:
      "Trigonometric identities, solving equations on an interval, and the sine and cosine rules.",
    emoji: "📐",
    difficulty: "intermediate",
    note: {
      title: "Trigonometry",
      intro:
        "Trigonometry links angles with the sides of triangles. In NECTA papers you use identities to simplify, solve equations on a given interval, and apply the sine and cosine rules to any triangle.",
      sections: [
        {
          title: "Identities",
          paragraphs: [
            "The basic identity is sin^2 θ + cos^2 θ = 1. Also tan θ = sin θ / cos θ.",
            "Double angle formulas: sin 2A = 2 sin A cos A, and cos 2A = cos^2 A - sin^2 A. Use them to rewrite an expression before you solve it.",
          ],
        },
        {
          title: "Solving equations",
          paragraphs: [
            "Find all the solutions in the given interval. Find the basic angle first, then use the symmetry of sine, cosine and tangent to find the others.",
            "Example: sin x = 0 for 0° ≤ x ≤ 360° has the solutions x = 0°, 180° and 360°.",
          ],
        },
        {
          title: "Sine and cosine rules",
          paragraphs: [
            "Sine rule: a / sin A = b / sin B = c / sin C. Use it when you know two angles and a side, or two sides and an angle opposite one of them.",
            "Cosine rule: c^2 = a^2 + b^2 - 2ab cos C. Use it when you know two sides and the angle between them, or all three sides.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: trigonometry",
      description: "Identities, the double angle formula, trig values and the cosine rule.",
      questions: [
        {
          id: "tg-1",
          prompt: "Simplify sin^2 x + cos^2 x.",
          options: ["1", "0", "2", "tan x"],
          correctIndex: 0,
          explanation: "This is the basic Pythagorean identity.",
        },
        {
          id: "tg-2",
          prompt: "Which expression equals sin 2A?",
          options: ["2 sin A cos A", "sin A + cos A", "2 sin A", "sin^2 A"],
          correctIndex: 0,
          explanation: "The double angle formula is sin 2A = 2 sin A cos A.",
        },
        {
          id: "tg-3",
          prompt: "What is sin 30°?",
          options: ["0.5", "0.866", "1", "0"],
          correctIndex: 0,
          explanation: "sin 30° = 1/2 = 0.5.",
        },
        {
          id: "tg-4",
          prompt: "Which is the cosine rule for side c?",
          options: [
            "c^2 = a^2 + b^2 - 2ab cos C",
            "c^2 = a^2 + b^2 + 2ab cos C",
            "c^2 = a^2 - b^2",
            "c = 2ab sin C",
          ],
          correctIndex: 0,
          explanation: "The angle C is opposite side c, and the rule subtracts the 2ab cos C term.",
        },
        {
          id: "tg-5",
          prompt: "Solve sin x = 0 for 0° ≤ x ≤ 360°.",
          options: ["x = 90°", "x = 0°, 180°, 360°", "x = 45°", "x = 30°, 150°"],
          correctIndex: 1,
          explanation: "Sine is zero at the start, the middle and the end of the cycle.",
        },
        {
          id: "tg-6",
          prompt: "A triangle has sides a = 3 and b = 4, with included angle C = 60°. What is c^2?",
          options: ["13", "25", "1", "49"],
          correctIndex: 0,
          explanation: "c^2 = 9 + 16 - 2(3)(4) cos 60° = 25 - 24 × 0.5 = 13.",
        },
      ],
    },
    flashcards: [
      { id: "tg-f1", front: "What is sin^2 θ + cos^2 θ?", back: "1." },
      { id: "tg-f2", front: "What is tan θ in terms of sin and cos?", back: "sin θ / cos θ." },
      { id: "tg-f3", front: "What is sin 2A?", back: "2 sin A cos A." },
      { id: "tg-f4", front: "What is cos 2A in terms of sin and cos?", back: "cos^2 A - sin^2 A." },
      { id: "tg-f5", front: "What is the sine rule?", back: "a / sin A = b / sin B = c / sin C." },
      { id: "tg-f6", front: "What is the cosine rule?", back: "c^2 = a^2 + b^2 - 2ab cos C." },
      { id: "tg-f7", front: "What are sin 30°, cos 60° and tan 45°?", back: "sin 30° = 1/2, cos 60° = 1/2, tan 45° = 1." },
      { id: "tg-f8", front: "What should you do before solving a trig equation on an interval?", back: "Find the basic angle, then find all solutions inside the interval using symmetry." },
    ],
  },
  {
    slug: "algebra",
    title: "Algebra: polynomials and inequalities",
    description:
      "Quadratics and the discriminant, the factor and remainder theorems, binomial expansion and inequalities.",
    emoji: "🔤",
    difficulty: "intermediate",
    note: {
      title: "Algebra: polynomials and inequalities",
      intro:
        "Algebra in Advanced Mathematics 2 means working with polynomials and quadratics: factoring, using the factor and remainder theorems, reading the discriminant, and expanding brackets with the binomial theorem.",
      sections: [
        {
          title: "Quadratics",
          paragraphs: [
            "Solve ax^2 + bx + c = 0 by factoring, by completing the square, or with the formula x = (-b ± sqrt(b^2 - 4ac)) / (2a). The discriminant b^2 - 4ac tells you how many real roots there are.",
            "If the discriminant is positive there are two real roots. If it is zero there is one repeated root. If it is negative there are no real roots. For x^2 + 2x + 5, the discriminant is 4 - 20 = -16, so there are no real roots.",
          ],
        },
        {
          title: "Factor and remainder theorems",
          paragraphs: [
            "Remainder theorem: when f(x) is divided by (x - a), the remainder is f(a). For f(x) = x^3 - 2x + 1, the remainder when dividing by (x - 2) is f(2) = 8 - 4 + 1 = 5.",
            "Factor theorem: (x - a) is a factor of f(x) exactly when f(a) = 0. Since 1 - 3 + 2 = 0, (x - 1) is a factor of x^2 - 3x + 2.",
          ],
        },
        {
          title: "Binomial expansion and inequalities",
          paragraphs: [
            "For a positive whole-number power n, (1 + x)^n can be expanded using binomial coefficients C(n, r). The coefficient of x^2 in (1 + x)^4 is C(4, 2) = 6.",
            "Solve linear inequalities the same way as equations, but reverse the sign when you multiply or divide by a negative number. For 2x - 3 > 5, you get x > 4.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: algebra",
      description: "Quadratics, the factor and remainder theorems, binomial coefficients and inequalities.",
      questions: [
        {
          id: "al-1",
          prompt: "What is the remainder when x^3 - 2x + 1 is divided by (x - 2)?",
          options: ["1", "5", "-3", "3"],
          correctIndex: 1,
          explanation: "By the remainder theorem, the remainder is f(2) = 8 - 4 + 1 = 5.",
        },
        {
          id: "al-2",
          prompt: "Is (x - 1) a factor of x^2 - 3x + 2?",
          options: [
            "Yes, because f(1) = 0",
            "No, because f(1) = 1",
            "Yes, because f(-1) = 0",
            "No, because f(2) = 0",
          ],
          correctIndex: 0,
          explanation: "f(1) = 1 - 3 + 2 = 0, so by the factor theorem (x - 1) is a factor.",
        },
        {
          id: "al-3",
          prompt: "What is the discriminant of x^2 + 2x + 5?",
          options: ["-16", "16", "4", "-4"],
          correctIndex: 0,
          explanation: "b^2 - 4ac = 4 - 20 = -16.",
        },
        {
          id: "al-4",
          prompt: "What are the roots of x^2 - 5x + 6 = 0?",
          options: ["2 and 3", "-2 and -3", "1 and 6", "-1 and 6"],
          correctIndex: 0,
          explanation: "(x - 2)(x - 3) = 0, so x = 2 or x = 3.",
        },
        {
          id: "al-5",
          prompt: "What is the coefficient of x^2 in (1 + x)^4?",
          options: ["4", "6", "8", "1"],
          correctIndex: 1,
          explanation: "C(4, 2) = 4! / (2! × 2!) = 6.",
        },
        {
          id: "al-6",
          prompt: "Solve 2x - 3 > 5.",
          options: ["x > 4", "x < 4", "x > 1", "x < 1"],
          correctIndex: 0,
          explanation: "Add 3 to get 2x > 8, then divide by 2 to get x > 4.",
        },
      ],
    },
    flashcards: [
      { id: "al-f1", front: "What is the quadratic formula?", back: "x = (-b ± sqrt(b^2 - 4ac)) / (2a)." },
      { id: "al-f2", front: "What is the discriminant?", back: "b^2 - 4ac. Positive gives two real roots, zero gives one, and negative gives none." },
      { id: "al-f3", front: "What does the remainder theorem say?", back: "The remainder when f(x) is divided by (x - a) is f(a)." },
      { id: "al-f4", front: "What does the factor theorem say?", back: "(x - a) is a factor of f(x) if and only if f(a) = 0." },
      { id: "al-f5", front: "What is C(n, r)?", back: "n! / (r! (n - r)!), the number of ways to choose r items from n." },
      { id: "al-f6", front: "What happens to an inequality when you multiply by a negative number?", back: "The inequality sign is reversed." },
      { id: "al-f7", front: "What is the coefficient of x^2 in (1 + x)^4?", back: "6, from C(4, 2)." },
      { id: "al-f8", front: "How do you check a root of a polynomial?", back: "Substitute it into the polynomial and check that the result is zero." },
    ],
  },
  {
    slug: "differential-equations",
    title: "Differential equations",
    description:
      "First-order equations, separating variables, exponential growth and decay, and initial conditions.",
    emoji: "🔁",
    difficulty: "advanced",
    note: {
      title: "Differential equations",
      intro:
        "A differential equation links a function with its derivatives. You solve it by finding the function itself. The simplest form asks you to separate the variables and integrate both sides.",
      sections: [
        {
          title: "First-order equations",
          paragraphs: [
            "A first-order equation contains only the first derivative dy/dx. For dy/dx = 2x, integrate both sides to get y = x^2 + C. The constant C is arbitrary until you are given more information.",
            "The order of an equation is the highest derivative it contains. dy/dx + 2y = 0 is first order.",
          ],
        },
        {
          title: "Separating variables",
          paragraphs: [
            "If dy/dx is a product of a function of x and a function of y, move all the y terms to one side and all the x terms to the other, then integrate both sides. For dy/dx = 3y, you get y = Ae^(3x).",
            "Exponential growth and decay are typical examples. dy/dx = ky gives y = Ae^(kx). If k is positive the quantity grows, and if k is negative it decays.",
          ],
        },
        {
          title: "Initial conditions",
          paragraphs: [
            "An initial condition, such as y(0) = 2, fixes the value of the constant. Substitute the given point into the general solution, then solve for the constant.",
            "Example: dy/dx = y with y(0) = 2 gives y = 2e^x. Check by differentiating: dy/dx = 2e^x, which equals y.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: differential equations",
      description: "First-order equations, separation of variables and initial conditions.",
      questions: [
        {
          id: "de-1",
          prompt: "Solve dy/dx = 2x.",
          options: ["y = x^2 + C", "y = 2x^2 + C", "y = x^2", "y = 2"],
          correctIndex: 0,
          explanation: "Integrating 2x gives x^2. Add the constant C.",
        },
        {
          id: "de-2",
          prompt: "Solve dy/dx = 3y.",
          options: ["y = Ae^(3x)", "y = 3Ae^x", "y = 3x", "y = Ae^(x/3)"],
          correctIndex: 0,
          explanation: "Separate: dy/y = 3 dx. Integrate: ln|y| = 3x + C, so y = Ae^(3x).",
        },
        {
          id: "de-3",
          prompt: "What is the order of dy/dx + 2y = 0?",
          options: ["0", "1", "2", "3"],
          correctIndex: 1,
          explanation: "The highest derivative is the first derivative, so the order is 1.",
        },
        {
          id: "de-4",
          prompt: "Solve dy/dx = y with y(0) = 2.",
          options: ["y = 2e^x", "y = e^(2x)", "y = 2x", "y = xe^2"],
          correctIndex: 0,
          explanation: "The general solution is y = Ae^x. The condition y(0) = 2 gives A = 2.",
        },
        {
          id: "de-5",
          prompt: "How many arbitrary constants does the general solution of a first-order equation have?",
          options: ["None", "One", "Two", "As many as x"],
          correctIndex: 1,
          explanation: "A first-order equation has one constant in its general solution.",
        },
        {
          id: "de-6",
          prompt: "Does y = x^2 solve dy/dx = 2x?",
          options: [
            "Yes, because dy/dx = 2x",
            "No, because dy/dx = x",
            "No, because y is not a line",
            "Yes, because dy/dx = x^2",
          ],
          correctIndex: 0,
          explanation: "Differentiating x^2 gives 2x, which matches the equation.",
        },
      ],
    },
    flashcards: [
      { id: "de-f1", front: "What is a differential equation?", back: "An equation that links a function with its derivatives." },
      { id: "de-f2", front: "What is the order of a differential equation?", back: "The highest derivative that appears in it." },
      { id: "de-f3", front: "What is the general solution of dy/dx = f(x)?", back: "y = the integral of f(x) dx, plus a constant C." },
      { id: "de-f4", front: "What is the method of separating variables?", back: "Move all the y terms to one side and all the x terms to the other, then integrate both sides." },
      { id: "de-f5", front: "What is the solution of dy/dx = ky?", back: "y = Ae^(kx)." },
      { id: "de-f6", front: "What is an initial condition?", back: "A given point, such as y(0) = 2, that fixes the constant in the general solution." },
      { id: "de-f7", front: "What does a positive k in y = Ae^(kx) mean?", back: "The quantity grows exponentially." },
      { id: "de-f8", front: "What does a negative k in y = Ae^(kx) mean?", back: "The quantity decays exponentially." },
    ],
  },
  {
    slug: "coordinate-geometry-2",
    title: "Coordinate geometry II: polar coordinates and conics",
    description:
      "Polar coordinates, converting between polar and Cartesian forms, and the standard conic sections.",
    emoji: "🌀",
    difficulty: "advanced",
    note: {
      title: "Coordinate geometry II",
      intro:
        "This topic goes beyond straight lines. You describe points by distance and angle, convert between polar and Cartesian forms, and recognise the standard shapes of the conic sections.",
      sections: [
        {
          title: "Polar coordinates",
          paragraphs: [
            "A point in polar form is (r, θ), where r is the distance from the origin and θ is the angle from the positive x-axis. The conversions are x = r cos θ, y = r sin θ, and r^2 = x^2 + y^2.",
            "Example: the point (0, 3) has r = 3 and θ = 90°, so its polar form is (3, 90°).",
          ],
        },
        {
          title: "Converting equations",
          paragraphs: [
            "To change a polar equation into Cartesian form, use r^2 = x^2 + y^2 and x = r cos θ. For example, r = 2 becomes x^2 + y^2 = 4, a circle of radius 2 centred at the origin.",
            "To change a Cartesian equation into polar form, replace x with r cos θ and y with r sin θ, then simplify.",
          ],
        },
        {
          title: "Conic sections",
          paragraphs: [
            "The parabola y^2 = 4ax opens to the right when a is positive. An ellipse has the form x^2 / a^2 + y^2 / b^2 = 1, and it crosses the x-axis at x = ±a.",
            "For x^2 / 9 + y^2 / 4 = 1, the x-intercepts are x = ±3 and the y-intercepts are y = ±2.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: coordinate geometry II",
      description: "Polar coordinates, conversions and conic sections.",
      questions: [
        {
          id: "cg2-1",
          prompt: "Which expression gives x in polar coordinates?",
          options: ["r cos θ", "r sin θ", "r tan θ", "rθ"],
          correctIndex: 0,
          explanation: "x = r cos θ and y = r sin θ.",
        },
        {
          id: "cg2-2",
          prompt: "What is the polar form of the point (0, 3)?",
          options: ["(3, 0°)", "(3, 90°)", "(0, 3)", "(9, 90°)"],
          correctIndex: 1,
          explanation: "The distance from the origin is 3, and the angle from the positive x-axis is 90°.",
        },
        {
          id: "cg2-3",
          prompt: "What is the Cartesian form of r = 2?",
          options: ["x = 2", "x^2 + y^2 = 4", "y = 2x", "x^2 - y^2 = 4"],
          correctIndex: 1,
          explanation: "Square both sides: r^2 = 4, and r^2 = x^2 + y^2.",
        },
        {
          id: "cg2-4",
          prompt: "The parabola y^2 = 4ax with a > 0 opens:",
          options: ["to the right", "to the left", "upwards", "downwards"],
          correctIndex: 0,
          explanation: "Because y is squared, the parabola opens sideways. With a > 0 it opens to the right.",
        },
        {
          id: "cg2-5",
          prompt: "For the ellipse x^2 / 9 + y^2 / 4 = 1, what are the x-intercepts?",
          options: ["x = ±2", "x = ±3", "x = ±9", "x = ±1"],
          correctIndex: 1,
          explanation: "Put y = 0: x^2 / 9 = 1, so x^2 = 9 and x = ±3.",
        },
        {
          id: "cg2-6",
          prompt: "What is r^2 in Cartesian terms?",
          options: ["x^2 + y^2", "x^2 - y^2", "2xy", "x + y"],
          correctIndex: 0,
          explanation: "r is the distance from the origin, so by Pythagoras r^2 = x^2 + y^2.",
        },
      ],
    },
    flashcards: [
      { id: "cg2-f1", front: "What is a polar coordinate?", back: "A point written as (r, θ): distance r from the origin and angle θ from the positive x-axis." },
      { id: "cg2-f2", front: "What is x in terms of r and θ?", back: "x = r cos θ." },
      { id: "cg2-f3", front: "What is y in terms of r and θ?", back: "y = r sin θ." },
      { id: "cg2-f4", front: "What is r^2 in Cartesian coordinates?", back: "x^2 + y^2." },
      { id: "cg2-f5", front: "What does r = a represent?", back: "A circle of radius a, centred at the origin." },
      { id: "cg2-f6", front: "What does the parabola y^2 = 4ax look like when a is positive?", back: "It opens to the right." },
      { id: "cg2-f7", front: "What is the standard form of an ellipse?", back: "x^2 / a^2 + y^2 / b^2 = 1, with x-intercepts at ±a and y-intercepts at ±b." },
      { id: "cg2-f8", front: "How do you convert (x, y) to polar form?", back: "r = sqrt(x^2 + y^2), and θ is the angle from the positive x-axis to the point." },
    ],
  },
];
