import type { Topic } from "@/lib/types";

/** Jennifer's starting point, and the skills that sit under her projects: testing, design drawings, and data structures. */

export const jenniferStart: Topic = {
  slug: "start-here-cs",
  title: "Start here: your computer science journey",
  description:
    "How to learn programming and design well, how to get unstuck, and how each topic connects to the others.",
  emoji: "🧭",
  difficulty: "intro",
  note: {
    title: "Welcome to computer science",
    intro:
      "Computer science is about solving problems in small, precise steps. This page is your map: how to learn well, how to get unstuck, and how the topics connect. Getting stuck is normal. Every programmer does it, and working your way out is the skill you are building.",
    sections: [
      {
        title: "Think in small steps",
        paragraphs: [
          "Break a big problem into pieces you can test one at a time. A requirements list, a diagram, one small function and one test are four steps, not one giant leap.",
          "Read error messages slowly. They usually name the problem and point to where it happened. Find both before you change anything, so you know what you are fixing.",
        ],
      },
      {
        title: "How to learn well",
        paragraphs: [
          "Build things. Reading about how a sorting algorithm works is useful, but writing one and breaking it teaches you far more.",
          "Explain it out loud. Talk through what your code does, line by line, to a friend or to a rubber duck. The moment you cannot explain a step is the moment you have found a gap.",
          "Draw it. Diagrams for networks, classes and databases make ideas easier to see and easier to remember.",
          "Test often. A test that fails points you to the exact place to look.",
        ],
      },
      {
        title: "How the topics connect",
        paragraphs: [
          "Requirements say what to build. Data structures help the program run fast. Object-oriented design and UML diagrams shape the code. Testing proves it works. Databases store the data, and networks and security decide how it travels safely.",
          "A good order is to start with the requirements and web design you already have, then routing and object-oriented programming, then testing and UML, then databases, networks and security.",
        ],
      },
      {
        title: "Small wins to aim for",
        paragraphs: [
          "Get one test passing. Draw one correct class diagram. Write one database query that returns exactly the right rows. Each one is real progress, so notice it.",
        ],
      },
    ],
  },
  quiz: {
    title: "Quiz: your computer science journey",
    description: "Quick checks on how to tackle problems and learn from them.",
    questions: [
      {
        id: "jst-1",
        prompt: "What is a good way to tackle a big problem?",
        options: [
          "Write the whole program in one go",
          "Break it into small pieces and test each one",
          "Skip the planning",
          "Wait until someone else has solved it",
        ],
        correctIndex: 1,
        explanation: "Small pieces you can test one at a time are much easier to get right than one big leap.",
      },
      {
        id: "jst-2",
        prompt: "Before you change any code after an error, what should you do?",
        options: [
          "Change random lines until it works",
          "Read the message and find where and why it failed",
          "Delete the file and start again",
          "Ask for the answer straight away",
        ],
        correctIndex: 1,
        explanation: "Knowing what failed and where means your fix is aimed at the real problem.",
      },
      {
        id: "jst-3",
        prompt: "Why is it useful to draw a diagram?",
        options: [
          "It makes the code run faster",
          "It makes ideas easier to see and remember",
          "It replaces testing",
          "Every compiler needs one",
        ],
        correctIndex: 1,
        explanation: "A diagram shows the shape of the idea, which is easier to hold in your head than a list of words.",
      },
      {
        id: "jst-4",
        prompt: "What is a rubber duck used for in programming?",
        options: [
          "Testing the network",
          "Explaining your code step by step, to find the gap in your own understanding",
          "Compressing files",
          "Drawing UML diagrams",
        ],
        correctIndex: 1,
        explanation:
          "The 'rubber duck' method is a classic: explaining each line out loud shows you exactly where your thinking has a gap.",
      },
      {
        id: "jst-5",
        prompt: "Which of these is a good small win?",
        options: [
          "Get one test passing",
          "Build the whole system before testing anything",
          "Never run the code",
          "Memorise all the syntax before you start",
        ],
        correctIndex: 0,
        explanation: "Small, real steps build confidence and momentum.",
      },
    ],
  },
  flashcards: [
    { id: "jst-f1", front: "How do you tackle a big problem?", back: "Break it into small pieces, and test each piece." },
    { id: "jst-f2", front: "What do you do when a program fails?", back: "Read the error, find where and why it failed, then change one thing at a time." },
    { id: "jst-f3", front: "Why explain your code out loud?", back: "It shows you the gaps in your understanding, which is where the learning is." },
    { id: "jst-f4", front: "Why draw diagrams?", back: "They make networks, classes and databases easier to see and to remember." },
    { id: "jst-f5", front: "Why test often?", back: "A failing test points you straight at the problem." },
    { id: "jst-f6", front: "How do the topics connect?", back: "Requirements say what to build, data structures make it fast, OOP and UML shape it, testing proves it, and databases, networks and security store and move the data safely." },
    { id: "jst-f7", front: "What is a good small win?", back: "Getting one test to pass, or one query to return the right rows." },
    { id: "jst-f8", front: "Does getting stuck mean you are failing?", back: "No. Getting stuck is normal, and working your way out of it is the skill." },
  ],
};

export const jenniferMore: Topic[] = [
  {
    slug: "testing-your-code",
    title: "Testing: proving your code works",
    description:
      "Write tests for the normal, the edge and the wrong cases, so you can trust your code and change it safely.",
    emoji: "🧪",
    difficulty: "intermediate",
    note: {
      title: "Testing with unittest",
      intro:
        "A program that runs is not the same as a program that works. Tests prove behaviour. A good test is a safety net: it catches the mistake you make tomorrow, when you change the code today.",
      sections: [
        {
          title: "What a test does",
          paragraphs: [
            "A test runs one small part of your code with a known input, then checks the output against what you expect. In Python, the unittest module does this with assertions such as assertEqual, which checks that two values match.",
            "The routing project's tests check specific behaviours, such as finding new routes again after a link fails. Each test checks one thing, so when it fails you know exactly what broke.",
          ],
        },
        {
          title: "Normal, edge and wrong cases",
          paragraphs: [
            "Test the normal case first. Then test the edges: an empty list, zero, the largest allowed value, and the first and last item. Edge cases are where most bugs hide.",
            "Example from the library system: a DVD charges £1.00 a day, but its fee is capped at £20. A test should check that a DVD 25 days late is charged £20, not £25.",
            "Then test wrong input. Check that the code refuses it clearly, rather than crashing or quietly accepting it.",
          ],
        },
        {
          title: "Tests that stop wrong moves",
          paragraphs: [
            "Some tests check that the code stops you doing something wrong. The library tests prove that a base class cannot be created directly, and that an item's id cannot be changed from outside the class.",
          ],
        },
        {
          title: "Regression tests",
          paragraphs: [
            "When you find a bug, first write a test that fails because of it. Then fix the code until the test passes. That test stays in the project, so the bug cannot quietly come back. This is called a regression test.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: testing",
      description: "Choose good test cases, and say what each one proves.",
      questions: [
        {
          id: "te-1",
          prompt: "What is the purpose of a unit test?",
          options: [
            "To make the code look nicer",
            "To check that one small part of the code gives the expected output",
            "To compile the whole program",
            "To replace the documentation",
          ],
          correctIndex: 1,
          explanation: "A unit test focuses on one small piece, so a failure points to a specific place.",
        },
        {
          id: "te-2",
          prompt: "Which of these is an edge case for a list of items?",
          options: [
            "A list with one item, or an empty list",
            "A list with a typical number of items",
            "A list printed in colour",
            "A list saved to a file",
          ],
          correctIndex: 0,
          explanation: "Edge cases sit at the boundaries, such as an empty list or a list with a single item.",
        },
        {
          id: "te-3",
          prompt: "A DVD charges £1.00 a day with a £20 cap. What should a test expect for a DVD 25 days late?",
          options: ["£25.00", "£20.00", "£0.00", "£5.00"],
          correctIndex: 1,
          explanation: "25 days at £1.00 would be £25, but the fee is capped at £20.",
        },
        {
          id: "te-4",
          prompt: "Which unittest assertion checks that a result equals an expected value?",
          options: ["assertEqual", "printResult", "checkOnly", "assertFast"],
          correctIndex: 0,
          explanation: "assertEqual compares the actual result with the expected value, and fails if they differ.",
        },
        {
          id: "te-5",
          prompt: "What should a test for a wrong input check?",
          options: [
            "That the code stops and refuses the input clearly",
            "That the code always succeeds",
            "That the code prints in colour",
            "That a file is saved",
          ],
          correctIndex: 0,
          explanation: "Error cases matter as much as success cases. The code should refuse bad input in a clear way.",
        },
        {
          id: "te-6",
          prompt: "After you find a bug, what is the best practice?",
          options: [
            "Fix it and never test that case again",
            "Write a test that fails because of the bug, then fix the code",
            "Delete the test file",
            "Hope it does not happen again",
          ],
          correctIndex: 1,
          explanation: "A regression test stops the same bug from quietly returning later.",
        },
      ],
    },
    flashcards: [
      { id: "te-f1", front: "What is a unit test?", back: "A test of one small part of the code, with a known input and an expected output." },
      { id: "te-f2", front: "Which unittest assertion checks equality?", back: "assertEqual." },
      { id: "te-f3", front: "What is an edge case?", back: "An unusual but valid input at a boundary, such as an empty list, zero, or the largest allowed value." },
      { id: "te-f4", front: "What should a test for wrong input check?", back: "That the code refuses the input clearly, instead of crashing or accepting it." },
      { id: "te-f5", front: "What is a regression test?", back: "A test written for a bug, so that the bug cannot quietly come back." },
      { id: "te-f6", front: "Why test the £20 cap on a DVD fee?", back: "A very long delay is an edge case: it should still give the maximum fee, not more." },
      { id: "te-f7", front: "What does a test like test_base_class_cannot_be_instantiated prove?", back: "That an abstract class cannot be created directly." },
      { id: "te-f8", front: "Why are tests valuable when you change code?", back: "They catch mistakes you make while changing the code." },
    ],
  },
  {
    slug: "uml-class-diagrams",
    title: "UML class diagrams: drawing your design",
    description:
      "Draw classes, attributes, methods and relationships, so you can plan code on paper before you write it.",
    emoji: "🧱",
    difficulty: "intermediate",
    note: {
      title: "UML class diagrams",
      intro:
        "UML (the Unified Modeling Language) is a standard way to draw a software design. A class diagram shows the classes in a system, their attributes and methods, and how they relate. It is the picture you draw before the code, and it is the same design as the library system, drawn on paper.",
      sections: [
        {
          title: "The class box",
          paragraphs: [
            "A class is drawn as a box with three compartments: the name at the top, the attributes in the middle, and the methods at the bottom. For example, Book has attributes such as item_id and title, and methods such as check_in and late_fee.",
            "Visibility markers show who can use each part. A minus sign (-) means private, a plus sign (+) means public, and a hash (#) means protected. An abstract class has its name written in italics.",
          ],
        },
        {
          title: "Inheritance",
          paragraphs: [
            "Inheritance is drawn as a solid line with a hollow triangle pointing to the parent class. Book, DVD and ReferenceBook each point to LibraryItem, and StaffMember points to Member.",
          ],
        },
        {
          title: "Associations, multiplicity and composition",
          paragraphs: [
            "An association is a plain line between two classes that work together. Multiplicity numbers show how many: 1 means exactly one, 0..* means zero or more, and 1..* means one or more.",
            "Composition means the parts cannot exist without the whole. It is drawn with a filled diamond at the owning end. An order owns its order lines: an order line cannot exist without its order.",
          ],
        },
        {
          title: "Draw before you code",
          paragraphs: [
            "Draw the diagram first, then check it against the requirements. Each 'shall' in the requirements should map to a class, a method or a relationship. Moving a box on paper costs far less than changing code that is already written.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: UML class diagrams",
      description: "Read and draw the common UML symbols.",
      questions: [
        {
          id: "um-1",
          prompt: "In a class box, what does the bottom compartment list?",
          options: ["The methods", "The file name", "The tests", "The colours"],
          correctIndex: 0,
          explanation: "The name is at the top, the attributes are in the middle, and the methods are at the bottom.",
        },
        {
          id: "um-2",
          prompt: "Which symbol means private in a UML class diagram?",
          options: ["+", "-", "#", "*"],
          correctIndex: 1,
          explanation: "A minus sign means private. A plus sign means public, and a hash means protected.",
        },
        {
          id: "um-3",
          prompt: "How is inheritance shown?",
          options: [
            "A dashed line with an arrow to the child",
            "A solid line with a hollow triangle pointing to the parent",
            "A filled diamond",
            "A line with no ends",
          ],
          correctIndex: 1,
          explanation: "The triangle points to the parent class, because the child inherits from it.",
        },
        {
          id: "um-4",
          prompt: "What does the multiplicity 0..* mean?",
          options: ["Exactly one", "Zero or more", "One or more", "Never"],
          correctIndex: 1,
          explanation: "0..* means zero or more. 1..* means one or more.",
        },
        {
          id: "um-5",
          prompt: "How is an abstract class usually shown?",
          options: [
            "Its name in italics",
            "Its name in red",
            "It has no box at all",
            "Its name is removed from the diagram",
          ],
          correctIndex: 0,
          explanation: "Italics show that the class is abstract, so it cannot be created directly.",
        },
        {
          id: "um-6",
          prompt: "Which relationship means the parts cannot exist without the whole?",
          options: ["Inheritance", "Composition (a filled diamond)", "Multiplicity", "Visibility"],
          correctIndex: 1,
          explanation: "Composition is the strongest whole-part link: the parts depend on the whole.",
        },
      ],
    },
    flashcards: [
      { id: "um-f1", front: "What is UML?", back: "Unified Modeling Language: a standard way to draw a software design." },
      { id: "um-f2", front: "What are the three compartments of a class box?", back: "The name, the attributes, and the methods." },
      { id: "um-f3", front: "What does + mean in UML?", back: "Public." },
      { id: "um-f4", front: "What does - mean in UML?", back: "Private." },
      { id: "um-f5", front: "What does # mean in UML?", back: "Protected." },
      { id: "um-f6", front: "How is inheritance drawn?", back: "A solid line with a hollow triangle pointing to the parent class." },
      { id: "um-f7", front: "What does 1..* mean?", back: "One or more." },
      { id: "um-f8", front: "What is composition?", back: "A whole-part relationship where the parts cannot exist without the whole. Drawn with a filled diamond." },
    ],
  },
  {
    slug: "data-structures",
    title: "Data structures: stacks, queues and heaps",
    description:
      "The containers that keep programs tidy and fast, including the heap that powers Dijkstra's shortest-path algorithm.",
    emoji: "🗂️",
    difficulty: "intermediate",
    note: {
      title: "Data structures",
      intro:
        "A data structure is a way of organising data so the operations you need are fast and simple. Choosing the right one is often the difference between a program that works and one that works well.",
      sections: [
        {
          title: "Stacks: last in, first out",
          paragraphs: [
            "A stack adds and removes items at the top, so the last item in is the first one out. The undo history in an app works like this, and so does the call stack of a running program. In Python, a list works as a stack: append() pushes an item on top and pop() takes the top item off.",
          ],
        },
        {
          title: "Queues: first in, first out",
          paragraphs: [
            "A queue serves items in the order they arrive, like a line at a printer. In Python, use collections.deque: append() adds to the back and popleft() removes from the front. A plain list can also be used, but taking items from the front of a long list is slow.",
          ],
        },
        {
          title: "Heaps and priority queues",
          paragraphs: [
            "A priority queue always gives back the most important item next. A heap does this efficiently. In Python, the heapq module keeps the smallest item at the front: heappush adds an item, and heappop removes the smallest.",
            "The routing simulator's Dijkstra algorithm uses exactly this. Each step pops the router with the smallest distance so far, which is why the algorithm always settles the closest router first.",
          ],
        },
        {
          title: "Graphs: the shape of a network",
          paragraphs: [
            "A graph is a set of nodes (things) joined by edges (connections). A network of routers is a graph: each router is a node, and each link is an edge with a cost. Dijkstra's algorithm and distance-vector routing both work on this graph.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: data structures",
      description: "Pick the right structure for the job.",
      questions: [
        {
          id: "dst-1",
          prompt: "Which order does a stack use?",
          options: ["First in, first out", "Last in, first out", "Smallest first", "Random"],
          correctIndex: 1,
          explanation: "A stack puts the newest item on top, so it is the first one taken off.",
        },
        {
          id: "dst-2",
          prompt: "Which structure suits a line of jobs waiting for a printer?",
          options: ["A stack", "A queue (first in, first out)", "A graph", "A heap"],
          correctIndex: 1,
          explanation: "Jobs are served in the order they arrive, which is a queue.",
        },
        {
          id: "dst-3",
          prompt: "What does heappop return in Python's heapq module?",
          options: ["The largest item", "The smallest item", "A random item", "The last item added"],
          correctIndex: 1,
          explanation: "A heap keeps the smallest item at the front, so heappop removes the smallest.",
        },
        {
          id: "dst-4",
          prompt: "Why does Dijkstra's algorithm use a heap?",
          options: [
            "To store the packets",
            "To always pick the router with the smallest distance next",
            "To encrypt the routing table",
            "To count the TTL",
          ],
          correctIndex: 1,
          explanation: "Picking the closest unfinished router each time is what makes the algorithm work.",
        },
        {
          id: "dst-5",
          prompt: "In a network modelled as a graph, what is a link?",
          options: ["A node", "An edge, with a cost", "A stack", "A TTL"],
          correctIndex: 1,
          explanation: "Routers are nodes, and the links between them are edges with costs.",
        },
        {
          id: "dst-6",
          prompt: "Which Python tool is good for taking items from the front of a queue?",
          options: ["A string", "A dictionary of keys", "collections.deque with popleft()", "A tuple"],
          correctIndex: 2,
          explanation: "deque is designed for adding and removing at both ends, so popleft() is fast.",
        },
      ],
    },
    flashcards: [
      { id: "dst-f1", front: "What order does a stack use?", back: "Last in, first out (LIFO)." },
      { id: "dst-f2", front: "Give an everyday example of a stack.", back: "The undo history in an app, or a pile of plates." },
      { id: "dst-f3", front: "What order does a queue use?", back: "First in, first out (FIFO)." },
      { id: "dst-f4", front: "What is a priority queue?", back: "A queue that always gives back the most important item next." },
      { id: "dst-f5", front: "What does heapq.heappop return?", back: "The smallest item." },
      { id: "dst-f6", front: "Why does Dijkstra use a heap?", back: "So it can always pick the closest unfinished router next." },
      { id: "dst-f7", front: "In a network graph, what are the nodes and edges?", back: "Routers are nodes. Links are edges, and each has a cost." },
      { id: "dst-f8", front: "Which Python type works well as a queue?", back: "collections.deque, using append() and popleft()." },
    ],
  },
];
