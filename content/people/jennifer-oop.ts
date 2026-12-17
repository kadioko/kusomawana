import type { Topic } from "@/lib/types";

/** Jennifer's object-oriented programming topics: classes and objects, the four pillars, class hierarchies, and the library system practice. Based on the OOP lecture slides and the Python OOP application notes. */
export const jenniferOop: Topic[] = [
  {
    slug: "classes-and-objects",
    title: "Classes, objects, attributes and methods",
    description:
      "The vocabulary of Python OOP: classes, objects, instance and class attributes, methods, __init__ and self.",
    emoji: "🤖",
    difficulty: "intro",
    note: {
      title: "Classes, objects, attributes and methods",
      intro:
        "Object-oriented programming (OOP) groups data together with the code that works on it. Before you build anything big, you need four words: class, object, attribute and method. This topic explains them with a small Robot and a small Dog.",
      sections: [
        {
          title: "Almost everything is an object",
          paragraphs: [
            "In Python, integers, strings and even functions are all objects. That is why 'hello'.upper() works: the string 'hello' is an object, and upper() is a method it has. Knowing this makes the rest of OOP feel familiar, because you have been using objects all along.",
          ],
        },
        {
          title: "Class and object",
          paragraphs: [
            "A class is a blueprint for objects. It says what data each object holds and what each object can do, but it holds no data of its own until you make an object. Think of the plan of a house, and the house built from it.",
            "class Robot: is the blueprint. my_bot = Robot() makes one object, and your_bot = Robot() makes another. They are separate objects made from the same class, and each one can hold its own data.",
          ],
        },
        {
          title: "Attributes: the state of an object",
          paragraphs: [
            "Attributes are variables stored inside an object. They describe its state. An instance attribute belongs to one object, such as a dog's name. A class attribute is shared by every object of the class, such as a species that is written once in the class body and is the same for all dogs.",
          ],
        },
        {
          title: "__init__ and self",
          paragraphs: [
            "__init__ is the constructor. Python runs it automatically when you create an object, so it is the place to set starting values. For a Dog class with name and age, __init__ sets self.name = name and self.age = age, and then buddy = Dog('Buddy', 4) followed by print(buddy.name) shows Buddy.",
            "self is the object being created or used. It must be the first parameter of every instance method. Python fills it in for you, so when you write buddy.bark(), the method receives buddy as self. Inside a method, self.name reads or sets this object's name.",
          ],
        },
        {
          title: "Methods and control flow",
          paragraphs: [
            "A method is a function defined inside a class. It describes what the object can do, and it often reads or changes the object's attributes. def bark(self): return 'Woof!' lets every dog bark, and buddy.bark() calls it.",
            "Methods can use if, for and while, and what they do can depend on the object's current state. A traffic light object with a state of Red says Stop! from its check_status method, while a Yellow one says Prepare to stop.",
          ],
        },
        {
          title: "Try this: two dogs",
          paragraphs: [
            "Create a Dog class with name and age, a class attribute species that is the same for every dog, and a bark method. Make two dogs with different names, then print each name and what it says when it barks.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: classes and objects",
      description: "Classes, objects, attributes, __init__, self and methods.",
      questions: [
        {
          id: "co-1",
          prompt: "What is the relationship between a class and an object?",
          options: [
            "An object is a blueprint for classes",
            "A class is a blueprint, and an object is one instance made from it",
            "They are the same thing",
            "A class is only a function",
          ],
          correctIndex: 1,
          explanation: "The class describes the object. Each object made from it is an instance with its own data.",
        },
        {
          id: "co-2",
          prompt: "What does __init__ do?",
          options: [
            "Runs when you delete an object",
            "Runs automatically when you create an object, and sets its starting attributes",
            "Gives the file its name",
            "Returns the name of the class",
          ],
          correctIndex: 1,
          explanation: "__init__ is the constructor. Python calls it for you when an object is created.",
        },
        {
          id: "co-3",
          prompt: "In def bark(self):, what is self?",
          options: [
            "A keyword meaning no value",
            "The object the method is working on",
            "A list of all the dogs",
            "The name of the class",
          ],
          correctIndex: 1,
          explanation: "self refers to the object that the method was called on. Python passes it in automatically.",
        },
        {
          id: "co-4",
          prompt: "Which of these is an instance attribute?",
          options: [
            "species = 'canine' written in the class body, shared by all dogs",
            "self.name set inside __init__, unique to each dog",
            "def bark(self)",
            "The class name Dog",
          ],
          correctIndex: 1,
          explanation: "self.name belongs to one object. The species value is a class attribute, shared by all dogs.",
        },
        {
          id: "co-5",
          prompt: "What is a method?",
          options: [
            "A variable stored inside an object",
            "A function defined inside a class that describes what an object can do",
            "A special kind of list",
            "An error message",
          ],
          correctIndex: 1,
          explanation: "Methods are the actions an object can perform, and they are written inside the class.",
        },
        {
          id: "co-6",
          prompt: "Which statement about Python is true?",
          options: [
            "Integers and strings are not objects",
            "Even functions are objects",
            "Only classes can have methods",
            "self must be spelled this",
          ],
          correctIndex: 1,
          explanation: "Python treats everything as an object, including integers, strings and functions. self is a convention, not a keyword.",
        },
      ],
    },
    flashcards: [
      { id: "co-f1", front: "What is a class?", back: "A blueprint for creating objects. It defines their attributes and methods." },
      { id: "co-f2", front: "What is an object?", back: "One specific instance made from a class, such as buddy = Dog('Buddy', 4)." },
      { id: "co-f3", front: "What is an attribute?", back: "A variable stored inside an object that describes its state." },
      { id: "co-f4", front: "Instance attribute or class attribute?", back: "Instance attributes are unique to each object. Class attributes are shared by every object of the class." },
      { id: "co-f5", front: "What is a method?", back: "A function defined inside a class that describes what an object can do." },
      { id: "co-f6", front: "What does __init__ do?", back: "A special method that runs automatically when you create an object, and sets its starting attributes." },
      { id: "co-f7", front: "What is self?", back: "The object the method is working on. It is the first parameter of every instance method." },
      { id: "co-f8", front: "Are integers objects in Python?", back: "Yes. Strings and even functions are objects too." },
    ],
  },
  {
    slug: "four-pillars-of-oop",
    title: "The four pillars of OOP",
    description:
      "Encapsulation, inheritance, polymorphism and abstraction, with Python examples and a note on how Python enforces each one.",
    emoji: "🏛️",
    difficulty: "intermediate",
    note: {
      title: "The four pillars of object-oriented programming",
      intro:
        "Object-oriented programming rests on four ideas. Encapsulation protects data, inheritance reuses code, polymorphism lets one call work for many types, and abstraction hides detail. Learn these four and most OOP design questions become easier.",
      sections: [
        {
          title: "What OOP is",
          paragraphs: [
            "Object-oriented programming builds a program from objects that hold data (attributes) and code (methods). In older styles, data was passive and any function could change it. In OOP, each object looks after its own data and does things with it, and objects work together.",
          ],
        },
        {
          title: "Encapsulation: protect the data",
          paragraphs: [
            "Encapsulation bundles data and methods into one class, and controls how the data is changed. Python relies on agreement rather than force. A name with one leading underscore, such as _balance, means internal: code outside the class should leave it alone. A name with two leading underscores, such as __pin, is renamed by Python to make accidental access harder.",
            "A @property lets outside code read a value with normal dot notation, while the class decides what happens. With @property def balance(self): return self._balance, the caller can read balance, but cannot assign to it without getting an error.",
          ],
        },
        {
          title: "Inheritance: reuse and extend",
          paragraphs: [
            "A child class inherits the attributes and methods of its parent. Write the parent's name in brackets: class Manager(Employee):. If Employee.get_pay() returns 1000, a Manager can call super().get_pay() to reuse that result, then add 500 for a bonus, giving 1500.",
            "Write the shared code once in the parent, and extend it in each child where it differs. This is the DRY idea: do not repeat yourself.",
          ],
        },
        {
          title: "Polymorphism: one call, many forms",
          paragraphs: [
            "Polymorphism means one method call can behave differently depending on the object. When a subclass provides its own version of a parent's method, that is method overriding. In for animal in [Dog(), Cat()]: print(animal.speak()), each animal runs its own speak method, and the loop does not need to know which type it has.",
            "A classic example is a Penguin that inherits from Bird and overrides fly so that it does nothing. Operators are polymorphic too: + adds two numbers, but joins two strings, so 2 + 3 gives 5 and 'con' + 'cat' gives 'concat'.",
          ],
        },
        {
          title: "Abstraction: show only what matters",
          paragraphs: [
            "Abstraction shows the essential interface and hides the detail. You drive a car with the steering wheel and pedals without knowing how the engine works. In Python, an abstract class inherits from ABC in the abc module, and @abstractmethod marks a method that every subclass must write. Trying to create the abstract class directly raises a TypeError.",
          ],
        },
        {
          title: "Try this: shapes",
          paragraphs: [
            "Build an abstract Shape class with an abstract area method. Add Circle and Square subclasses that each provide their own area. Put one of each in a list, then use a single for loop to print each area.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: the four pillars",
      description: "Encapsulation, inheritance, polymorphism and abstraction in Python.",
      questions: [
        {
          id: "fp-1",
          prompt: "What is encapsulation?",
          options: [
            "Copying code between files",
            "Bundling data and methods in one class, and controlling access to the data",
            "Running code in parallel",
            "Drawing diagrams of classes",
          ],
          correctIndex: 1,
          explanation: "Encapsulation keeps data inside the class that owns it, and the class decides how it is changed.",
        },
        {
          id: "fp-2",
          prompt: "What does a single leading underscore, as in _balance, signal in Python?",
          options: [
            "The attribute is completely hidden from Python",
            "By convention, it is internal and outside code should not use it directly",
            "It is a constant that cannot change",
            "It is required in every class",
          ],
          correctIndex: 1,
          explanation: "Python does not enforce this. It is an agreement between programmers, which is why it is a convention.",
        },
        {
          id: "fp-3",
          prompt: "What does class Manager(Employee): show?",
          options: [
            "Manager is the parent of Employee",
            "Manager inherits from Employee",
            "Manager is a function",
            "Manager has no methods",
          ],
          correctIndex: 1,
          explanation: "The name in brackets is the parent class, and the new class inherits its attributes and methods.",
        },
        {
          id: "fp-4",
          prompt: "What does super().get_pay() do inside a child class's get_pay method?",
          options: [
            "Deletes the parent's method",
            "Calls the parent's version of the method",
            "Creates a new object",
            "Stops the program",
          ],
          correctIndex: 1,
          explanation: "super() lets the child reach the parent's method, so the child can reuse it and add to it.",
        },
        {
          id: "fp-5",
          prompt: "Which pillar does overriding a parent's method belong to, as in a Penguin's fly method?",
          options: ["Encapsulation", "Polymorphism", "Abstraction", "Garbage collection"],
          correctIndex: 1,
          explanation: "Method overriding lets the same call, fly(), behave differently for each type. That is polymorphism.",
        },
        {
          id: "fp-6",
          prompt: "What does @abstractmethod achieve?",
          options: [
            "Makes the method run faster",
            "Forces every subclass to write its own version, and stops the abstract class being created directly",
            "Hides the method from the user",
            "Makes the method private",
          ],
          correctIndex: 1,
          explanation: "An abstract method must be implemented by subclasses. Creating the class that contains it directly raises a TypeError.",
        },
      ],
    },
    flashcards: [
      { id: "fp-f1", front: "What is OOP?", back: "A style in which programs are built from objects that contain data (attributes) and code (methods)." },
      { id: "fp-f2", front: "What is encapsulation?", back: "Bundling data and methods into a class, and protecting the data from direct misuse." },
      { id: "fp-f3", front: "What does _name mean in Python?", back: "By convention, an internal attribute that code outside the class should leave alone." },
      { id: "fp-f4", front: "What is inheritance?", back: "A child class reuses and extends the attributes and methods of its parent class." },
      { id: "fp-f5", front: "What does super() do?", back: "Calls a method from the parent class, from inside the child class." },
      { id: "fp-f6", front: "What is polymorphism?", back: "One call, such as speak(), behaves differently depending on the object's class." },
      { id: "fp-f7", front: "What is method overriding?", back: "A subclass provides its own version of a method that the parent already defines." },
      { id: "fp-f8", front: "What is abstraction?", back: "Showing only the essential information and hiding complicated details, as a steering wheel hides the engine." },
    ],
  },
  {
    slug: "inheritance-and-constructors",
    title: "Class hierarchies and constructor chains",
    description:
      "How classes form a family tree, how isinstance checks an object's class, and why a child's __init__ must call its parent's __init__.",
    emoji: "🌳",
    difficulty: "intermediate",
    note: {
      title: "Class hierarchies and constructor chains",
      intro:
        "Your lecture notes show these ideas in Java, where the parent's constructor runs automatically unless you say otherwise. Python does not do that, so this topic shows the Python version and the traps to avoid.",
      sections: [
        {
          title: "Class hierarchies: a family tree",
          paragraphs: [
            "Classes form a tree. Every class sits below a parent, called its superclass, and may have children, called subclasses. In Python, every class sits under object at the root. A familiar example is a window toolkit: a FileDialog is a Dialog, which is a Window, which is a Container. So a FileDialog has everything a Container has, plus its own extras.",
            "Ask Python whether an object belongs to a class with isinstance(obj, Dog). It returns True for a Dog, and for any subclass of Dog such as a Poodle. Python does not check variable types ahead of time, so you can store a Dog in a variable named poodle without an error. The mistake shows up later, when Poodle-only code fails. isinstance is how you check.",
          ],
        },
        {
          title: "Constructor chains: call super().__init__",
          paragraphs: [
            "If a child class defines its own __init__, Python does not call the parent's __init__ for you. The parent's attributes are then never set. Call the parent yourself, first: in class Employee(Person): with def __init__(self, name, salary):, write super().__init__(name) and then self.salary = salary. Creating Employee('Adele', 12.5) now sets both name and salary.",
            "If you forget super().__init__(), the code may run fine until it reads the missing attribute, and then it raises an AttributeError. The fix is almost always to call the parent first.",
          ],
        },
        {
          title: "Overriding and super() for reuse",
          paragraphs: [
            "A child can replace a parent's method, and still call the original through super() when it needs the parent's work. The pattern is: do the child's extra job, and let super() do the shared job. Keep one copy of the shared logic in the parent, so a change only has to be made in one place.",
          ],
        },
        {
          title: "Class attributes and shared counts",
          paragraphs: [
            "A class attribute is stored once, on the class, and shared by all objects. In class Person: with population = 0, the line Person.population += 1 inside __init__ adds one for every new person. Writing self.population += 1 instead creates a separate attribute on that one object, so the shared count never grows.",
          ],
        },
        {
          title: "Properties instead of getters and setters",
          paragraphs: [
            "Java code often uses getSalary() and setSalary() methods. Python programmers usually use @property. You read and set salary with normal dot notation, while the class can still check values. A setter is written with @salary.setter, so person.salary = -5 can be rejected with a ValueError.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: hierarchies and constructors",
      description: "The root class, isinstance, super().__init__, class attributes and properties.",
      questions: [
        {
          id: "ic-1",
          prompt: "In Python, which class sits at the root of every class hierarchy?",
          options: ["Base", "object", "Root", "Class"],
          correctIndex: 1,
          explanation: "Every class in Python ultimately inherits from object.",
        },
        {
          id: "ic-2",
          prompt: "Which statement is always true?",
          options: [
            "Every Dog is a Poodle",
            "Every Poodle is a Dog",
            "Every Window is a Dialog",
            "Every Container is a Frame",
          ],
          correctIndex: 1,
          explanation: "A subclass is always an instance of its parent. A Poodle is a Dog, but a Dog is not necessarily a Poodle.",
        },
        {
          id: "ic-3",
          prompt: "A child's __init__ sets its own attribute but does not call super().__init__. What happens to the parent's attributes?",
          options: [
            "They are set automatically",
            "They are never set, so using them later raises an AttributeError",
            "Python raises a SyntaxError immediately",
            "They become class attributes",
          ],
          correctIndex: 1,
          explanation: "Python does not call the parent's constructor for you when the child defines its own __init__.",
        },
        {
          id: "ic-4",
          prompt: "Which function checks at runtime whether an object is a Poodle or a subclass of Poodle?",
          options: ["type_check()", "isinstance()", "is_a()", "cast()"],
          correctIndex: 1,
          explanation: "isinstance(obj, Poodle) returns True for Poodles and for their subclasses.",
        },
        {
          id: "ic-5",
          prompt: "In class Person: with population = 0, which line inside __init__ correctly counts each new person?",
          options: [
            "self.population += 1",
            "Person.population += 1",
            "population = 1",
            "Person.population = 1",
          ],
          correctIndex: 1,
          explanation: "self.population += 1 creates a new attribute on that one object. Person.population updates the shared count.",
        },
        {
          id: "ic-6",
          prompt: "Why do Python programmers usually prefer @property to getSalary() and setSalary() methods?",
          options: [
            "Properties are faster in every case",
            "Properties let you read and set a value with normal dot notation, while still running checks",
            "Python forbids get and set methods",
            "Properties store the data in a file",
          ],
          correctIndex: 1,
          explanation: "A property looks like a plain attribute, but the class can still validate and control what happens.",
        },
      ],
    },
    flashcards: [
      { id: "ic-f1", front: "What is a class hierarchy?", back: "Classes arranged in a tree, with parent (super) classes above their child (subclass) classes." },
      { id: "ic-f2", front: "Is a FileDialog also a Container?", back: "Yes. A subclass is an instance of every ancestor, so a FileDialog is a Dialog, a Window and a Container." },
      { id: "ic-f3", front: "What does isinstance(obj, Dog) do?", back: "Returns True if obj is a Dog, or an instance of any subclass of Dog." },
      { id: "ic-f4", front: "Why call super().__init__()?", back: "To set up the attributes that the parent class defines." },
      { id: "ic-f5", front: "What happens if a child's __init__ does not call super().__init__()?", back: "The parent's attributes are never set, so reading them later raises an AttributeError." },
      { id: "ic-f6", front: "What is a class attribute?", back: "A value shared by all objects of a class, such as population on Person." },
      { id: "ic-f7", front: "Why write Person.population += 1 rather than self.population?", back: "self.population creates a separate attribute on one object, so the shared count would never grow." },
      { id: "ic-f8", front: "What is @property for?", back: "Makes a method behave like an attribute, so you read and set values with normal dot notation." },
    ],
  },
  {
    slug: "object-oriented-programming",
    title: "OOP in practice: a library system",
    description:
      "Classes, encapsulation, abstraction, inheritance and polymorphism, shown in a Python library system.",
    emoji: "🧩",
    difficulty: "intermediate",
    note: {
      title: "Object-oriented programming in Python",
      intro:
        "Object-oriented programming groups data together with the behaviour that works on it, in classes. The library system in Python uses four main ideas. They are easier to see in working code than in definitions.",
      sections: [
        {
          title: "Classes, objects and encapsulation",
          paragraphs: [
            "A class is a blueprint, and an object is one instance of it. In the library system, Book('B1', 'Clean Code') creates one book object with its own id and title.",
            "Encapsulation keeps data under control. The library's attributes start with an underscore, such as _item_id, and are read through @property. The properties have no setter, so outside code that tries to change item_id gets an error. Changes go through the class's own methods.",
          ],
        },
        {
          title: "Abstraction and inheritance",
          paragraphs: [
            "LibraryItem is an abstract base class (ABC) with an abstract method, late_fee. You cannot create a LibraryItem directly, because a generic item has no fee rule to follow. Every concrete item must supply one.",
            "Inheritance lets a subclass reuse and extend its base class. Book, DVD and ReferenceBook all inherit check_out and check_in from LibraryItem, and each supplies its own loan period and fee. StaffMember inherits from Member and changes only the loan limit: 10 instead of 3.",
          ],
        },
        {
          title: "Polymorphism",
          paragraphs: [
            "Polymorphism means one call behaves differently depending on the object. check_in calls late_fee, so a Book charges £0.25 a day, a DVD charges £1.00 a day up to a maximum of £20, and a ReferenceBook never charges. The calling code does not need to know which type it has.",
            "In the demo, a ten-day delay gives a book £2.50, a DVD £10.00 and a reference book £0.00.",
          ],
        },
        {
          title: "Custom exceptions",
          paragraphs: [
            "LibraryError is the base class for every error the library raises. The specific errors, ItemNotAvailable, NotLoanable and LoanLimitReached, are subclasses of it. A caller can catch one kind of error, or every library error at once.",
            "Named errors make the code easier to read, and they let the tests check exactly what went wrong.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: object-oriented programming",
      description: "Classes, encapsulation, inheritance and polymorphism in the library system.",
      questions: [
        {
          id: "oo-1",
          prompt: "What is a class?",
          options: [
            "A single value stored in memory",
            "A blueprint from which objects are created",
            "A type of loop",
            "A function that returns a number",
          ],
          correctIndex: 1,
          explanation: "A class defines the attributes and methods that each object made from it will have.",
        },
        {
          id: "oo-2",
          prompt: "Why are the library's attributes named with a leading underscore and read through a property?",
          options: [
            "To make the program run faster",
            "To encapsulate the data, so outside code cannot change it directly",
            "Python requires it for every class",
            "To make the attribute visible to other files",
          ],
          correctIndex: 1,
          explanation: "The underscore marks the attribute as internal, and the read-only property controls how it can be read.",
        },
        {
          id: "oo-3",
          prompt: "What does it mean that LibraryItem is abstract?",
          options: [
            "It has no attributes",
            "You cannot create a LibraryItem directly; subclasses must provide late_fee",
            "It can only be used in a test",
            "It is slower than other classes",
          ],
          correctIndex: 1,
          explanation: "An abstract class defines methods that every subclass must implement. You cannot make a plain one.",
        },
        {
          id: "oo-4",
          prompt: "Which class inherits from Member and has a higher loan limit?",
          options: ["Book", "DVD", "StaffMember", "ReferenceBook"],
          correctIndex: 2,
          explanation: "StaffMember inherits from Member and sets MAX_LOANS to 10, instead of 3.",
        },
        {
          id: "oo-5",
          prompt: "A DVD is returned ten days late. What fee is charged?",
          options: ["£0.00", "£2.50", "£10.00", "£20.00"],
          correctIndex: 2,
          explanation: "A DVD charges £1.00 a day, so ten days late is £10.00. The £20 cap is not reached.",
        },
        {
          id: "oo-6",
          prompt: "What is the main benefit of polymorphism in this program?",
          options: [
            "Every item charges the same fee",
            "Library.return_item works unchanged for any item type",
            "Items cannot be returned",
            "Fees are stored in a database",
          ],
          correctIndex: 1,
          explanation:
            "return_item calls check_in and never needs to know the item's type. Adding a new kind of item does not change that code.",
        },
      ],
    },
    flashcards: [
      { id: "oo-f1", front: "What is a class?", back: "A blueprint for objects. It defines their attributes and methods." },
      { id: "oo-f2", front: "What is an object?", back: "One instance of a class, such as one Book('B1', 'Clean Code')." },
      { id: "oo-f3", front: "What is encapsulation?", back: "Keeping data inside a class and controlling access to it, for example through read-only properties." },
      { id: "oo-f4", front: "What is an abstract class?", back: "A base class that cannot be created directly. It declares methods that subclasses must implement." },
      { id: "oo-f5", front: "What is inheritance?", back: "A subclass reuses and extends a base class, such as Book inheriting from LibraryItem." },
      { id: "oo-f6", front: "What is polymorphism?", back: "The same method call behaves differently depending on the object's class." },
      { id: "oo-f7", front: "What is a custom exception?", back: "A named error class, such as ItemNotAvailable, that inherits from a base error like LibraryError." },
      { id: "oo-f8", front: "What does @abstractmethod force subclasses to do?", back: "Provide their own version of the method, here late_fee." },
    ],
  },
];
