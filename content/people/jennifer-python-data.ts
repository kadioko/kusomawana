import type { Topic } from "@/lib/types";

/** Jennifer's Python data topics: lists, loops, dictionaries, functions, files, CSV and error handling. Based on the Python Week 3 to 5 guides and the fault tolerance lecture. */
export const jenniferPythonData: Topic[] = [
  {
    slug: "python-lists-and-loops",
    title: "Lists and loops",
    description:
      "Keep collections in lists, repeat work with for and while loops, and build a menu that keeps running until the user quits.",
    emoji: "🔁",
    difficulty: "intro",
    note: {
      title: "Lists and loops",
      intro:
        "Once a program handles more than one or two values, you need a way to store a collection and to repeat work over it. Lists hold the collection, and loops do the repeating. Together they let you automate the boring parts.",
      sections: [
        {
          title: "Lists keep values in order",
          paragraphs: [
            "A list holds several values in order, inside square brackets: tasks = ['Buy milk', 'Read']. Python counts positions, called indexes, from 0, not 1. So tasks[0] is 'Buy milk', and tasks[-1] is the last item, 'Read'.",
            "The everyday moves are: tasks.append('Walk dog') adds an item to the end, tasks.remove('Read') removes the first matching value, tasks.pop(0) removes and returns the item at position 0, and len(tasks) counts the items.",
          ],
        },
        {
          title: "Looping with for and enumerate()",
          paragraphs: [
            "A for loop runs the same indented block once for each item in a list. enumerate() gives you a counter alongside each item, and start=1 counts from 1, which is what people expect. for number, task in enumerate(tasks, start=1): then print(f'{number}. {task}') prints 1. Pay rent, 2. Buy groceries and so on.",
          ],
        },
        {
          title: "Repeating with while and menus",
          paragraphs: [
            "A while loop repeats while its condition is True. For a menu that keeps running, use while True: and leave with break when the user chooses to quit. The pattern is: read a command, and if it is 'quit', print a goodbye and break. Otherwise, handle the command and loop again.",
            "Forgetting to change the condition gives an endless loop. A countdown that sets count = 5 and loops while count > 0, but never subtracts one, never stops. Press Ctrl + C in the terminal to stop it.",
          ],
        },
        {
          title: "Common slips",
          paragraphs: [
            "input() returns text, so compare with '1' in quotes, not with 1. A list position starts at 0, so when a user picks item 3, use pop(2), or pop(num - 1) in general. And the menu code must sit inside the loop, indented, or the program runs once and exits.",
          ],
        },
        {
          title: "Try this: a to-do list app",
          paragraphs: [
            "Start with tasks = []. Show a menu with four options: add a task, view tasks, remove a task by its number, and quit. Check that the number is between 1 and the length of the list before you remove anything.",
            "Bonus: refuse a blank task, and add a fifth option that clears the whole list after asking Are you sure?",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: lists and loops",
      description: "Indexes, list methods, for loops, while menus and comparing input.",
      questions: [
        {
          id: "ll-1",
          prompt: "What index does the first item of a list have?",
          options: ["1", "0", "-1", "The word first"],
          correctIndex: 1,
          explanation: "Python counts list positions from 0.",
        },
        {
          id: "ll-2",
          prompt: "tasks = ['Buy milk', 'Read']. What is tasks[-1]?",
          options: ["'Buy milk'", "'Read'", "An error", "[]"],
          correctIndex: 1,
          explanation: "A negative index counts from the end, so -1 is the last item.",
        },
        {
          id: "ll-3",
          prompt: "What does tasks.pop(0) do?",
          options: [
            "Removes the item at position 0 and returns it",
            "Removes the value 0 from the list",
            "Adds 0 to the end of the list",
            "Counts the items in the list",
          ],
          correctIndex: 0,
          explanation: "pop() removes the item at the given position, and returns it.",
        },
        {
          id: "ll-4",
          prompt: "What does enumerate(tasks, start=1) give you in a for loop?",
          options: [
            "Only the items",
            "A pair of a counter starting at 1 and the item",
            "The number of items",
            "A sorted copy of the list",
          ],
          correctIndex: 1,
          explanation: "enumerate() pairs each item with a counter, and start=1 begins the counter at 1.",
        },
        {
          id: "ll-5",
          prompt: "Inside a while True menu, which statement exits the loop?",
          options: ["continue", "break", "pass", "print"],
          correctIndex: 1,
          explanation: "break leaves the loop. continue skips to the next turn, and pass does nothing.",
        },
        {
          id: "ll-6",
          prompt: "The user types 1 at choice = input('Choose: '). Which test works?",
          options: ["choice == 1", "choice == '1'", "choice = '1'", "choice is 1"],
          correctIndex: 1,
          explanation: "input() returns text, so compare with the string '1', in quotes.",
        },
      ],
    },
    flashcards: [
      { id: "ll-f1", front: "What is a list?", back: "An ordered collection of values in square brackets, such as ['Buy milk', 'Read']." },
      { id: "ll-f2", front: "What is the index of the first item?", back: "0. Python counts list positions from zero." },
      { id: "ll-f3", front: "What does append() do?", back: "Adds an item to the end of the list." },
      { id: "ll-f4", front: "What does len() return?", back: "The number of items in the list." },
      { id: "ll-f5", front: "What does a for loop do?", back: "Runs the same indented block once for each item in a list." },
      { id: "ll-f6", front: "What does enumerate(items, start=1) give you?", back: "A counter starting at 1 paired with each item." },
      { id: "ll-f7", front: "What does while True: do?", back: "Repeats forever, until a break statement exits the loop." },
      { id: "ll-f8", front: "Why subtract 1 when removing a numbered item?", back: "Users count from 1, but list positions start at 0, so use tasks.pop(num - 1)." },
    ],
  },
  {
    slug: "python-dicts-and-functions",
    title: "Dictionaries and functions",
    description:
      "Store records as key-value pairs, then wrap reusable code in functions that take inputs and return results.",
    emoji: "🧰",
    difficulty: "intermediate",
    note: {
      title: "Dictionaries and functions",
      intro:
        "Lists are good for ordered items. Dictionaries are good for records with named parts, such as an expense with a description, a category and an amount. Functions package up code you want to reuse. Together they turn a messy script into a tidy program.",
      sections: [
        {
          title: "Dictionaries store labelled data",
          paragraphs: [
            "A dictionary (dict) stores key: value pairs inside curly braces. expense = {'description': 'Lunch', 'category': 'food', 'amount': 12.5} is one expense record, and expense['category'] gives 'food'.",
            "Change a value by assigning to its key: expense['amount'] = 14.0. For a safe lookup, use get(): expense.get('notes', 'None') returns 'None' instead of crashing when there is no notes key. Keys are case-sensitive, so 'Amount' and 'amount' are different keys, and the wrong one raises a KeyError.",
          ],
        },
        {
          title: "A list of dictionaries is a mini database",
          paragraphs: [
            "Each dictionary is like one row in a spreadsheet, so a list of them holds a whole table. Loop over it with for item in expenses:. Inside the loop, copy each field into a name, such as name = item['description'], and print it with an f-string.",
          ],
        },
        {
          title: "Functions: reuse code with def",
          paragraphs: [
            "def creates a named, reusable block of code. It can take inputs, called parameters, and hand back a result with return. The function def calculate_total(expenses_list): sets total to 0, adds each item's amount in a loop, and returns total. Call it with grand_total = calculate_total(expenses).",
            "return and print are different. print only shows text for a person to read. return gives a value back to the code, so you can store it or use it in another calculation. A function with no return statement gives back None.",
          ],
        },
        {
          title: "Totals by category",
          paragraphs: [
            "To add up spending per category, use totals[cat] = totals.get(cat, 0) + amount. get() treats a new category as 0, so the first purchase in each category is counted, and later purchases add to the running total.",
          ],
        },
        {
          title: "Try this: the expense tracker",
          paragraphs: [
            "Write three functions: add_expense, view_expenses and show_summary. Store each expense as a dictionary in a list. Clean the category with strip() and lower(), so Food and food are grouped together. The summary prints each category's total and the grand total.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: dictionaries and functions",
      description: "Keys, safe lookups, function parameters and return values.",
      questions: [
        {
          id: "df-1",
          prompt: "What is a dictionary?",
          options: [
            "An ordered list of numbers only",
            "A collection of key: value pairs inside curly braces",
            "A type of loop",
            "A function that returns a number",
          ],
          correctIndex: 1,
          explanation: "A dictionary maps keys to values, so each piece of data has a name.",
        },
        {
          id: "df-2",
          prompt: "expense = {'category': 'food'}. What does expense['category'] give?",
          options: ["'category'", "'food'", "A KeyError", "{}"],
          correctIndex: 1,
          explanation: "The key 'category' maps to the value 'food'.",
        },
        {
          id: "df-3",
          prompt: "Which lookup is safest when the notes key might be missing?",
          options: [
            "expense['notes']",
            "expense.get('notes', 'None')",
            "expense.notes",
            "expense('notes')",
          ],
          correctIndex: 1,
          explanation: "get() returns the default value when the key is missing, instead of raising a KeyError.",
        },
        {
          id: "df-4",
          prompt: "Why does 'Amount' raise a KeyError when the key is 'amount'?",
          options: [
            "Dictionary keys are case-sensitive",
            "Keys must be numbers",
            "'Amount' is a function",
            "Dictionaries cannot store floats",
          ],
          correctIndex: 0,
          explanation: "Python treats 'Amount' and 'amount' as two different keys.",
        },
        {
          id: "df-5",
          prompt: "What does return do that print does not?",
          options: [
            "It shows text on the screen",
            "It sends a value back to the code that called the function",
            "It stops the whole program",
            "It creates a new dictionary",
          ],
          correctIndex: 1,
          explanation: "return hands a value back, so the caller can store it or use it in another calculation.",
        },
        {
          id: "df-6",
          prompt: "A function has no return statement. What does total = work() give you?",
          options: ["0", "An empty string", "None", "An error every time"],
          correctIndex: 2,
          explanation: "A function without return gives back None, which is Python's way of saying nothing.",
        },
      ],
    },
    flashcards: [
      { id: "df-f1", front: "What is a dictionary?", back: "A collection of key: value pairs inside curly braces." },
      { id: "df-f2", front: "How do you change a dictionary value?", back: "Assign to its key, such as expense['amount'] = 14.0." },
      { id: "df-f3", front: "What does get() do?", back: "Looks up a key and returns a default value if the key is missing." },
      { id: "df-f4", front: "What is a list of dictionaries?", back: "A mini database: each dictionary is one row, like a spreadsheet row." },
      { id: "df-f5", front: "What is a function?", back: "A named, reusable block of code created with def." },
      { id: "df-f6", front: "What does return do?", back: "Hands a value back to the code that called the function." },
      { id: "df-f7", front: "What is a parameter?", back: "A variable in the def line that receives a value when the function is called." },
      { id: "df-f8", front: "What does totals.get(cat, 0) + amount do?", back: "Adds the amount to the running total for that category, starting from 0." },
    ],
  },
  {
    slug: "python-files-and-csv",
    title: "Saving data: files and CSV",
    description:
      "Read and write text files with with open(), save lists of records to CSV, and load them back when the program restarts.",
    emoji: "💾",
    difficulty: "intermediate",
    note: {
      title: "Saving data between runs",
      intro:
        "Until now, everything disappeared when the program closed. Files let a program remember. Python can read and write plain text files, and the csv module saves tables of records that you can also open in Excel or Google Sheets.",
      sections: [
        {
          title: "Reading and writing text files",
          paragraphs: [
            "open() reads and writes files on disk. Always use it inside a with block, as in with open('notes.txt', 'a') as file:. The file closes itself when the block ends, even if an error happens in the middle.",
            "Mode 'r' reads an existing file, and raises FileNotFoundError if it is missing. Mode 'w' creates a file, or overwrites an existing one from scratch, so be careful with it. Mode 'a' appends to the end and keeps what is already there. Inside the block, file.write('Buy coffee beans\\n') adds a line, where \\n starts a new line.",
          ],
        },
        {
          title: "Saving records with the csv module",
          paragraphs: [
            "A CSV file is plain text with one row per line and commas between the values. csv.DictWriter saves a list of dictionaries: give it the column names as fieldnames, call writeheader() once, then call writerows() with your list.",
            "Open CSV files with newline='' so that Windows does not add a blank line between rows. csv.DictReader reads the rows back, but it gives every value as text. Convert the amount with float(row['amount']) before you do any sums.",
          ],
        },
        {
          title: "Order matters",
          paragraphs: [
            "Load the saved data before you change anything. If you save an empty list before loading the old data, the empty list overwrites the file, and the old expenses are lost.",
            "On the very first run the file does not exist yet. Catch FileNotFoundError and start with an empty list. The next topic covers this kind of error in detail.",
          ],
        },
        {
          title: "Try this: a persistent expense tracker",
          paragraphs: [
            "Load expenses.csv when the program starts, and save it after every new expense. Use the get-a-valid-amount helper from the error handling topic, so a typo such as twenty cannot crash the app.",
            "Bonus: add a delete option. Pop the chosen expense from the list, then save the file again.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: files and CSV",
      description: "File modes, with blocks, CSV writing and reading, and load order.",
      questions: [
        {
          id: "fc-1",
          prompt: "Which file mode adds to the end of a file without erasing what is already there?",
          options: ["'r'", "'w'", "'a'", "'d'"],
          correctIndex: 2,
          explanation: "Append mode 'a' adds to the end. Write mode 'w' overwrites the file from scratch.",
        },
        {
          id: "fc-2",
          prompt: "What does with open(...) as file: guarantee?",
          options: [
            "The file is deleted at the end",
            "The file is closed automatically when the block ends",
            "The file is read twice",
            "The file is locked for ever",
          ],
          correctIndex: 1,
          explanation: "The with block closes the file for you, even if an error happens inside it.",
        },
        {
          id: "fc-3",
          prompt: "Why open a CSV for writing with newline=''?",
          options: [
            "To make lines longer",
            "To stop Windows adding blank lines between rows",
            "To hide the header row",
            "To save the file in a different language",
          ],
          correctIndex: 1,
          explanation: "Without newline='', Windows can put an extra blank line after each row.",
        },
        {
          id: "fc-4",
          prompt: "What type does csv.DictReader give each value?",
          options: ["int", "float", "str", "dict"],
          correctIndex: 2,
          explanation: "CSV files store text, so every value comes back as a string. Convert numbers yourself.",
        },
        {
          id: "fc-5",
          prompt: "Which method writes the column names as the first line of a CSV?",
          options: ["writeheader()", "writerows()", "write_names()", "header()"],
          correctIndex: 0,
          explanation: "writeheader() writes the fieldnames once. writerows() writes the data rows.",
        },
        {
          id: "fc-6",
          prompt: "You save the current list before loading the old expenses. What is the risk?",
          options: [
            "Nothing, the order does not matter",
            "The empty list overwrites the file and the old expenses are lost",
            "The amounts turn into text",
            "The file opens read-only",
          ],
          correctIndex: 1,
          explanation: "Saving with mode 'w' replaces the file. Always load first, then add, then save.",
        },
      ],
    },
    flashcards: [
      { id: "fc-f1", front: "What does mode 'r' do?", back: "Opens a file to read. Raises FileNotFoundError if it does not exist." },
      { id: "fc-f2", front: "What does mode 'w' do?", back: "Creates a file, or overwrites an existing one from scratch." },
      { id: "fc-f3", front: "What does mode 'a' do?", back: "Adds new content to the end of the file without erasing what is there." },
      { id: "fc-f4", front: "Why use with open(...)?", back: "It closes the file automatically when the block ends." },
      { id: "fc-f5", front: "What is a CSV file?", back: "Comma-separated values: plain text with one row per line, which Excel and Google Sheets can open." },
      { id: "fc-f6", front: "What does DictWriter need?", back: "A list of column names as fieldnames, and rows as dictionaries." },
      { id: "fc-f7", front: "Why convert amounts after DictReader?", back: "CSV reads everything as text, so float(row['amount']) turns it back into a number." },
      { id: "fc-f8", front: "What does newline='' prevent?", back: "Blank lines between CSV rows on Windows." },
    ],
  },
  {
    slug: "error-handling-and-fault-tolerance",
    title: "Error handling and fault tolerance",
    description:
      "Use try, except, else and finally so a mistake shows a helpful message instead of crashing, and raise your own errors for rules your code must enforce.",
    emoji: "🛡️",
    difficulty: "intermediate",
    note: {
      title: "Fault tolerance: handling errors gracefully",
      intro:
        "A single error, such as dividing by zero, can crash a whole program and lose the user's work. Fault tolerance means the program keeps running, or fails in a controlled way, and tells the user what went wrong. Python gives you try and except to do this.",
      sections: [
        {
          title: "Three kinds of error",
          paragraphs: [
            "Syntax errors break the rules of the language, such as a missing bracket. Python spots them before the program runs. Runtime errors happen while the program runs, such as a ZeroDivisionError or a FileNotFoundError. Logical errors do not crash at all, but give the wrong answer, such as calculating an area with + instead of *.",
            "This topic is about runtime errors, which are the ones that crash programs in use.",
          ],
        },
        {
          title: "try and except",
          paragraphs: [
            "Put the risky code in a try block, then say what to do for each error in an except block. Example: inside try, read num = int(input('Enter a number: ')) and then set result = 100 / num. An except ZeroDivisionError block prints a friendly message, and an except ValueError block handles bad text.",
            "Catch the specific error you expect. A bare except that catches everything can hide real bugs, so use it rarely.",
          ],
        },
        {
          title: "else and finally",
          paragraphs: [
            "The else block runs only when the try block finished without an error. The finally block runs always, whether there was an error or not, so it is the place for cleanup. With open(...), Python already closes the file for you, so finally is mostly used for other resources, such as network connections.",
          ],
        },
        {
          title: "Your own rules with raise",
          paragraphs: [
            "Python only reports the errors it knows about. You can enforce your own rules with raise. In def check_age(age): with if age < 18: raise ValueError('Age must be 18 or over'), the rule lives in one place. The caller uses try and except ValueError to handle it.",
          ],
        },
        {
          title: "Asking again until the answer is valid",
          paragraphs: [
            "A common pattern combines while True with try. Keep asking until float() succeeds and the amount is above zero. If the amount is zero or less, print a message and continue to the next turn. When the amount is good, return it. An except ValueError block catches letters and symbols.",
          ],
        },
        {
          title: "Logging instead of printing",
          paragraphs: [
            "A real program records problems in a log file, rather than printing them to the screen where the user can see them. Set it up once with logging.basicConfig(filename='app.log', level=logging.ERROR). Then, inside an except block, logging.exception('Could not save') writes the message and the full traceback to the log, with a timestamp.",
          ],
        },
        {
          title: "Try this: the crash test",
          paragraphs: [
            "Write a division program and crash it on purpose with 0, then with text. Wrap it in try and except so it reports the problem and carries on. Then write check_age, which raises ValueError for anyone under 18, and handle it in the main loop.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: error handling",
      description: "Error types, try, except, else, finally, raise and logging.",
      questions: [
        {
          id: "eh-1",
          prompt: "Which kind of error is found before the program runs?",
          options: ["Runtime", "Logical", "Syntax", "Network"],
          correctIndex: 2,
          explanation: "Syntax errors break the language rules, and Python reports them before running any code.",
        },
        {
          id: "eh-2",
          prompt: "The program divides by zero while it is running. What kind of error is this?",
          options: ["Syntax", "Runtime", "Logical", "There is no such error"],
          correctIndex: 1,
          explanation: "The code is valid, but it fails while running, so it is a runtime error.",
        },
        {
          id: "eh-3",
          prompt: "When does the else block of a try statement run?",
          options: [
            "When an error happens",
            "When the try block finishes with no error",
            "Always",
            "Never",
          ],
          correctIndex: 1,
          explanation: "else runs only when no error was raised in the try block.",
        },
        {
          id: "eh-4",
          prompt: "What does the finally block do?",
          options: [
            "Runs only when an error happens",
            "Runs only when the try block succeeds",
            "Runs always, which makes it good for cleanup",
            "Deletes all variables",
          ],
          correctIndex: 2,
          explanation: "finally runs whether or not an error happened, so it suits cleanup work.",
        },
        {
          id: "eh-5",
          prompt: "The user types abc when a number is expected, and float('abc') runs. Which error is raised?",
          options: ["TypeError", "ValueError", "ZeroDivisionError", "FileNotFoundError"],
          correctIndex: 1,
          explanation: "float() raises a ValueError when the text cannot be converted to a number.",
        },
        {
          id: "eh-6",
          prompt: "Why use logging instead of print for errors in a real program?",
          options: [
            "print cannot show text",
            "logging records a timestamp and the error level in a file, for later debugging",
            "print is slower than logging",
            "logging is needed to catch errors",
          ],
          correctIndex: 1,
          explanation: "A log file keeps a history of problems that you can check after the program has finished.",
        },
      ],
    },
    flashcards: [
      { id: "eh-f1", front: "What is fault tolerance?", back: "Designing a program so that errors are handled and it fails gracefully, instead of crashing." },
      { id: "eh-f2", front: "What is a syntax error?", back: "A breach of the language rules, such as a missing bracket. Python finds it before the program runs." },
      { id: "eh-f3", front: "What is a runtime error?", back: "An error that happens while the program runs, such as a ZeroDivisionError." },
      { id: "eh-f4", front: "What is a logical error?", back: "The program runs without crashing but gives the wrong answer." },
      { id: "eh-f5", front: "What does except do?", back: "Says what to do when a specific error happens inside the try block." },
      { id: "eh-f6", front: "When does else run?", back: "Only when the try block finished with no error." },
      { id: "eh-f7", front: "When does finally run?", back: "Always, whether or not an error happened. Good for cleanup." },
      { id: "eh-f8", front: "What does raise do?", back: "Creates an error on purpose, such as raise ValueError('Invalid age') to enforce a rule." },
    ],
  },
];
