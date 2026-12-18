import type { Topic } from "@/lib/types";

/** Jennifer's worked practice for computer science: tracing Python code, and reading classes and UML. */
export const jenniferWorked: Topic[] = [
  {
    slug: "worked-tracing-python",
    title: "Worked practice: tracing Python code",
    description: "Predict what a short program prints by tracing each line, with lists, dictionaries and loops.",
    emoji: "🔍",
    difficulty: "intermediate",
    note: {
      title: "Worked practice: tracing Python code",
      intro:
        "Many exam questions show a short program and ask what it prints. Trace it line by line, keeping a note of each variable's value, and you will get it right.",
      sections: [
        {
          title: "Trace with a table",
          paragraphs: [
            "Write each variable's value after every line. For a loop, write one row per pass. Most mistakes happen because a value changed on an earlier pass and was not carried forward.",
            "Read the code once to see its shape, then trace it slowly. Speed comes after accuracy.",
          ],
        },
        {
          title: "Lists, dictionaries and loops",
          paragraphs: [
            "A list keeps its order and is indexed from 0, so the second item is at index 1. A dictionary stores key and value pairs, and you look up a value by its key.",
            "In a for loop, the loop variable takes each item in turn. break stops the loop at once, and len() tells you how many items a list or dictionary holds.",
          ],
        },
        {
          title: "A worked trace",
          paragraphs: [
            "Take total = 0, then for n in [3, 5, 2]: total = total + n. The trace shows total becoming 3, then 8, then 10. After the loop, total is 10.",
            "Each row of your table should be one step. If you can fill the table in, you can predict the output.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: tracing Python",
      description: "Loops, lists, dictionaries, break and conditions.",
      questions: [
        {
          id: "jw-tp-1",
          prompt: "total = 0, then for n in [3, 5, 2]: total = total + n. What is total after the loop?",
          options: ["10", "3", "8", "5"],
          correctIndex: 0,
          explanation: "The values go 0 → 3 → 8 → 10. Each pass adds the next item to the running total.",
        },
        {
          id: "jw-tp-2",
          prompt: "words = ['a', 'b', 'c'] and then print(words[1]). What is printed?",
          options: ["a", "b", "c", "1"],
          correctIndex: 1,
          explanation: "Lists are indexed from 0, so index 1 is the second item, 'b'.",
        },
        {
          id: "jw-tp-3",
          prompt: "d = {'x': 4}, then d['y'] = 7, then print(len(d)). What is printed?",
          options: ["1", "2", "4", "7"],
          correctIndex: 1,
          explanation: "Adding the key 'y' gives two keys, so len(d) is 2. The values 4 and 7 are not counted.",
        },
        {
          id: "jw-tp-4",
          prompt: "for i in range(5): if i == 3: break, otherwise print(i). What is the last number printed?",
          options: ["5", "4", "3", "2"],
          correctIndex: 3,
          explanation: "The loop prints 0, 1 and 2. When i is 3, break stops the loop, so the last printed value is 2.",
        },
        {
          id: "jw-tp-5",
          prompt: "x = 10, then if x > 5: print('big') else: print('small'). What is printed?",
          options: ["big", "small", "10", "nothing"],
          correctIndex: 0,
          explanation: "10 > 5 is True, so the if branch runs and prints 'big'.",
        },
      ],
    },
    flashcards: [
      { id: "jw-tp-f1", front: "What does 'indexed from 0' mean?", back: "The first item of a list is at position 0, so the second is at position 1." },
      { id: "jw-tp-f2", front: "What is a dictionary?", back: "A collection of key and value pairs, looked up by key." },
      { id: "jw-tp-f3", front: "What does break do?", back: "Stops the loop immediately." },
      { id: "jw-tp-f4", front: "What does len() return?", back: "The number of items in a list, dictionary or string." },
      { id: "jw-tp-f5", front: "What is a trace table?", back: "A table of variable values, updated line by line as the code runs." },
      { id: "jw-tp-f6", front: "What does range(5) produce?", back: "The numbers 0, 1, 2, 3 and 4." },
    ],
  },
  {
    slug: "worked-oop-classes-and-uml",
    title: "Worked practice: classes, inheritance and UML",
    description: "Predict what methods return with inheritance and overriding, and read a UML class diagram.",
    emoji: "🛠️",
    difficulty: "intermediate",
    note: {
      title: "Worked practice: classes, inheritance and UML",
      intro:
        "OOP questions usually ask you to read a class, predict what a method returns, or draw the relationship between classes. The steps below give you a method for each.",
      sections: [
        {
          title: "Reading a class",
          paragraphs: [
            "A class is the blueprint, and an object is an instance made from it. __init__ runs when an object is created and sets up its attributes. self refers to the object the method is called on.",
            "For each method call, first find the class of the object, then find which version of the method that class has.",
          ],
        },
        {
          title: "Inheritance and overriding",
          paragraphs: [
            "A subclass inherits attributes and methods from its parent class. If it defines a method with the same name, its version overrides the parent's version.",
            "super() calls the parent class's version of a method, which is useful when the subclass only needs to add to it.",
          ],
        },
        {
          title: "UML class diagrams",
          paragraphs: [
            "In a class diagram, the top box is the class name, the middle lists attributes and the bottom lists methods.",
            "Inheritance is drawn as a line with a hollow triangle at the parent class, with the subclass at the other end.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: classes, inheritance and UML",
      description: "Attributes, overriding, super() and inheritance diagrams.",
      questions: [
        {
          id: "jw-oop-1",
          prompt: "class Dog: def __init__(self, name): self.name = name. Which attribute does __init__ set?",
          options: ["name", "Dog", "self", "__init__"],
          correctIndex: 0,
          explanation: "self.name stores the value passed in as the attribute called name.",
        },
        {
          id: "jw-oop-2",
          prompt: "Animal has speak() returning 'sound'. Cat(Animal) has its own speak() returning 'meow'. What does Cat().speak() return?",
          options: ["'sound'", "'meow'", "'Cat'", "An error"],
          correctIndex: 1,
          explanation: "Cat overrides speak, so Cat's own version runs and returns 'meow'.",
        },
        {
          id: "jw-oop-3",
          prompt: "What does super() do inside a subclass method?",
          options: [
            "Calls the parent class's version of the method",
            "Deletes the parent class",
            "Creates a new object",
            "Stops inheritance",
          ],
          correctIndex: 0,
          explanation: "super() lets the subclass reuse the parent's version of a method.",
        },
        {
          id: "jw-oop-4",
          prompt: "In a UML class diagram, what does the middle section list?",
          options: ["Attributes", "Methods", "The class name", "Parent classes"],
          correctIndex: 0,
          explanation: "The top shows the name, the middle shows attributes, and the bottom shows methods.",
        },
        {
          id: "jw-oop-5",
          prompt: "Which UML arrow shows that Cat inherits from Animal?",
          options: [
            "A line with a hollow triangle pointing at Animal, from Cat",
            "An arrow from Animal to Cat",
            "A double-headed line",
            "A dashed line with no head",
          ],
          correctIndex: 0,
          explanation: "Inheritance is drawn as a line with a hollow triangle at the parent class.",
        },
      ],
    },
    flashcards: [
      { id: "jw-oop-f1", front: "What is a class?", back: "A blueprint that defines attributes and methods for objects." },
      { id: "jw-oop-f2", front: "What is an object?", back: "An instance created from a class." },
      { id: "jw-oop-f3", front: "What does __init__ do?", back: "Runs when an object is created and sets up its attributes." },
      { id: "jw-oop-f4", front: "What does self refer to?", back: "The object the method is being called on." },
      { id: "jw-oop-f5", front: "What is method overriding?", back: "A subclass providing its own version of a method the parent already has." },
      { id: "jw-oop-f6", front: "What does super() do?", back: "Calls the parent class's version of a method." },
    ],
  },
];
