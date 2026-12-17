import type { Topic } from "@/lib/types";

/** Jennifer's computer science topics (SRS, web design, data routing, OOP). They come with the app for Jennifer on every device. */
export const jenniferTopics: Topic[] = [
  {
    slug: "software-requirements-srs",
    title: "Software requirements (SRS)",
    description:
      "What a software requirements specification contains: requirements, use cases, MoSCoW priorities, acceptance criteria and traceability.",
    emoji: "📝",
    difficulty: "intro",
    note: {
      title: "Writing a software requirements specification",
      intro:
        "A software requirements specification (SRS) says what a system must do, and the qualities it must have, before anyone designs or builds it. The campus room booking SRS is a worked example of the structure most university modules expect.",
      sections: [
        {
          title: "Purpose of an SRS",
          paragraphs: [
            "The SRS is the agreement between the people who want the system and the people who build it. It records what the system does, for whom, and how well it must perform, so everyone can check the finished product against the same document.",
            "The worked example follows the structure of IEEE Std 830-1998, which has been replaced by ISO/IEC/IEEE 29148. Most modules still use a version of it, but always check your module handbook for the template your lecturer wants.",
          ],
        },
        {
          title: "Functional and non-functional requirements",
          paragraphs: [
            "A functional requirement describes behaviour, for example: 'The system shall let users search rooms by date, start time, duration, minimum capacity and facilities.' Each one has an ID, such as FR-02, so it can be tested and traced.",
            "A non-functional requirement describes a quality: performance (search results within 2 seconds for 95% of searches), security (HTTPS, and sessions that expire after 30 minutes of inactivity), accessibility (WCAG 2.2 AA) and maintainability.",
            "Write requirements so they can be tested. 'The system shall be easy to use' cannot be checked. 'In a usability test, 9 out of 10 new students shall book a room in under 2 minutes' can.",
          ],
        },
        {
          title: "Use cases and priorities",
          paragraphs: [
            "A use case describes how an actor achieves a goal. It has preconditions, a main flow, alternative flows and postconditions. UC-01 'Book a room' has a five-step main flow and alternative flows, such as 'no rooms match'.",
            "MoSCoW priorities are Must, Should, Could and Won't. Mark each requirement so the team knows what to drop if time runs out.",
            "Traceability links each requirement to the use case and the test that cover it, so you can show that every requirement has been checked.",
          ],
        },
        {
          title: "Acceptance criteria and open issues",
          paragraphs: [
            "Acceptance criteria are written as Given / When / Then. Example: given a confirmed booking from 10:00 to 11:00, when a user tries to book the same room from 10:30 to 11:30, then the system rejects the request.",
            "Open issues are questions the client must answer, such as whether staff may override the four-hour booking limit. A decision with its reason is stronger than a list of questions.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: software requirements",
      description: "Recognise good requirements and understand what each part of an SRS is for.",
      questions: [
        {
          id: "sr-1",
          prompt: "What does an SRS do?",
          options: [
            "Records the code the developers wrote",
            "States what the system must do, and how well, before it is built",
            "Replaces the testing stage",
            "Lists the hardware the users own",
          ],
          correctIndex: 1,
          explanation: "An SRS is written before the build. It is the reference the finished system is checked against.",
        },
        {
          id: "sr-2",
          prompt: "Which of these is a functional requirement?",
          options: [
            "The system shall be available 99% of the time",
            "The system shall let users search rooms by date and time",
            "All pages shall meet WCAG 2.2 AA",
            "Sessions shall expire after 30 minutes",
          ],
          correctIndex: 1,
          explanation:
            "Functional requirements describe behaviour, here searching for rooms. The other three are quality (non-functional) requirements.",
        },
        {
          id: "sr-3",
          prompt: "Why does each requirement have an ID such as FR-06?",
          options: [
            "So it can be tested and traced to use cases and tests",
            "So the printer can sort the pages",
            "Because the standard needs a number for every word",
            "So that it can be deleted later",
          ],
          correctIndex: 0,
          explanation: "An ID lets you link a requirement to the use case and the test that cover it.",
        },
        {
          id: "sr-4",
          prompt: "Which requirement is written so that it can be tested?",
          options: [
            "The system should be fast",
            "The system shall be easy to use",
            "Search results shall appear within 2 seconds for 95% of searches",
            "The interface should look modern",
          ],
          correctIndex: 2,
          explanation: "A measurable target (2 seconds for 95% of searches) can be checked. 'Fast' and 'easy' cannot.",
        },
        {
          id: "sr-5",
          prompt: "In MoSCoW, what does 'Could' mean?",
          options: [
            "Must be delivered in this version",
            "Should be delivered if possible, but the system works without it",
            "Could be delivered if time allows, and is the first to drop",
            "Will not be delivered in this version",
          ],
          correctIndex: 2,
          explanation: "'Could' requirements are the first to drop if time runs out. 'Should' is important but not vital.",
        },
        {
          id: "sr-6",
          prompt: "An open issue such as 'Who approves restricted bookings when the administrator is on leave?' should be:",
          options: [
            "Ignored until testing",
            "Answered with a decision and the reason for it",
            "Removed from the SRS",
            "Written as a functional requirement at once",
          ],
          correctIndex: 1,
          explanation: "A decision with its reason shows the team has thought it through. An unanswered list does not.",
        },
      ],
    },
    flashcards: [
      { id: "sr-f1", front: "What is an SRS?", back: "A document that states what a system must do, and the qualities it must have, before it is built." },
      { id: "sr-f2", front: "What is a functional requirement?", back: "A requirement that describes behaviour: what the system does, such as letting users search rooms." },
      { id: "sr-f3", front: "What is a non-functional requirement?", back: "A requirement about a quality, such as performance, security, accessibility, usability or maintainability." },
      { id: "sr-f4", front: "What do the letters in MoSCoW stand for?", back: "Must, Should, Could and Won't." },
      { id: "sr-f5", front: "What is a use case?", back: "A description of how an actor (a user) achieves a goal, with a main flow and alternative flows." },
      { id: "sr-f6", front: "What is traceability?", back: "Linking each requirement to the use cases and tests that cover it." },
      { id: "sr-f7", front: "What is Given / When / Then used for?", back: "Acceptance criteria: a testable example of the expected result." },
      { id: "sr-f8", front: "What does WCAG 2.2 AA cover?", back: "Accessibility: keyboard use, visible focus, and a colour contrast of at least 4.5:1 for normal text." },
    ],
  },
  {
    slug: "responsive-web-design",
    title: "Responsive web design",
    description:
      "Build pages that work on phones and laptops, with an accessible menu, dark mode and a validated contact form.",
    emoji: "📱",
    difficulty: "intro",
    note: {
      title: "Responsive, accessible web design",
      intro:
        "A responsive page adapts to the width of the screen. Good design also makes sure the page works with a keyboard, with a screen reader, and in dark mode. The portfolio page in this project is plain HTML, CSS and JavaScript, with no frameworks.",
      sections: [
        {
          title: "Mobile first and media queries",
          paragraphs: [
            "Start with a layout that works on a narrow phone screen, usually one column. Then add rules for wider screens with media queries. A media query applies CSS only when a condition is true, such as a minimum width of 720px.",
            "The portfolio has breakpoints at 720px and 1000px. At 1000px and wider the project cards change from one column to three.",
            "Use flexible layouts, such as CSS grid, and relative sizes, so the page reflows smoothly rather than breaking at one particular width.",
          ],
        },
        {
          title: "Colour, dark mode and motion",
          paragraphs: [
            "CSS custom properties (variables) such as --bg and --text hold the colours in one place. Each element uses them through var(--bg). Changing the values changes the whole page.",
            "A prefers-color-scheme media query for dark mode swaps those values when the visitor's device is set to dark. The page changes without any JavaScript.",
            "A prefers-reduced-motion query switches off transitions and animations for visitors who ask for less motion.",
          ],
        },
        {
          title: "An accessible menu and form",
          paragraphs: [
            "The mobile menu is a button with aria-expanded, which JavaScript sets to true or false. A screen reader then announces whether the menu is open. aria-controls links the button to the menu it opens.",
            "Every form field has a label whose for attribute matches the input's id. Clicking the label focuses the field, and a screen reader reads the label out.",
            "Each field's error message is linked with aria-describedby, and it is shown in an element with aria-live set to polite. An invalid field also gets aria-invalid set to true.",
          ],
        },
        {
          title: "Validation: browser and server",
          paragraphs: [
            "HTML attributes such as required, type='email' and minlength give basic checks for free. A short script adds the checks HTML cannot express, and shows each message next to its field.",
            "Checking in the browser improves the experience, but it is not security. Anyone can bypass the browser, so the server must check the same rules before it saves anything.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: responsive web design",
      description: "Media queries, accessibility attributes, dark mode and form validation.",
      questions: [
        {
          id: "rw-1",
          prompt: "What is a media query used for?",
          options: [
            "Playing video on the page",
            "Applying CSS rules only when a condition is true, such as a minimum screen width",
            "Connecting the page to a database",
            "Checking form input",
          ],
          correctIndex: 1,
          explanation: "A media query tests a condition (such as screen width or colour scheme) and applies CSS only when it is met.",
        },
        {
          id: "rw-2",
          prompt: "What does 'mobile first' mean?",
          options: [
            "Building the phone layout first, then adding rules for wider screens",
            "Only testing the page on a phone",
            "Making the phone app before the website",
            "Hiding the desktop layout",
          ],
          correctIndex: 0,
          explanation: "The base styles suit a small screen, and wider screens get extra rules added with media queries.",
        },
        {
          id: "rw-3",
          prompt: "What does aria-expanded='false' tell a screen reader?",
          options: [
            "The control is disabled",
            "The control is closed or collapsed",
            "The control is required",
            "The control is invisible",
          ],
          correctIndex: 1,
          explanation: "aria-expanded tells assistive technology whether the thing the button controls is currently open.",
        },
        {
          id: "rw-4",
          prompt: "Why does each label's for attribute match the input's id?",
          options: [
            "It sets the colour of the input",
            "It links the label to the field, so clicking the label focuses the field and screen readers announce it",
            "It stops the form being submitted",
            "It is needed for dark mode",
          ],
          correctIndex: 1,
          explanation: "The link makes the field easier to use with a mouse and essential for a screen reader.",
        },
        {
          id: "rw-5",
          prompt: "A visitor's device is set to dark mode. How does the portfolio change its colours?",
          options: [
            "A JavaScript timer changes them every minute",
            "A prefers-color-scheme media query swaps the values of the CSS custom properties",
            "The visitor must press a button",
            "The browser downloads a second page",
          ],
          correctIndex: 1,
          explanation: "The dark-mode values are set in a prefers-color-scheme media query, so the browser applies them automatically.",
        },
        {
          id: "rw-6",
          prompt: "Why must a server also check form input when the browser already validates it?",
          options: [
            "Browser validation can be bypassed, so the server must enforce the rules",
            "HTML validation does not exist",
            "Servers cannot read email addresses",
            "Browsers never run JavaScript",
          ],
          correctIndex: 0,
          explanation: "Anyone can send a request without using the page. The server is the only check that cannot be skipped.",
        },
      ],
    },
    flashcards: [
      { id: "rw-f1", front: "What is responsive design?", back: "Layout that adapts to the width of the screen, so the page works on phones and laptops." },
      { id: "rw-f2", front: "What is a media query?", back: "A CSS rule that applies only when a condition is met, such as a minimum width of 720px." },
      { id: "rw-f3", front: "What does mobile first mean?", back: "Write the base styles for small screens, then add rules for wider screens." },
      { id: "rw-f4", front: "What is a CSS custom property?", back: "A named value, such as --bg, defined once and reused with var(--bg)." },
      { id: "rw-f5", front: "What does prefers-reduced-motion do?", back: "It lets the page switch off animations for visitors who prefer less motion." },
      { id: "rw-f6", front: "What does aria-expanded show?", back: "Whether the control, such as a menu button, is currently open (true) or closed (false)." },
      { id: "rw-f7", front: "What does aria-invalid='true' show?", back: "That a form field has an error." },
      { id: "rw-f8", front: "Why validate on the server as well as in the browser?", back: "Browser checks can be bypassed, so the server must enforce the rules before it saves anything." },
    ],
  },
  {
    slug: "data-routing",
    title: "Data routing",
    description:
      "How routers find paths: link-state routing with Dijkstra's algorithm, distance-vector routing, and how loops are stopped after a failure.",
    emoji: "🌐",
    difficulty: "intermediate",
    note: {
      title: "Routing: finding a path through a network",
      intro:
        "A router decides which neighbour to send each packet to. Two classic methods work differently. Link-state routers all know the whole network. Distance-vector routers only trust what their neighbours tell them.",
      sections: [
        {
          title: "Link-state routing and Dijkstra",
          paragraphs: [
            "In link-state routing (OSPF-style) every router knows the full network map. Each router runs Dijkstra's shortest-path algorithm from itself and builds its own routing table.",
            "Dijkstra's algorithm repeatedly takes the closest unfinished router and checks whether going through it gives a cheaper route to each of its neighbours. The costs are link costs, not physical distances.",
            "Example: in the six-router sample network, the cheapest path from A to F is A → C → B → D → E → F, with cost 13 (2 + 1 + 5 + 2 + 3).",
          ],
        },
        {
          title: "Distance-vector routing",
          paragraphs: [
            "In distance-vector routing (RIP-style) each router knows only its neighbours and the costs they report. Routers exchange their tables and update their own, round by round, until nothing changes. This is the Bellman-Ford idea.",
            "A router replaces a route when a neighbour offers a cheaper one. It also accepts a new cost from the neighbour it already uses for that route. Once the tables stop changing, the network has converged, and each router's costs match Dijkstra's answers.",
          ],
        },
        {
          title: "Loops and failures",
          paragraphs: [
            "After a link fails, distance-vector routers can count up forever. Two routers keep passing a stale route back and forth, and each time its cost rises a little. This is the count-to-infinity problem.",
            "Three measures prevent it. A cost of 16 means unreachable, as in RIP. Withdrawal removes a route when the neighbour that offered it no longer does. Poisoned reverse tells a neighbour that a route going through itself is unreachable, so the neighbour never routes back into the loop.",
            "A TTL (time to live) also stops a packet circling forever. It drops by one at every hop, and the packet is discarded when it reaches zero.",
            "Example: when the B–C link fails in the sample network, the cheapest route from A to F becomes A → B → D → E → F, with cost 14 (4 + 5 + 2 + 3).",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: data routing",
      description: "Dijkstra's algorithm, distance-vector routing, and how loops and failures are handled.",
      questions: [
        {
          id: "dr-1",
          prompt: "In link-state routing, what does each router know?",
          options: [
            "Only its direct neighbours",
            "The whole network map, from which it works out its own shortest paths",
            "Only the destination address of each packet",
            "Nothing until a packet arrives",
          ],
          correctIndex: 1,
          explanation: "Link-state routers share the map of the whole network, and each one calculates its own shortest paths with Dijkstra's algorithm.",
        },
        {
          id: "dr-2",
          prompt: "What does Dijkstra's algorithm calculate in link-state routing?",
          options: [
            "A compressed version of each packet",
            "The lowest-cost path from one router to every other router",
            "An encryption key for the routing tables",
            "The number of hops left in a TTL",
          ],
          correctIndex: 1,
          explanation: "Dijkstra's algorithm finds the cheapest path from a source router to every other router in the network.",
        },
        {
          id: "dr-3",
          prompt: "In the six-router sample network, what is the cost of the path A → C → B → D → E → F?",
          options: ["13", "14", "15", "16"],
          correctIndex: 0,
          explanation:
            "A-C 2, C-B 1, B-D 5, D-E 2, E-F 3. The total is 13. The alternative A → B → D → E → F costs 14, and A → C → E → F costs 15.",
        },
        {
          id: "dr-4",
          prompt: "What is the count-to-infinity problem?",
          options: [
            "A router that counts packets forever",
            "Two routers passing a stale route back and forth, while its cost keeps rising",
            "A TTL that never reaches zero",
            "The algorithm used to find shortest paths",
          ],
          correctIndex: 1,
          explanation:
            "After a failure, routers can keep raising the cost of a route that no longer exists, so it never becomes unreachable. A cost limit and poisoned reverse stop this.",
        },
        {
          id: "dr-5",
          prompt: "What does poisoned reverse do?",
          options: [
            "Deletes the router's own routing table",
            "Tells a neighbour that routes going through the router are unreachable",
            "Encrypts the route costs",
            "Doubles the cost of every link",
          ],
          correctIndex: 1,
          explanation:
            "The router reports a route through itself as unreachable, so the neighbour never sends packets back into a loop.",
        },
        {
          id: "dr-6",
          prompt: "Why does the TTL drop by one at every hop?",
          options: [
            "To make packets travel faster",
            "So that a packet caught in a loop is eventually discarded",
            "To count the number of links in the network",
            "To show the user the path",
          ],
          correctIndex: 1,
          explanation: "A packet caught in a loop eventually runs out of TTL and is dropped, so it cannot circle forever.",
        },
      ],
    },
    flashcards: [
      { id: "dr-f1", front: "What is a routing table?", back: "For each destination, the cost and the next hop: the neighbour to send packets to." },
      { id: "dr-f2", front: "In link-state routing, what do routers know?", back: "The whole network map. Each router runs Dijkstra's algorithm from itself." },
      { id: "dr-f3", front: "In distance-vector routing, what do routers know?", back: "Only their neighbours' tables and the link costs. They update round by round." },
      { id: "dr-f4", front: "Which real protocol is the link-state example based on?", back: "OSPF." },
      { id: "dr-f5", front: "Which real protocol is the distance-vector example based on?", back: "RIP." },
      { id: "dr-f6", front: "What is the count-to-infinity problem?", back: "After a failure, routers keep raising the cost of a stale route, so it never becomes unreachable." },
      { id: "dr-f7", front: "Why is the cost limit set to 16?", back: "A cost of 16 means unreachable, as in RIP, so routes stop counting up forever." },
      { id: "dr-f8", front: "What is withdrawal?", back: "Forgetting a route when the neighbour that offered it no longer does." },
      { id: "dr-f9", front: "What does the TTL stop?", back: "Packets circling forever in a loop. It drops by one per hop, and the packet is discarded at zero." },
    ],
  },
  {
    slug: "object-oriented-programming",
    title: "Object-oriented programming",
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
