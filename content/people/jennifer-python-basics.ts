import type { Topic } from "@/lib/types";

/** Jennifer's first Python lessons: output, variables, input, f-strings and decisions. Based on the Python Week 1 and Week 2 guides. */
export const jenniferPythonBasics: Topic[] = [
  {
    slug: "python-first-programs",
    title: "Your first Python programs",
    description:
      "Print output, store values in variables, read input from the user and format text with f-strings.",
    emoji: "🐍",
    difficulty: "intro",
    note: {
      title: "Your first Python programs",
      intro:
        "Python reads your code one line at a time, from top to bottom. This topic covers the four building blocks you will use in almost every program: output, variables, input and f-strings. Type every line yourself. Your fingers learn the quotes and brackets faster than your eyes do.",
      sections: [
        {
          title: "Showing output with print()",
          paragraphs: [
            "print() shows text or numbers on the screen. Text is called a string, and it needs quotes at both ends. Single or double quotes both work, as long as they match. print('Hello, Python!') is correct. Numbers need no quotes, so print(2026) shows 2026.",
            "Python can do sums inside print(). print(10 + 5) shows 15. Before you run a line, guess what it will show. Guessing and then checking is one of the fastest ways to learn.",
          ],
        },
        {
          title: "Variables and data types",
          paragraphs: [
            "A variable is a labelled box that holds a value, so you can reuse it or change it later. You create one with a single equals sign: total = 13.5 puts 13.5 into a box called total. A single equals sign stores a value. Comparing values uses a different symbol, which you will meet in the decisions topic.",
            "Python works out the type for you. Text is str, whole numbers are int, and numbers with a decimal point are float. In item = 'Coffee', quantity = 3 and price = 4.5, the three values are a str, an int and a float.",
            "Names use snake_case: lowercase words joined by underscores, such as total_bill. A name cannot contain spaces and cannot start with a number. total bill and 2nd_price are both invalid.",
          ],
        },
        {
          title: "Getting input from the user",
          paragraphs: [
            "input() pauses the program, shows a prompt, and waits for the user to type something and press Enter. Its answer is always text, even when the user types 25. To do sums with it, convert it first: int() for whole numbers and float() for decimals.",
            "Example: age = int(input('How old are you? ')) reads the answer and turns it into a whole number, so age + 1 works. Forgetting the conversion is the most common beginner error. Python then raises a TypeError, because it cannot add a number to text.",
          ],
        },
        {
          title: "Clean output with f-strings",
          paragraphs: [
            "An f-string lets you put variables straight into text. Put the letter f just before the opening quote, and wrap each variable name in curly braces. With name = 'Amina' and total = 13.5, print(f'Hi {name}, your total is £{total:.2f}.') shows: Hi Amina, your total is £13.50.",
            ":.2f means two decimal places, so 13.5 becomes 13.50. Add a comma as well, with {total:,.2f}, and 120000 becomes 120,000.00. Numbers in money are much easier to read this way.",
          ],
        },
        {
          title: "When something breaks",
          paragraphs: [
            "Read the last line of an error message first. It names the error type, such as SyntaxError or TypeError, and points to the line where Python got stuck. Treat errors as clues, not failures. Run the file after every two or three lines, so that when something breaks you know exactly which lines to check.",
          ],
        },
        {
          title: "Try this: the Bill and Tip Splitter",
          paragraphs: [
            "Ask for the bill, the tip percentage and the number of people sharing. Work out the tip as bill * tip_percent / 100, the total as bill + tip, and each share as total / people. Print each result with two decimal places.",
            "Check your answer with a bill of 120, a tip of 15 and 4 people. The tip is 18.00, the total is 138.00, and each person pays 34.50. Once that works, add a tax line as a bonus.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: your first programs",
      description: "Output, data types, valid names, input and f-strings.",
      questions: [
        {
          id: "pf-1",
          prompt: "Which line correctly prints the words Hello, Python!?",
          options: [
            "print(Hello, Python!)",
            "print('Hello, Python!')",
            "print['Hello, Python!']",
            "echo 'Hello, Python!'",
          ],
          correctIndex: 1,
          explanation: "Text needs matching quotes at both ends, and print() is the function that shows it.",
        },
        {
          id: "pf-2",
          prompt: "What type is the value 4.5?",
          options: ["str", "int", "float", "bool"],
          correctIndex: 2,
          explanation: "A number with a decimal point is a float.",
        },
        {
          id: "pf-3",
          prompt: "Which variable name is valid?",
          options: ["2nd_price", "total bill", "total_bill", "total-bill"],
          correctIndex: 2,
          explanation: "Names use snake_case with no spaces and no leading digit. total-bill would be read as a subtraction.",
        },
        {
          id: "pf-4",
          prompt: "What type does input() always return?",
          options: ["int", "float", "str", "bool"],
          correctIndex: 2,
          explanation: "input() always returns text, even when the user types a number. Convert it with int() or float() when you need a number.",
        },
        {
          id: "pf-5",
          prompt: "What does print(f'Total: {13.5:.2f}') show?",
          options: ["Total: 13.5", "Total: 13.50", "Total: 13.5 .2f", "Total: 14"],
          correctIndex: 1,
          explanation: ":.2f formats the number to two decimal places.",
        },
        {
          id: "pf-6",
          prompt: "The user types 25 at age = input('Age? '), and then the program runs print(age + 1). What happens?",
          options: [
            "It prints 26",
            "It raises a TypeError, because age is text",
            "It prints 251",
            "Python converts 25 to a number automatically",
          ],
          correctIndex: 1,
          explanation: "age is text, so adding 1 fails. Convert with age = int(input('Age? ')) first.",
        },
      ],
    },
    flashcards: [
      { id: "pf-f1", front: "What does print() do?", back: "It shows text or numbers on the screen." },
      { id: "pf-f2", front: "What is a string?", back: "Text inside matching single or double quotes, such as 'Hello'." },
      { id: "pf-f3", front: "What is a variable?", back: "A labelled box that holds a value, so you can reuse or change it later." },
      { id: "pf-f4", front: "What are str, int and float?", back: "str is text, int is a whole number, and float is a number with a decimal point." },
      { id: "pf-f5", front: "What is snake_case?", back: "Lowercase words joined by underscores, such as total_bill." },
      { id: "pf-f6", front: "What does input() return?", back: "Always a string, even if the user typed a number." },
      { id: "pf-f7", front: "How do you turn input into a whole number?", back: "Wrap it in int(), such as int(input('Age? '))." },
      { id: "pf-f8", front: "What does {price:.2f} do in an f-string?", back: "Shows the value with exactly two decimal places." },
    ],
  },
  {
    slug: "python-decisions",
    title: "Decisions: if, elif and else",
    description:
      "Comparisons, True and False, combining conditions, and cleaning up text answers with strip() and lower().",
    emoji: "🔀",
    difficulty: "intro",
    note: {
      title: "Making decisions in Python",
      intro:
        "A program that always does the same thing is not much use. Decisions let a program choose a path depending on what the user typed. Everything here rests on one idea: a condition is either True or False.",
      sections: [
        {
          title: "True, False and comparisons",
          paragraphs: [
            "A Boolean (bool) has only two values, True or False, and Python writes them with capital letters. You get a Boolean whenever you compare two values: == (equal to), != (not equal to), > and < (greater or less than), and >= and <= (greater or equal, less or equal).",
            "Watch the difference between = and ==. One equals sign stores a value, as in age = 20. Two equals signs compare, as in age == 20. Mixing them up is one of the most common beginner bugs.",
          ],
        },
        {
          title: "if, elif and else",
          paragraphs: [
            "An if block runs only when its condition is True. End the condition line with a colon, and indent the code under it by 4 spaces. elif checks another condition when the ones before it were False, and else catches everything that is left.",
            "Example: after score = int(input('Enter your exam score (0-100): ')), write if score >= 80 and print a distinction message, then elif score >= 50 for a pass message, then else for a try-again message.",
            "The order matters. Python runs the first branch whose condition is True and skips the rest. If you test score >= 50 before score >= 80, then a score of 85 would stop at the pass message.",
          ],
        },
        {
          title: "Combining conditions",
          paragraphs: [
            "and is True only when both sides are True. or is True when at least one side is True. not flips the answer. In if age >= 18 and has_ticket:, the code under the if runs only for an adult who has a ticket.",
          ],
        },
        {
          title: "Cleaning up text answers",
          paragraphs: [
            "Users type extra spaces and random capitals. Chain .strip() (which removes spaces at the start and end) with .lower() (which makes everything lower case), so that the comparison does not break. answer = input('Capital of Tanzania? ').strip().lower() followed by if answer == 'dodoma': accepts ' Dodoma ' just as happily as 'dodoma'.",
          ],
        },
        {
          title: "Try this: a five-question quiz",
          paragraphs: [
            "Ask five questions, clean each answer with strip and lower, and add one to the score for each correct answer. At the end, give a rating: 5 is perfect, 3 or 4 is great, and 0 to 2 means keep practising.",
            "Bonus: accept either the letter or the full word as an answer, using or inside the condition.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: decisions",
      description: "Booleans, comparisons, if statements and clean text input.",
      questions: [
        {
          id: "pd-1",
          prompt: "What does 5 == 5 evaluate to?",
          options: ["5", "True", "False", "An error"],
          correctIndex: 1,
          explanation: "== compares two values and gives a Boolean. Here the two values are equal, so the answer is True.",
        },
        {
          id: "pd-2",
          prompt: "Which statement stores 20 in the variable age?",
          options: ["age == 20", "age = 20", "20 = age", "age => 20"],
          correctIndex: 1,
          explanation: "A single equals sign stores a value. Double equals compares, and => is not a Python comparison.",
        },
        {
          id: "pd-3",
          prompt: "Which line correctly starts an if block?",
          options: ["if score >= 80", "if score >= 80:", "if (score >= 80) then", "if score => 80:"],
          correctIndex: 1,
          explanation: "Every if, elif and else line ends with a colon, and the code under it is indented.",
        },
        {
          id: "pd-4",
          prompt: "With age = 22 and has_ticket = True, which branch of if age >= 18 and has_ticket runs?",
          options: ["The if branch", "The else branch", "Neither, Python raises an error", "Both branches run"],
          correctIndex: 0,
          explanation: "Both conditions are True, so the and is True and the if branch runs.",
        },
        {
          id: "pd-5",
          prompt: "Why use .strip().lower() on a user's answer?",
          options: [
            "It makes the answer longer",
            "It ignores extra spaces and capital letters, so ' Dodoma ' still matches 'dodoma'",
            "It converts the answer into a number",
            "It saves the answer to a file",
          ],
          correctIndex: 1,
          explanation: "Cleaning the text stops a correct answer being marked wrong because of spacing or capitals.",
        },
        {
          id: "pd-6",
          prompt: "What is wrong with the line if x = 5:?",
          options: [
            "Nothing, it is fine",
            "It must use == to compare, because = stores a value and cannot be used as a test",
            "It needs int() around 5",
            "It only needs an indent",
          ],
          correctIndex: 1,
          explanation: "An if test needs a comparison. x = 5 tries to store a value inside the condition, which is a SyntaxError.",
        },
      ],
    },
    flashcards: [
      { id: "pd-f1", front: "What are the two Boolean values?", back: "True and False, with capital letters." },
      { id: "pd-f2", front: "What does == do?", back: "Compares two values and gives True or False." },
      { id: "pd-f3", front: "What does = do?", back: "Stores a value in a variable." },
      { id: "pd-f4", front: "What does elif do?", back: "Checks another condition when the earlier conditions were False." },
      { id: "pd-f5", front: "When is an and expression True?", back: "Only when both sides are True." },
      { id: "pd-f6", front: "When is an or expression True?", back: "When at least one side is True." },
      { id: "pd-f7", front: "What does not do?", back: "Flips True to False and False to True." },
      { id: "pd-f8", front: "What does strip() remove?", back: "Spaces at the start and end of the text." },
    ],
  },
];
