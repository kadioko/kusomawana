import type { Topic } from "@/lib/types";

/** Jennifer's systems topics: storing data, connecting machines, and keeping them safe. */
export const jenniferSystems: Topic[] = [
  {
    slug: "databases-and-sql",
    title: "Databases and SQL",
    description:
      "Store data safely in tables, ask questions with SQL, and link tables together, the way the room booking system needs.",
    emoji: "🗄️",
    difficulty: "intermediate",
    note: {
      title: "Databases and SQL",
      intro:
        "A list in memory disappears when the program stops. A database keeps data safely, lets many people use it at once, and answers questions quickly. Relational databases store data in tables, and SQL is the language used to ask them questions.",
      sections: [
        {
          title: "Tables, rows and keys",
          paragraphs: [
            "A table holds one kind of thing. Each row is one record, and each column is one attribute. The primary key uniquely identifies each row. In a Room table, room_id is the primary key.",
            "A foreign key links to another table's primary key. In a Booking table, room_id is a foreign key that points to Room.room_id. That link is how the database knows which room each booking is for.",
          ],
        },
        {
          title: "Asking questions with SQL",
          paragraphs: [
            "SELECT chooses the columns, FROM names the table, and WHERE filters the rows. Example: SELECT name FROM Room WHERE capacity >= 10 returns the names of the rooms that hold at least 10 people.",
            "INSERT adds a row, UPDATE changes rows, and DELETE removes them. Always use a WHERE clause with UPDATE and DELETE. Without one, every row in the table is changed or deleted.",
            "JOIN combines related tables. Example: SELECT Room.name, Booking.start_at FROM Booking JOIN Room ON Booking.room_id = Room.room_id lists each booking with the name of its room.",
          ],
        },
        {
          title: "Checking for a double booking",
          paragraphs: [
            "The SRS says two bookings for the same room may not overlap (FR-06). Two time ranges overlap when each one starts before the other ends. So the query WHERE room_id = 3 AND start_at < '11:30' AND end_at > '10:30' finds every booking for room 3 that overlaps 10:30 to 11:30.",
          ],
        },
        {
          title: "Normalisation: store each fact once",
          paragraphs: [
            "Normalisation organises tables so that each fact is stored in one place. If the room name is repeated in every booking, a rename means changing many rows, and one of them is sure to be missed. Keeping rooms in their own table avoids this. As a first step, each cell should hold one value, not a list.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: databases and SQL",
      description: "Read queries, choose the right keys, and keep data tidy.",
      questions: [
        {
          id: "sq-1",
          prompt: "What is a primary key?",
          options: [
            "A password for the database",
            "A column that uniquely identifies each row",
            "The first row in a table",
            "A type of join",
          ],
          correctIndex: 1,
          explanation: "The primary key gives each row an identity that no other row shares.",
        },
        {
          id: "sq-2",
          prompt: "What does this query return? SELECT name FROM Room WHERE capacity >= 10",
          options: [
            "The capacity of every room",
            "The names of the rooms that hold at least 10 people",
            "All bookings for room 10",
            "A count of the rooms",
          ],
          correctIndex: 1,
          explanation: "SELECT picks the name column, and WHERE keeps only the rooms with a capacity of 10 or more.",
        },
        {
          id: "sq-3",
          prompt: "Which clause filters the rows that are returned?",
          options: ["SELECT", "FROM", "WHERE", "INSERT"],
          correctIndex: 2,
          explanation: "WHERE sets the condition each row must meet.",
        },
        {
          id: "sq-4",
          prompt: "Why should UPDATE and DELETE usually have a WHERE clause?",
          options: [
            "Without it, every row is changed or deleted",
            "SQL requires it for INSERT",
            "It makes the query faster",
            "It encrypts the data",
          ],
          correctIndex: 0,
          explanation: "A query with no condition applies to the whole table. That is a very easy way to lose data.",
        },
        {
          id: "sq-5",
          prompt: "What is a foreign key?",
          options: [
            "A column that links to a primary key in another table",
            "A key sent from another country",
            "A password",
            "A primary key with no value",
          ],
          correctIndex: 0,
          explanation: "A foreign key is how one table refers to a row in another table.",
        },
        {
          id: "sq-6",
          prompt: "What does normalisation aim to do?",
          options: [
            "Store each fact in one place",
            "Make every table bigger",
            "Remove all the keys",
            "Store all the data as one long list",
          ],
          correctIndex: 0,
          explanation: "When each fact lives in one place, an update only has to be made once.",
        },
      ],
    },
    flashcards: [
      { id: "sq-f1", front: "What is a table?", back: "A collection of rows and columns holding one kind of thing." },
      { id: "sq-f2", front: "What is a primary key?", back: "A column that uniquely identifies each row." },
      { id: "sq-f3", front: "What is a foreign key?", back: "A column that links to the primary key of another table." },
      { id: "sq-f4", front: "What does WHERE do?", back: "Filters the rows, so only those matching the condition are returned or changed." },
      { id: "sq-f5", front: "What does JOIN do?", back: "Combines rows from two tables that are linked by matching keys." },
      { id: "sq-f6", front: "Why always use WHERE with UPDATE or DELETE?", back: "Without it, every row in the table is changed or deleted." },
      { id: "sq-f7", front: "What is normalisation?", back: "Organising tables so each fact is stored in one place." },
      { id: "sq-f8", front: "How do you check that two time ranges overlap?", back: "Each starts before the other ends: start_at < the other end_at AND end_at > the other start_at." },
    ],
  },
  {
    slug: "networks-and-subnets",
    title: "Networks: IP addresses and subnets",
    description:
      "How devices are addressed, how a network is split into subnets, and how the layers of a network fit together.",
    emoji: "🌍",
    difficulty: "intermediate",
    note: {
      title: "IP addresses and subnets",
      intro:
        "Every device on a network needs an address, and every address belongs to a network. Subnets split a large network into smaller ones. This topic connects with routing: the routers you simulated are the machines that move packets between these networks.",
      sections: [
        {
          title: "Layers: the OSI and TCP/IP models",
          paragraphs: [
            "Networks are described in layers, and each layer does one job. The OSI model has seven: physical, data link, network, transport, session, presentation and application. A memory aid for the order, from the bottom up, is 'Please Do Not Throw Sausage Pizza Away'.",
            "The TCP/IP model used on the internet has four layers. Routers work at the network layer, where IP addresses are used, and they make their decisions with routing tables like the ones in the routing topic.",
          ],
        },
        {
          title: "IPv4 addresses",
          paragraphs: [
            "An IPv4 address has 32 bits. It is written as four numbers from 0 to 255, separated by dots, such as 192.168.1.10. Each address has two parts: the network part, which says which network it belongs to, and the host part, which identifies the device.",
          ],
        },
        {
          title: "Subnets and subnet masks",
          paragraphs: [
            "A subnet mask shows which bits are the network part. In slash notation, /24 means the first 24 bits are the network part. The mask is 255.255.255.0, and the last 8 bits are for hosts.",
            "A /24 network has 2 to the power 8, which is 256 addresses. Two are reserved: the network address (all host bits 0) and the broadcast address (all host bits 1). That leaves 254 usable hosts.",
            "A /26 network has 2 to the power 6, which is 64 addresses, and 62 usable hosts. Smaller subnets suit smaller groups, such as one floor of a building.",
          ],
        },
        {
          title: "Working out a subnet",
          paragraphs: [
            "Example: a group of rooms needs addresses for 100 devices. Each subnet needs two addresses set aside, so the subnet needs at least 102 addresses. A /25 has 128 addresses and 126 usable hosts, which is enough. A /26 has only 62 usable hosts, which is not enough. So /25 is the smallest subnet that fits.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: networks and subnets",
      description: "Count layers, bits and usable hosts.",
      questions: [
        {
          id: "ip-1",
          prompt: "How many layers does the OSI model have?",
          options: ["Four", "Five", "Seven", "Ten"],
          correctIndex: 2,
          explanation: "The OSI model has seven layers, from physical up to application.",
        },
        {
          id: "ip-2",
          prompt: "Which layer do routers work at, where IP addresses are used?",
          options: ["Physical", "Network", "Session", "Application"],
          correctIndex: 1,
          explanation: "The network layer is where IP addresses are used to choose the route.",
        },
        {
          id: "ip-3",
          prompt: "How many bits are in an IPv4 address?",
          options: ["16", "32", "64", "128"],
          correctIndex: 1,
          explanation: "IPv4 addresses are 32 bits long, written as four numbers from 0 to 255.",
        },
        {
          id: "ip-4",
          prompt: "A network is /24. How many usable host addresses does it have?",
          options: ["256", "255", "254", "253"],
          correctIndex: 2,
          explanation: "256 addresses, minus the network address and the broadcast address, leaves 254.",
        },
        {
          id: "ip-5",
          prompt: "How many addresses in total does a /26 network have?",
          options: ["32", "62", "64", "128"],
          correctIndex: 2,
          explanation: "2 to the power of (32 − 26) = 2 to the power of 6 = 64.",
        },
        {
          id: "ip-6",
          prompt: "Which is the smallest subnet that still fits 100 devices?",
          options: ["/24", "/25", "/26", "/30"],
          correctIndex: 1,
          explanation:
            "/25 gives 126 usable hosts. /26 gives only 62, and /30 gives just 2. /24 works, but it is larger than needed.",
        },
      ],
    },
    flashcards: [
      { id: "ip-f1", front: "How many layers are in the OSI model?", back: "Seven." },
      { id: "ip-f2", front: "What is the memory aid for the OSI layers?", back: "Please Do Not Throw Sausage Pizza Away, from the bottom layer up." },
      { id: "ip-f3", front: "Which layer do routers use?", back: "The network layer, where IP addresses are used." },
      { id: "ip-f4", front: "How many bits are in an IPv4 address?", back: "32." },
      { id: "ip-f5", front: "What does /24 mean?", back: "The first 24 bits are the network part. The mask is 255.255.255.0." },
      { id: "ip-f6", front: "Why are two addresses not usable in a subnet?", back: "The network address and the broadcast address are reserved." },
      { id: "ip-f7", front: "How many usable hosts are in a /26?", back: "62: 64 addresses, minus the 2 reserved ones." },
      { id: "ip-f8", front: "What is a subnet?", back: "A smaller network made by splitting a larger one, so related addresses are grouped together." },
    ],
  },
  {
    slug: "security-basics",
    title: "Security basics for web apps",
    description:
      "How a web app keeps data and people safe: HTTPS, passwords, checking input, and giving each user only the access they need.",
    emoji: "🔐",
    difficulty: "intermediate",
    note: {
      title: "Security basics for web apps",
      intro:
        "Security is not an extra feature you add at the end. It is part of the requirements from the start. The room booking SRS already asks for HTTPS, session timeouts and role-based access. This topic explains how those are built.",
      sections: [
        {
          title: "Protect data in transit",
          paragraphs: [
            "HTTPS encrypts the traffic between the browser and the server. Without it, anyone on the same network could read passwords and bookings as they pass. The SRS requirement NFR-03 says all traffic shall use HTTPS.",
            "Sessions should end after a period of inactivity. The SRS asks for 30 minutes, so a person who walks away from a shared computer is signed out.",
          ],
        },
        {
          title: "Never store passwords as plain text",
          paragraphs: [
            "Store a hash of a password, not the password itself. A hash is a one-way scramble. Add a unique random value called a salt to each password before hashing, so two people with the same password get different hashes. Use a password hashing method designed for this purpose, not a fast general-purpose hash.",
            "The SRS goes further: the booking system must not store passwords at all. Sign-in goes through the university single sign-on (SSO).",
          ],
        },
        {
          title: "Check input on the server",
          paragraphs: [
            "Validate every input on the server. Browser checks are for convenience, because anyone can send a request without using the page.",
            "Building a query by joining the user's text into the SQL string lets an attacker type SQL that changes the query. This is SQL injection. The fix is a parameterised query, which passes the input to the database as data, never as code.",
          ],
        },
        {
          title: "Least privilege and roles",
          paragraphs: [
            "Give each user only the access they need. The SRS requirement NFR-04 says users see and change only their own bookings, and admin pages are blocked for other roles. The server must check the role on every request, not just on the menu.",
          ],
        },
        {
          title: "Keep a record",
          paragraphs: [
            "FR-15 in the SRS requires an audit entry for every administrator action. Logs show who did what and when. They help you spot mistakes as well as misuse.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: security basics",
      description: "Protect data in transit, store passwords safely and check input.",
      questions: [
        {
          id: "sec-1",
          prompt: "What does HTTPS do?",
          options: [
            "Makes pages load faster",
            "Encrypts the traffic between the browser and the server",
            "Stores passwords",
            "Checks spelling",
          ],
          correctIndex: 1,
          explanation: "HTTPS encrypts the connection, so people on the same network cannot read what passes through it.",
        },
        {
          id: "sec-2",
          prompt: "Why should a password not be stored as plain text?",
          options: [
            "It takes too much space",
            "If the database leaks, everyone's password is exposed",
            "Browsers cannot read plain text",
            "It makes the database slower",
          ],
          correctIndex: 1,
          explanation: "Plain text passwords are immediately usable by anyone who gets the database.",
        },
        {
          id: "sec-3",
          prompt: "What is a salt in password storage?",
          options: [
            "A type of virus",
            "A unique random value added to each password before hashing",
            "A password expiry date",
            "The name of a table",
          ],
          correctIndex: 1,
          explanation: "The salt makes two identical passwords produce different hashes.",
        },
        {
          id: "sec-4",
          prompt: "What is SQL injection?",
          options: [
            "A fast way to insert rows",
            "Typing SQL into an input so that it changes the query",
            "A backup method",
            "A type of join",
          ],
          correctIndex: 1,
          explanation: "When user text is joined into a query, the attacker's SQL becomes part of the query.",
        },
        {
          id: "sec-5",
          prompt: "What protects against SQL injection?",
          options: [
            "Parameterised queries",
            "Longer usernames",
            "Turning off HTTPS",
            "Storing passwords in comments",
          ],
          correctIndex: 0,
          explanation: "A parameterised query treats the input as data, so it cannot change the meaning of the query.",
        },
        {
          id: "sec-6",
          prompt: "What does least privilege mean?",
          options: [
            "Every user gets full admin rights",
            "Each user gets only the access they need",
            "Only one user can sign in",
            "Admin pages are public",
          ],
          correctIndex: 1,
          explanation: "Limiting access means that a mistake or a stolen account does less damage.",
        },
      ],
    },
    flashcards: [
      { id: "sec-f1", front: "What does HTTPS do?", back: "Encrypts the traffic between the browser and the server." },
      { id: "sec-f2", front: "Why end a session after inactivity?", back: "So a shared computer is not left signed in. The SRS uses 30 minutes." },
      { id: "sec-f3", front: "What should you store instead of a password?", back: "A salted hash: a one-way scramble of the password." },
      { id: "sec-f4", front: "What is a salt?", back: "A unique random value added to each password before it is hashed." },
      { id: "sec-f5", front: "What is SQL injection?", back: "An attack where input text changes the SQL, because it was joined into the query as text." },
      { id: "sec-f6", front: "What is a parameterised query?", back: "A query that passes user input to the database as data, never as code." },
      { id: "sec-f7", front: "What is least privilege?", back: "Each user gets only the access they need." },
      { id: "sec-f8", front: "Why keep an audit log?", back: "It shows who did what and when, which helps spot mistakes and misuse." },
    ],
  },
];
