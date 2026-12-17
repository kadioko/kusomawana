import type { Topic } from "@/lib/types";

/** Grace's NECTA Advanced Mathematics topics, paper 1 (Advanced Mathematics 1). Topic names follow the NECTA 2022 Advanced Mathematics CIRA report. */
export const graceAdvancedOne: Topic[] = [
  {
    slug: "calculating-devices",
    title: "Calculating devices and accuracy",
    description:
      "Use your scientific calculator well: order of operations, angle modes, standard form, rounding and significant figures.",
    emoji: "🧮",
    difficulty: "intro",
    note: {
      title: "Calculating with accuracy",
      intro:
        "Your scientific calculator is allowed in NECTA papers, and it saves time when you know its settings. A calculator only gives the answer to the key presses you make, though. You still need to know which buttons to press, and whether the answer makes sense.",
      sections: [
        {
          title: "Order of operations",
          paragraphs: [
            "Calculators follow BODMAS: brackets, orders (powers and roots), division and multiplication, then addition and subtraction. 2 + 3 × 4 gives 14, not 20. Use brackets when you want the addition first: (2 + 3) × 4 gives 20.",
            "Before you accept an answer, make a quick estimate. If you expected about 20 and the screen shows 2.4, a key was probably pressed in the wrong place.",
          ],
        },
        {
          title: "Angle modes",
          paragraphs: [
            "Trigonometry needs the right angle mode. DEG reads angles in degrees, RAD reads them in radians, and GRAD reads them in gradians. In DEG mode, sin 30 gives 0.5. In RAD mode the same key press gives -0.988, so the mode is the first thing to check.",
            "Check the mode before every trigonometry question. Many wrong answers in this topic come from the wrong mode, not from the maths.",
          ],
        },
        {
          title: "Standard form and rounding",
          paragraphs: [
            "Standard form writes a number as A × 10^n, where 1 ≤ A < 10 and n is a whole number. For example, 0.00052 = 5.2 × 10^-4, and 46000 = 4.6 × 10^4.",
            "To round to decimal places, look at the next digit: 5 or more rounds up. Significant figures count from the first non-zero digit, so 0.004567 to 2 significant figures is 0.0046.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: calculating devices",
      description: "Order of operations, angle modes, standard form and rounding.",
      questions: [
        {
          id: "cd-1",
          prompt: "What does 2 + 3 × 4 give on a correct calculator?",
          options: ["20", "14", "24", "11"],
          correctIndex: 1,
          explanation: "Multiplication comes first: 3 × 4 = 12, then 2 + 12 = 14.",
        },
        {
          id: "cd-2",
          prompt: "Write 0.00052 in standard form.",
          options: ["5.2 × 10^3", "5.2 × 10^-3", "5.2 × 10^-4", "52 × 10^-3"],
          correctIndex: 2,
          explanation: "Move the decimal point 4 places to the right to get 5.2, so the power is -4.",
        },
        {
          id: "cd-3",
          prompt: "Round 7.4862 to 2 decimal places.",
          options: ["7.48", "7.49", "7.5", "7.4"],
          correctIndex: 1,
          explanation: "The third decimal digit is 6, which is 5 or more, so the second decimal digit goes up from 8 to 9.",
        },
        {
          id: "cd-4",
          prompt: "A calculator gives sin 30 = 0.5. Which angle mode must it be in?",
          options: ["RAD", "DEG", "GRAD", "STAT"],
          correctIndex: 1,
          explanation: "sin 30° = 0.5 in degree mode. In radian mode the same key press gives a different answer.",
        },
        {
          id: "cd-5",
          prompt: "Round 0.004567 to 2 significant figures.",
          options: ["0.0045", "0.0046", "0.00457", "0.005"],
          correctIndex: 1,
          explanation: "The first two significant figures are 4 and 5. The next digit is 6, so the 5 rounds up to 6, giving 0.0046.",
        },
        {
          id: "cd-6",
          prompt: "What is 1/4 + 1/3 as a decimal to 3 decimal places?",
          options: ["0.583", "0.58", "0.576", "0.5"],
          correctIndex: 0,
          explanation: "1/4 + 1/3 = 7/12 = 0.58333..., which rounds to 0.583.",
        },
      ],
    },
    flashcards: [
      { id: "cd-f1", front: "What does BODMAS stand for?", back: "Brackets, Orders (powers and roots), Division and Multiplication, Addition and Subtraction. It is the order calculators follow." },
      { id: "cd-f2", front: "What is standard form?", back: "A number written as A × 10^n, where 1 ≤ A < 10 and n is a whole number." },
      { id: "cd-f3", front: "What is DEG mode for?", back: "Reading angles in degrees. Use it when the question gives angles in degrees, such as sin 30° = 0.5." },
      { id: "cd-f4", front: "What is RAD mode for?", back: "Reading angles in radians. Check your mode before you use trigonometry." },
      { id: "cd-f5", front: "How many significant figures are in 0.0046?", back: "Two: the 4 and the 6. Leading zeros do not count." },
      { id: "cd-f6", front: "What is the rounding rule for a 5?", back: "Round up when the next digit is 5 or more, and keep the digit when the next digit is 4 or less." },
      { id: "cd-f7", front: "What is 10^-3 as a decimal?", back: "0.001. A negative power means dividing by that power of 10." },
      { id: "cd-f8", front: "Why use brackets on a calculator?", back: "Brackets make the calculation inside them happen first, so (2 + 3) × 4 gives 20." },
    ],
  },
  {
    slug: "hyperbolic-functions",
    title: "Hyperbolic functions",
    description:
      "sinh, cosh and tanh from e^x, their key identity, and how to differentiate them.",
    emoji: "🌊",
    difficulty: "intermediate",
    note: {
      title: "Hyperbolic functions",
      intro:
        "Hyperbolic functions look like trigonometry, but they are built from the exponential e^x rather than from a circle. They have their own identities, which are close cousins of the trigonometric ones you already know.",
      sections: [
        {
          title: "The definitions",
          paragraphs: [
            "sinh x = (e^x - e^-x) / 2, cosh x = (e^x + e^-x) / 2, and tanh x = sinh x / cosh x. Read sinh as 'shine'.",
            "Substitute x = 0 to check the definitions. sinh 0 = (1 - 1) / 2 = 0, and cosh 0 = (1 + 1) / 2 = 1.",
          ],
        },
        {
          title: "The key identity",
          paragraphs: [
            "The most important identity is cosh^2 x - sinh^2 x = 1. It is the hyperbolic cousin of sin^2 x + cos^2 x = 1, but the sign in the middle is a minus.",
            "Use it to simplify expressions and to rewrite sinh^2 x in terms of cosh^2 x, or the other way round.",
          ],
        },
        {
          title: "Differentiation",
          paragraphs: [
            "d/dx sinh x = cosh x, and d/dx cosh x = sinh x. Unlike sin and cos, there is no minus sign.",
            "Use the chain rule as usual. For example, d/dx sinh(2x) = 2 cosh(2x).",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: hyperbolic functions",
      description: "Definitions, the key identity and derivatives.",
      questions: [
        {
          id: "hf-1",
          prompt: "What is cosh 0?",
          options: ["0", "1", "e", "undefined"],
          correctIndex: 1,
          explanation: "cosh 0 = (e^0 + e^0) / 2 = (1 + 1) / 2 = 1.",
        },
        {
          id: "hf-2",
          prompt: "What is cosh^2 x - sinh^2 x?",
          options: ["0", "1", "cosh 2x", "tanh x"],
          correctIndex: 1,
          explanation: "This is the key identity. The difference is always 1.",
        },
        {
          id: "hf-3",
          prompt: "What is d/dx sinh x?",
          options: ["cosh x", "sinh x", "-cosh x", "e^x"],
          correctIndex: 0,
          explanation: "The derivative of sinh x is cosh x, with no minus sign.",
        },
        {
          id: "hf-4",
          prompt: "What is sinh 0?",
          options: ["1", "0", "-1", "e"],
          correctIndex: 1,
          explanation: "sinh 0 = (e^0 - e^0) / 2 = (1 - 1) / 2 = 0.",
        },
        {
          id: "hf-5",
          prompt: "Which expression is cosh x?",
          options: ["(e^x - e^-x) / 2", "(e^x + e^-x) / 2", "e^x + e^-x", "2e^x"],
          correctIndex: 1,
          explanation: "cosh x uses a plus sign and sinh x uses a minus sign. Both are divided by 2.",
        },
        {
          id: "hf-6",
          prompt: "What is d/dx cosh x?",
          options: ["sinh x", "cosh x", "-sinh x", "1"],
          correctIndex: 0,
          explanation: "The derivative of cosh x is sinh x.",
        },
      ],
    },
    flashcards: [
      { id: "hf-f1", front: "How is sinh x defined?", back: "sinh x = (e^x - e^-x) / 2." },
      { id: "hf-f2", front: "How is cosh x defined?", back: "cosh x = (e^x + e^-x) / 2." },
      { id: "hf-f3", front: "How is tanh x defined?", back: "tanh x = sinh x / cosh x." },
      { id: "hf-f4", front: "What is cosh 0?", back: "1." },
      { id: "hf-f5", front: "What is sinh 0?", back: "0." },
      { id: "hf-f6", front: "What is the key identity linking cosh and sinh?", back: "cosh^2 x - sinh^2 x = 1." },
      { id: "hf-f7", front: "What is d/dx sinh x?", back: "cosh x." },
      { id: "hf-f8", front: "What is d/dx cosh x?", back: "sinh x. Unlike sin and cos, there is no minus sign." },
    ],
  },
  {
    slug: "linear-programming",
    title: "Linear programming",
    description:
      "Shade feasible regions from inequalities, then find the maximum or minimum at a corner point.",
    emoji: "🚚",
    difficulty: "intermediate",
    note: {
      title: "Linear programming",
      intro:
        "Linear programming finds the best value, such as the largest profit or the smallest cost, when there are limits. The limits are inequalities. The best answer is always at a corner of the shaded region.",
      sections: [
        {
          title: "Setting up the constraints",
          paragraphs: [
            "Write each limit as a linear inequality, such as x + y ≤ 4. Draw its boundary line: solid for ≤ or ≥, dashed for < or >.",
            "Test a point such as (0, 0). If it satisfies the inequality, shade the side that contains it. The constraints x ≥ 0 and y ≥ 0 keep you in the first quadrant.",
          ],
        },
        {
          title: "The feasible region",
          paragraphs: [
            "The feasible region is the part of the graph that satisfies every constraint at once. It is the area left unshaded after you shade out the rest.",
            "Find each corner point by solving the two boundary lines that meet there at the same time.",
          ],
        },
        {
          title: "Finding the optimum",
          paragraphs: [
            "Substitute every corner point into the objective function, such as P = 3x + 2y. The largest value is the maximum, and the smallest is the minimum.",
            "Example: for P = 3x + 2y with x + y ≤ 4 and x, y ≥ 0, the corners are (0, 0), (4, 0) and (0, 4). P gives 0, 12 and 8, so the maximum is 12 at (4, 0).",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: linear programming",
      description: "Constraints, feasible regions and corner points.",
      questions: [
        {
          id: "lp-1",
          prompt: "Which corner gives the maximum of P = 3x + 2y when x + y ≤ 4 and x, y ≥ 0?",
          options: ["(0, 0)", "(4, 0)", "(0, 4)", "(2, 2)"],
          correctIndex: 1,
          explanation: "(4, 0) gives P = 12, the largest corner value. (2, 2) lies inside the region, so it is not a corner.",
        },
        {
          id: "lp-2",
          prompt: "In linear programming, the feasible region is:",
          options: [
            "the set of points that satisfy all the constraints",
            "the line of the objective function",
            "only the corner points",
            "the area outside every constraint",
          ],
          correctIndex: 0,
          explanation: "A feasible point satisfies every constraint at the same time.",
        },
        {
          id: "lp-3",
          prompt: "For x + y ≤ 4, the test point (0, 0) gives 0 ≤ 4, which is true. Which side is shaded?",
          options: ["The side containing (0, 0)", "The side away from (0, 0)", "Both sides", "Neither side"],
          correctIndex: 0,
          explanation: "When the test point works, shade the side it lies on.",
        },
        {
          id: "lp-4",
          prompt: "The constraint x ≥ 0 means the region lies:",
          options: ["left of the y-axis", "on or to the right of the y-axis", "above the x-axis", "below the x-axis"],
          correctIndex: 1,
          explanation: "x ≥ 0 means every point has a non-negative x-value, which is on or to the right of the y-axis.",
        },
        {
          id: "lp-5",
          prompt: "A region has corners (0, 0), (4, 0) and (0, 4). What is C = 2x + 5y at (0, 4)?",
          options: ["8", "20", "0", "4"],
          correctIndex: 1,
          explanation: "C = 2(0) + 5(4) = 20.",
        },
        {
          id: "lp-6",
          prompt: "Which of these is a linear inequality?",
          options: ["x + y ≤ 4", "xy ≤ 4", "x^2 + y ≤ 4", "1/x ≥ 2"],
          correctIndex: 0,
          explanation: "A linear inequality has x and y only to the power 1, with no products. xy, x^2 and 1/x are not linear.",
        },
      ],
    },
    flashcards: [
      { id: "lp-f1", front: "What is a constraint?", back: "A linear inequality that limits x and y, such as x + y ≤ 4." },
      { id: "lp-f2", front: "What is the feasible region?", back: "The region that satisfies all the constraints at the same time." },
      { id: "lp-f3", front: "What is the objective function?", back: "The expression you want to maximise or minimise, such as P = 3x + 2y." },
      { id: "lp-f4", front: "When do you use a dashed boundary line?", back: "For < or >, because the points on the line are not included." },
      { id: "lp-f5", front: "Where is the optimum found?", back: "At a corner point of the feasible region." },
      { id: "lp-f6", front: "How do you choose which side to shade?", back: "Test a point, usually (0, 0). Shade the side that makes the inequality true." },
      { id: "lp-f7", front: "What do x ≥ 0 and y ≥ 0 tell you?", back: "The region is in the first quadrant: on or right of the y-axis, and on or above the x-axis." },
      { id: "lp-f8", front: "How do you find a corner point?", back: "Solve the two boundary lines that meet at that corner as simultaneous equations." },
    ],
  },
  {
    slug: "statistics",
    title: "Statistics: averages and spread",
    description:
      "Mean, median, mode and range, plus the mean of a frequency table.",
    emoji: "📊",
    difficulty: "intro",
    note: {
      title: "Statistics: averages and spread",
      intro:
        "Statistics turns a list of numbers into a few useful measures. In NECTA questions you calculate an average, read a table, or describe how spread out the data is.",
      sections: [
        {
          title: "Mean, median and mode",
          paragraphs: [
            "The mean is the total of the values divided by how many there are. The median is the middle value after the data is put in order. The mode is the value that appears most often.",
            "For an even number of values, the median is the average of the two middle values. Always put the data in order before you find the median.",
          ],
        },
        {
          title: "Range and spread",
          paragraphs: [
            "The range is the largest value minus the smallest value. It shows how spread out the data is, but it uses only two numbers.",
            "Use the mean, median and range together to describe a data set. A small range means the values are close together.",
          ],
        },
        {
          title: "Grouped data",
          paragraphs: [
            "For a frequency table, multiply each value x by its frequency f, add these products, then divide by the total frequency: mean = sum(fx) / sum(f).",
            "A histogram shows grouped data. When the class widths are equal, a taller bar means a higher frequency.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: statistics",
      description: "Mean, median, mode, range and grouped data.",
      questions: [
        {
          id: "st-1",
          prompt: "Find the mean of 3, 5, 7, 9 and 11.",
          options: ["5", "7", "9", "35"],
          correctIndex: 1,
          explanation: "The total is 35, and 35 ÷ 5 = 7.",
        },
        {
          id: "st-2",
          prompt: "Find the median of 4, 9, 2, 7 and 5.",
          options: ["4", "7", "5", "9"],
          correctIndex: 2,
          explanation: "In order the values are 2, 4, 5, 7, 9. The middle value is 5.",
        },
        {
          id: "st-3",
          prompt: "Find the mode of 1, 2, 2, 3, 3, 3 and 4.",
          options: ["2", "3", "2.5", "4"],
          correctIndex: 1,
          explanation: "3 appears three times, more often than any other value.",
        },
        {
          id: "st-4",
          prompt: "Find the range of 12, 3, 8 and 20.",
          options: ["8", "9", "17", "20"],
          correctIndex: 2,
          explanation: "Range = largest - smallest = 20 - 3 = 17.",
        },
        {
          id: "st-5",
          prompt: "A frequency table has the value 2 with frequency 3, the value 4 with frequency 2, and the value 6 with frequency 5. What is the mean?",
          options: ["4", "4.4", "4.6", "5"],
          correctIndex: 1,
          explanation: "sum(fx) = 6 + 8 + 30 = 44 and sum(f) = 10. The mean is 44 ÷ 10 = 4.4.",
        },
        {
          id: "st-6",
          prompt: "Which measure is the middle value when the data is in order?",
          options: ["Mean", "Median", "Mode", "Range"],
          correctIndex: 1,
          explanation: "The median is the middle value of an ordered data set.",
        },
      ],
    },
    flashcards: [
      { id: "st-f1", front: "What is the mean?", back: "The total of all the values divided by how many values there are." },
      { id: "st-f2", front: "What is the median?", back: "The middle value after the data is in order. For an even count, average the two middle values." },
      { id: "st-f3", front: "What is the mode?", back: "The value that occurs most often." },
      { id: "st-f4", front: "What is the range?", back: "The largest value minus the smallest value." },
      { id: "st-f5", front: "How do you find the mean of a frequency table?", back: "Use sum(fx) divided by sum(f), where f is the frequency and x is the value." },
      { id: "st-f6", front: "What must you do before finding the median?", back: "Put the data in order from smallest to largest." },
      { id: "st-f7", front: "What is a histogram?", back: "A bar chart for grouped data. With equal class widths, a taller bar means a higher frequency." },
      { id: "st-f8", front: "What does a small range tell you?", back: "The values are close together, so the data is less spread out." },
    ],
  },
  {
    slug: "sets",
    title: "Sets and Venn diagrams",
    description:
      "Union, intersection, complement and difference, with a formula for counting elements.",
    emoji: "🔵",
    difficulty: "intro",
    note: {
      title: "Sets and Venn diagrams",
      intro:
        "A set is a well-defined collection of objects, called its elements or members. Sets give you a clear way to sort things into groups, and Venn diagrams show the groups at a glance.",
      sections: [
        {
          title: "Notation",
          paragraphs: [
            "Write a set with curly brackets, such as A = {1, 2, 3, 4}. The symbol ∈ means 'is an element of', so 3 ∈ A is true. n(A) means the number of elements in A.",
            "The empty set, written { } or ∅, has no elements. A ⊂ B means A is a subset of B: every element of A is also in B.",
          ],
        },
        {
          title: "Union, intersection and complement",
          paragraphs: [
            "The union A ∪ B holds everything in A or B or both. The intersection A ∩ B holds only what is in both. The complement A′ holds what is in the universal set U but not in A.",
            "Two sets are disjoint when their intersection is empty. A − B means the elements of A that are not in B.",
          ],
        },
        {
          title: "Counting with a formula",
          paragraphs: [
            "n(A ∪ B) = n(A) + n(B) - n(A ∩ B). Subtract the overlap, because it was counted twice.",
            "Example: if n(A) = 20, n(B) = 15 and n(A ∩ B) = 8, then n(A ∪ B) = 20 + 15 - 8 = 27. Draw a Venn diagram when the question asks about each region separately.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: sets",
      description: "Intersection, union, subsets, complements and difference.",
      questions: [
        {
          id: "se-1",
          prompt: "A = {1, 2, 3, 4} and B = {3, 4, 5}. What is A ∩ B?",
          options: ["{3, 4}", "{1, 2, 5}", "{1, 2, 3, 4, 5}", "{5}"],
          correctIndex: 0,
          explanation: "The intersection holds the elements in both sets: 3 and 4.",
        },
        {
          id: "se-2",
          prompt: "n(A) = 20, n(B) = 15 and n(A ∩ B) = 8. What is n(A ∪ B)?",
          options: ["35", "27", "23", "12"],
          correctIndex: 1,
          explanation: "n(A ∪ B) = 20 + 15 - 8 = 27.",
        },
        {
          id: "se-3",
          prompt: "What does A ⊂ B mean?",
          options: ["A is a subset of B", "A equals B only", "A and B are disjoint", "A is empty"],
          correctIndex: 0,
          explanation: "A ⊂ B means every element of A is also an element of B.",
        },
        {
          id: "se-4",
          prompt: "U = {1, 2, 3, 4, 5, 6} and A = {2, 4, 6}. What is A′?",
          options: ["{1, 3, 5}", "{2, 4, 6}", "{1, 2, 3, 4, 5, 6}", "{ }"],
          correctIndex: 0,
          explanation: "A′ holds the elements of U that are not in A: 1, 3 and 5.",
        },
        {
          id: "se-5",
          prompt: "Two sets are disjoint. Which statement is true?",
          options: [
            "Their intersection is empty",
            "Their union is empty",
            "They have the same elements",
            "Each set has no elements",
          ],
          correctIndex: 0,
          explanation: "Disjoint sets have no elements in common, so A ∩ B is empty.",
        },
        {
          id: "se-6",
          prompt: "What is A − B?",
          options: [
            "Elements in A but not in B",
            "Elements in B but not in A",
            "Elements in both A and B",
            "Elements in neither set",
          ],
          correctIndex: 0,
          explanation: "A − B removes from A everything that also belongs to B.",
        },
      ],
    },
    flashcards: [
      { id: "se-f1", front: "What is a set?", back: "A well-defined collection of objects, called its elements or members." },
      { id: "se-f2", front: "What does ∈ mean?", back: "Is an element of. For example, 3 ∈ {1, 2, 3} is true." },
      { id: "se-f3", front: "What is the union A ∪ B?", back: "All elements that are in A or B or both." },
      { id: "se-f4", front: "What is the intersection A ∩ B?", back: "The elements that are in both A and B." },
      { id: "se-f5", front: "What is the complement A′?", back: "The elements of the universal set that are not in A." },
      { id: "se-f6", front: "What is the formula for n(A ∪ B)?", back: "n(A) + n(B) - n(A ∩ B)." },
      { id: "se-f7", front: "What does A ⊂ B mean?", back: "A is a subset of B: every element of A is in B." },
      { id: "se-f8", front: "What does disjoint mean?", back: "Two sets with no elements in common, so A ∩ B is empty." },
    ],
  },
  {
    slug: "functions",
    title: "Functions, domain, range and inverses",
    description:
      "Allowed inputs and outputs, composite functions, and finding the inverse of a function.",
    emoji: "⚙️",
    difficulty: "intermediate",
    note: {
      title: "Functions, domain, range and inverses",
      intro:
        "A function takes an input and gives exactly one output. This topic asks which inputs are allowed, which outputs you can get, how to combine two functions, and how to undo a function with its inverse.",
      sections: [
        {
          title: "Domain and range",
          paragraphs: [
            "The domain is the set of allowed inputs, and the range is the set of outputs. For f(x) = 1/(x - 2), x = 2 is not allowed because it makes the denominator zero, so the domain is every real number except 2.",
            "For f(x) = x^2 with real x, the outputs are never negative, so the range is all values greater than or equal to 0. A quick sketch helps you see the range.",
          ],
        },
        {
          title: "Composite functions",
          paragraphs: [
            "fg(x) means f(g(x)): apply g first, then apply f to the result. Work from the inside out.",
            "Example: f(x) = 2x + 3 and g(x) = x^2. Then f(g(2)) = f(4) = 2(4) + 3 = 11.",
          ],
        },
        {
          title: "Inverse functions",
          paragraphs: [
            "The inverse f^-1 undoes f. Write y = f(x), swap x and y, then solve for y. For f(x) = 2x + 3, this gives f^-1(x) = (x - 3) / 2.",
            "The graph of f^-1 is the reflection of the graph of f in the line y = x. A function must be one-to-one to have an inverse that is also a function.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: functions",
      description: "Domain, range, composite functions and inverses.",
      questions: [
        {
          id: "fn-1",
          prompt: "f(x) = 2x + 3. What is f^-1(x)?",
          options: ["(x - 3) / 2", "(x + 3) / 2", "2x - 3", "x / 2 + 3"],
          correctIndex: 0,
          explanation: "Swap x and y in y = 2x + 3 to get x = 2y + 3, then solve: y = (x - 3) / 2.",
        },
        {
          id: "fn-2",
          prompt: "f(x) = 2x + 3 and g(x) = x^2. What is f(g(2))?",
          options: ["11", "7", "19", "4"],
          correctIndex: 0,
          explanation: "g(2) = 4, then f(4) = 2(4) + 3 = 11.",
        },
        {
          id: "fn-3",
          prompt: "Which input is excluded from the domain of f(x) = 1/(x - 2)?",
          options: ["x = 0", "x = 2", "x = 1", "x = -2"],
          correctIndex: 1,
          explanation: "x = 2 makes the denominator zero, which is not allowed.",
        },
        {
          id: "fn-4",
          prompt: "A one-to-one function has:",
          options: [
            "different inputs always giving different outputs",
            "two inputs giving the same output",
            "no inverse",
            "only positive outputs",
          ],
          correctIndex: 0,
          explanation: "One-to-one means no two inputs share an output, so the inverse is also a function.",
        },
        {
          id: "fn-5",
          prompt: "What is the range of f(x) = x^2 for real x?",
          options: [
            "all real numbers",
            "all values greater than or equal to 0",
            "all values less than or equal to 0",
            "all values greater than 1",
          ],
          correctIndex: 1,
          explanation: "A square is never negative, and every value of 0 or more is reached.",
        },
        {
          id: "fn-6",
          prompt: "The graph of f^-1 is the graph of f reflected in:",
          options: ["the x-axis", "the y-axis", "the line y = x", "the origin"],
          correctIndex: 2,
          explanation: "Swapping x and y reflects the graph in the line y = x.",
        },
      ],
    },
    flashcards: [
      { id: "fn-f1", front: "What is the domain?", back: "The set of allowed input values." },
      { id: "fn-f2", front: "What is the range?", back: "The set of output values the function can produce." },
      { id: "fn-f3", front: "What does fg(x) mean?", back: "f(g(x)). Apply g first, then apply f to the result." },
      { id: "fn-f4", front: "How do you find an inverse function?", back: "Write y = f(x), swap x and y, then solve for y." },
      { id: "fn-f5", front: "What does one-to-one mean?", back: "Different inputs always give different outputs." },
      { id: "fn-f6", front: "Why is x = 2 excluded from the domain of 1/(x - 2)?", back: "Division by zero is undefined, so x = 2 is not allowed." },
      { id: "fn-f7", front: "How is the graph of f^-1 related to the graph of f?", back: "It is the reflection of f in the line y = x." },
      { id: "fn-f8", front: "What is the range of f(x) = x^2 for real x?", back: "All values greater than or equal to 0." },
    ],
  },
  {
    slug: "numerical-methods",
    title: "Numerical methods for equations",
    description:
      "Locate roots by change of sign and bisection, then improve them with the Newton-Raphson formula.",
    emoji: "🔢",
    difficulty: "advanced",
    note: {
      title: "Numerical methods for equations",
      intro:
        "Many equations cannot be solved exactly by hand. Numerical methods find an approximate root by repeating one simple step until the answer is close enough.",
      sections: [
        {
          title: "Change of sign and bisection",
          paragraphs: [
            "If a continuous function f changes sign between x = a and x = b, it has a root between a and b. Find f(a) and f(b) and check that they have opposite signs.",
            "Bisection halves the interval each time. Find the midpoint, check its sign, and keep the half where the sign changes. Repeat until the interval is small enough.",
          ],
        },
        {
          title: "Newton-Raphson",
          paragraphs: [
            "The Newton-Raphson formula is x(n+1) = x(n) - f(x(n)) / f'(x(n)). Start with a guess x0, then use the formula to get better values.",
            "Example: f(x) = x^2 - 2 with x0 = 1. Here f(1) = -1 and f'(1) = 2, so x1 = 1 - (-1) / 2 = 1.5. The next value is about 1.41667.",
          ],
        },
        {
          title: "When methods struggle",
          paragraphs: [
            "Newton-Raphson can behave badly if f'(x) is zero or very small near the starting value. Choose a starting point close to the root.",
            "Give answers to the accuracy the question asks for. Stop when two successive values agree to that many decimal places.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: numerical methods",
      description: "Change of sign, bisection and Newton-Raphson.",
      questions: [
        {
          id: "nm-1",
          prompt: "What is the Newton-Raphson formula?",
          options: [
            "x(n+1) = x(n) - f(x(n)) / f'(x(n))",
            "x(n+1) = x(n) + f(x(n))",
            "x(n+1) = f(x(n)) × f'(x(n))",
            "x(n+1) = x(n) / f(x(n))",
          ],
          correctIndex: 0,
          explanation: "Subtract f divided by its derivative from the current value.",
        },
        {
          id: "nm-2",
          prompt: "Using f(x) = x^2 - 2 and x0 = 1, what is x1 by Newton-Raphson?",
          options: ["1.5", "1.4", "2", "1.41"],
          correctIndex: 0,
          explanation: "x1 = 1 - (1 - 2) / (2 × 1) = 1 - (-1) / 2 = 1.5.",
        },
        {
          id: "nm-3",
          prompt: "What must be true to use the bisection method on an interval [a, b]?",
          options: [
            "f(a) and f(b) have opposite signs",
            "f'(x) is zero everywhere",
            "f is a straight line",
            "the root is a whole number",
          ],
          correctIndex: 0,
          explanation: "For a continuous f, a sign change shows that a root lies between a and b.",
        },
        {
          id: "nm-4",
          prompt: "f is continuous with f(1) = -1 and f(2) = 5. Where is a root?",
          options: ["between 0 and 1", "between 1 and 2", "between 2 and 3", "between 3 and 4"],
          correctIndex: 1,
          explanation: "The sign changes from negative to positive between x = 1 and x = 2.",
        },
        {
          id: "nm-5",
          prompt: "What is the midpoint of the interval [1, 2] used in the first bisection step?",
          options: ["1.5", "1.4", "2.5", "0.5"],
          correctIndex: 0,
          explanation: "The midpoint is (1 + 2) ÷ 2 = 1.5.",
        },
        {
          id: "nm-6",
          prompt: "Which method uses the derivative of the function?",
          options: ["Bisection", "Newton-Raphson", "Change of sign check", "Trial and error"],
          correctIndex: 1,
          explanation: "Newton-Raphson divides by f'(x), so it needs the derivative.",
        },
      ],
    },
    flashcards: [
      { id: "nm-f1", front: "What is a root?", back: "A value of x where f(x) = 0." },
      { id: "nm-f2", front: "What does a change of sign show?", back: "For a continuous function, a root lies between the two points where the sign changes." },
      { id: "nm-f3", front: "How does bisection work?", back: "Find the midpoint, keep the half where the sign changes, and repeat." },
      { id: "nm-f4", front: "What is the Newton-Raphson formula?", back: "x(n+1) = x(n) - f(x(n)) / f'(x(n))." },
      { id: "nm-f5", front: "What is f'(x)?", back: "The derivative of f, which gives the gradient of the curve at x." },
      { id: "nm-f6", front: "What is x0?", back: "The first guess, used to start an iterative method." },
      { id: "nm-f7", front: "When can Newton-Raphson fail?", back: "When f'(x) is zero or very small near the starting value." },
      { id: "nm-f8", front: "What does iterative mean?", back: "Repeating the same step, using the previous result each time, to get closer to the answer." },
    ],
  },
  {
    slug: "coordinate-geometry-1",
    title: "Coordinate geometry I: lines and circles",
    description:
      "Distance, midpoint and gradient, the equations of straight lines, and the equation of a circle.",
    emoji: "📍",
    difficulty: "intermediate",
    note: {
      title: "Straight lines and circles",
      intro:
        "Coordinate geometry joins algebra and shape. Every point has coordinates (x, y), and every line or circle has an equation you can build from a few facts.",
      sections: [
        {
          title: "Distance and midpoint",
          paragraphs: [
            "The distance between (x1, y1) and (x2, y2) is sqrt((x2 - x1)^2 + (y2 - y1)^2). For (0, 0) and (3, 4), this is sqrt(9 + 16) = 5.",
            "The midpoint is ((x1 + x2) / 2, (y1 + y2) / 2). For (2, 6) and (8, -2), the midpoint is (5, 2).",
          ],
        },
        {
          title: "Gradient and the equation of a line",
          paragraphs: [
            "The gradient is m = (y2 - y1) / (x2 - x1). A line through (x1, y1) with gradient m has equation y - y1 = m(x - x1).",
            "Parallel lines have equal gradients. Perpendicular lines have gradients that multiply to -1. If one gradient is 3, a perpendicular gradient is -1/3.",
          ],
        },
        {
          title: "Circles",
          paragraphs: [
            "A circle with centre (a, b) and radius r has equation (x - a)^2 + (y - b)^2 = r^2. Every point on the circle is a distance r from the centre.",
            "To find the centre and radius from an equation, complete the square for x and for y, then read off a, b and r^2.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: coordinate geometry I",
      description: "Distance, midpoint, gradient, parallel and perpendicular lines, and circles.",
      questions: [
        {
          id: "cg1-1",
          prompt: "What is the distance between (0, 0) and (3, 4)?",
          options: ["7", "5", "12", "25"],
          correctIndex: 1,
          explanation: "sqrt(3^2 + 4^2) = sqrt(25) = 5.",
        },
        {
          id: "cg1-2",
          prompt: "What is the midpoint of (2, 6) and (8, -2)?",
          options: ["(5, 2)", "(6, 4)", "(3, 2)", "(5, 4)"],
          correctIndex: 0,
          explanation: "Average the x-values: (2 + 8) / 2 = 5. Average the y-values: (6 - 2) / 2 = 2.",
        },
        {
          id: "cg1-3",
          prompt: "What is the gradient of the line through (1, 2) and (4, 8)?",
          options: ["3", "2", "1/2", "6"],
          correctIndex: 1,
          explanation: "m = (8 - 2) / (4 - 1) = 6 / 3 = 2.",
        },
        {
          id: "cg1-4",
          prompt: "What is the gradient of a line perpendicular to y = 3x + 1?",
          options: ["3", "-3", "-1/3", "1/3"],
          correctIndex: 2,
          explanation: "The gradient of y = 3x + 1 is 3. A perpendicular gradient m satisfies 3 × m = -1, so m = -1/3.",
        },
        {
          id: "cg1-5",
          prompt: "Which is the equation of the circle with centre (2, -1) and radius 5?",
          options: [
            "(x - 2)^2 + (y + 1)^2 = 25",
            "(x + 2)^2 + (y - 1)^2 = 5",
            "x^2 + y^2 = 25",
            "(x - 2)^2 + (y + 1) = 25",
          ],
          correctIndex: 0,
          explanation: "The centre (a, b) = (2, -1) gives (x - 2)^2 + (y + 1)^2 = 5^2.",
        },
        {
          id: "cg1-6",
          prompt: "Two lines have equal gradients. What can you say about them?",
          options: ["They are perpendicular", "They are parallel", "They are the same length", "They meet at the origin"],
          correctIndex: 1,
          explanation: "Equal gradients mean the lines have the same slant, so they are parallel (or the same line).",
        },
      ],
    },
    flashcards: [
      { id: "cg1-f1", front: "What is the distance formula?", back: "sqrt((x2 - x1)^2 + (y2 - y1)^2)." },
      { id: "cg1-f2", front: "What is the midpoint formula?", back: "((x1 + x2) / 2, (y1 + y2) / 2)." },
      { id: "cg1-f3", front: "What is the gradient formula?", back: "m = (y2 - y1) / (x2 - x1)." },
      { id: "cg1-f4", front: "What is the point-gradient form of a line?", back: "y - y1 = m(x - x1)." },
      { id: "cg1-f5", front: "When are two lines parallel?", back: "When they have equal gradients." },
      { id: "cg1-f6", front: "When are two lines perpendicular?", back: "When the product of their gradients is -1." },
      { id: "cg1-f7", front: "What is the equation of a circle with centre (a, b) and radius r?", back: "(x - a)^2 + (y - b)^2 = r^2." },
      { id: "cg1-f8", front: "What does completing the square help you find for a circle?", back: "The centre and the radius, from the equation of the circle." },
    ],
  },
  {
    slug: "integration",
    title: "Integration: reversing differentiation",
    description:
      "The power rule for integration, standard integrals, definite integrals and areas under curves.",
    emoji: "📏",
    difficulty: "advanced",
    note: {
      title: "Integration",
      intro:
        "Integration is the reverse of differentiation. It finds a function from its gradient, and it finds areas under curves. In an exam you use the power rule, add a constant for indefinite integrals, and use limits for definite integrals.",
      sections: [
        {
          title: "The power rule and standard integrals",
          paragraphs: [
            "For n not equal to -1, the integral of x^n is x^(n+1) / (n+1) + C. Add 1 to the power, then divide by the new power. Always add the constant C for an indefinite integral.",
            "Standard results: the integral of 1/x is ln|x| + C, the integral of e^(kx) is e^(kx) / k + C, the integral of cos x is sin x + C, and the integral of sin x is -cos x + C.",
          ],
        },
        {
          title: "Definite integrals",
          paragraphs: [
            "The definite integral from a to b is F(b) - F(a), where F is the integral of the function. A definite integral has no constant C.",
            "Example: the integral of 4x from 0 to 2 is [2x^2] from 0 to 2 = 2(4) - 2(0) = 8.",
          ],
        },
        {
          title: "Area under a curve",
          paragraphs: [
            "If a curve is above the x-axis between a and b, the area between the curve and the axis is the definite integral from a to b.",
            "Example: the area under y = x^2 from 0 to 3 is [x^3 / 3] from 0 to 3 = 27/3 = 9. If part of the curve is below the x-axis, sketch first and work out each part separately.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: integration",
      description: "Standard integrals, definite integrals and areas.",
      questions: [
        {
          id: "in-1",
          prompt: "What is the integral of x^2 with respect to x?",
          options: ["2x", "x^3 / 3 + C", "x^3 + C", "x^2 / 2 + C"],
          correctIndex: 1,
          explanation: "Add 1 to the power to get 3, then divide by 3: x^3 / 3 + C.",
        },
        {
          id: "in-2",
          prompt: "Evaluate the integral of 4x from 0 to 2.",
          options: ["4", "8", "16", "2"],
          correctIndex: 1,
          explanation: "The integral is 2x^2. Then 2(2)^2 - 2(0)^2 = 8.",
        },
        {
          id: "in-3",
          prompt: "What is the integral of 1/x?",
          options: ["ln|x| + C", "1/x^2 + C", "x + C", "-1/x^2 + C"],
          correctIndex: 0,
          explanation: "This is a standard result, and the answer is a logarithm, not a power.",
        },
        {
          id: "in-4",
          prompt: "What is the integral of cos x?",
          options: ["-sin x + C", "sin x + C", "cos x + C", "-cos x + C"],
          correctIndex: 1,
          explanation: "Differentiating sin x gives cos x, so integrating cos x gives sin x + C.",
        },
        {
          id: "in-5",
          prompt: "What is the integral of e^(2x)?",
          options: ["e^(2x) / 2 + C", "2e^(2x) + C", "e^(2x) + C", "2e^x + C"],
          correctIndex: 0,
          explanation: "Divide by the coefficient of x: e^(2x) ÷ 2 + C.",
        },
        {
          id: "in-6",
          prompt: "What is the area under y = x^2 from x = 0 to x = 3?",
          options: ["3", "6", "9", "27"],
          correctIndex: 2,
          explanation: "The integral of x^2 is x^3 / 3. Then 27/3 - 0 = 9.",
        },
      ],
    },
    flashcards: [
      { id: "in-f1", front: "What is integration?", back: "The reverse of differentiation. It finds a function from its gradient, and it finds areas under curves." },
      { id: "in-f2", front: "What is the power rule for integration?", back: "The integral of x^n is x^(n+1) / (n+1) + C, for n not equal to -1." },
      { id: "in-f3", front: "What is the integral of 1/x?", back: "ln|x| + C." },
      { id: "in-f4", front: "What is the integral of e^(kx)?", back: "e^(kx) / k + C." },
      { id: "in-f5", front: "What is the integral of sin x?", back: "-cos x + C." },
      { id: "in-f6", front: "What is the integral of cos x?", back: "sin x + C." },
      { id: "in-f7", front: "What is the difference between definite and indefinite integrals?", back: "A definite integral has limits and gives a number. An indefinite integral has a constant C." },
      { id: "in-f8", front: "How do you find the area under a curve?", back: "Find the definite integral between the two limits, and treat any part below the x-axis with care." },
    ],
  },
  {
    slug: "differentiation",
    title: "Differentiation",
    description:
      "The power, chain, product and quotient rules, and finding stationary points.",
    emoji: "📈",
    difficulty: "intermediate",
    note: {
      title: "Differentiation",
      intro:
        "Differentiation finds the gradient of a curve at any point. It tells you where a function is increasing, decreasing or turning, and it is the basis for most optimisation questions.",
      sections: [
        {
          title: "Standard rules",
          paragraphs: [
            "The power rule: d/dx (x^n) = n x^(n-1). So d/dx (x^3) = 3x^2. Standard results include d/dx (e^x) = e^x and d/dx (ln x) = 1/x.",
            "The chain rule: for (3x + 1)^4, differentiate the outside, then multiply by the derivative of the inside. The answer is 4(3x + 1)^3 × 3 = 12(3x + 1)^3.",
          ],
        },
        {
          title: "Product and quotient",
          paragraphs: [
            "The product rule: d/dx (uv) = u dv/dx + v du/dx. For x sin x, this gives x cos x + sin x.",
            "The quotient rule: d/dx (u/v) = (v du/dx - u dv/dx) / v^2. Write out u and v first, then substitute.",
          ],
        },
        {
          title: "Stationary points",
          paragraphs: [
            "A stationary point is where dy/dx = 0. Solve dy/dx = 0 to find the x-values, then substitute back to find y.",
            "Example: y = x^2 - 4x has dy/dx = 2x - 4. Setting this to zero gives x = 2, and y = 4 - 8 = -4. The second derivative is 2, which is positive, so (2, -4) is a minimum.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: differentiation",
      description: "Standard rules, the chain and product rules, and stationary points.",
      questions: [
        {
          id: "df-1",
          prompt: "What is d/dx (x^3)?",
          options: ["x^2", "3x^2", "3x^3", "x^3 / 3"],
          correctIndex: 1,
          explanation: "Multiply by the power, then reduce the power by one: 3x^2.",
        },
        {
          id: "df-2",
          prompt: "What is d/dx (3x + 1)^4?",
          options: ["4(3x + 1)^3", "12(3x + 1)^3", "(3x + 1)^3", "12(3x + 1)^4"],
          correctIndex: 1,
          explanation: "The power rule gives 4(3x + 1)^3. The chain rule multiplies by 3, so the answer is 12(3x + 1)^3.",
        },
        {
          id: "df-3",
          prompt: "What is d/dx (e^x)?",
          options: ["x e^x", "e^x", "ln x", "1/x"],
          correctIndex: 1,
          explanation: "The derivative of e^x is e^x itself.",
        },
        {
          id: "df-4",
          prompt: "What is d/dx (ln x)?",
          options: ["1/x", "x", "ln x", "-1/x^2"],
          correctIndex: 0,
          explanation: "The derivative of ln x is 1/x for x > 0.",
        },
        {
          id: "df-5",
          prompt: "Where is the stationary point of y = x^2 - 4x?",
          options: ["x = 0", "x = 2", "x = 4", "x = -2"],
          correctIndex: 1,
          explanation: "dy/dx = 2x - 4. Setting dy/dx = 0 gives x = 2.",
        },
        {
          id: "df-6",
          prompt: "What is d/dx (x sin x) by the product rule?",
          options: ["x cos x", "sin x + x cos x", "cos x", "sin x cos x"],
          correctIndex: 1,
          explanation: "Let u = x and v = sin x. Then u dv/dx + v du/dx = x cos x + sin x.",
        },
      ],
    },
    flashcards: [
      { id: "df-f1", front: "What is the power rule for differentiation?", back: "d/dx (x^n) = n x^(n-1)." },
      { id: "df-f2", front: "What is d/dx (e^x)?", back: "e^x." },
      { id: "df-f3", front: "What is d/dx (ln x)?", back: "1/x, for x > 0." },
      { id: "df-f4", front: "What is the chain rule?", back: "Differentiate the outside function, then multiply by the derivative of the inside function." },
      { id: "df-f5", front: "What is the product rule?", back: "d/dx (uv) = u dv/dx + v du/dx." },
      { id: "df-f6", front: "What is the quotient rule?", back: "d/dx (u/v) = (v du/dx - u dv/dx) / v^2." },
      { id: "df-f7", front: "What is a stationary point?", back: "A point where dy/dx = 0, so the gradient of the curve is zero." },
      { id: "df-f8", front: "How do you tell a minimum from a maximum?", back: "Use the second derivative: positive means a minimum, negative means a maximum." },
    ],
  },
];
