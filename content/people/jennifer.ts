import type { Topic } from "@/lib/types";

/** Jennifer's web design and data routing topics. They come with the app for Jennifer on every device. */
export const jenniferTopics: Topic[] = [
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
];
