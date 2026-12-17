import type { Topic } from "@/lib/types";

/** Joshua's starting point: the route through his accounting topics, and the idea that ties them together. */
export const joshuaStart: Topic[] = [
  {
    slug: "start-here-accounting",
    title: "Start here: your accounting journey",
    description:
      "How accounting fits together, how to practise it so it sticks, and a route through every topic, with small wins along the way.",
    emoji: "🧭",
    difficulty: "intro",
    note: {
      title: "Welcome to accounting",
      intro:
        "Accounting is the language businesses use to tell their story in numbers. Every sale, bill and bank payment is one sentence in that story. This page shows you how the pieces fit, how to practise, and where to start. You do not need to be good at it yet. You only need to keep going.",
      sections: [
        {
          title: "Accounting tells a story",
          paragraphs: [
            "Every transaction has two sides, because money or goods move from one place to another. When the owner puts £5,000 into the bank, the bank goes up and the owner's capital goes up by the same amount. When a customer pays a bill, the debtor is cleared and the bank grows.",
            "If you can ask 'what changed, and where did it go?', you are already thinking like an accountant. Everything else in this course builds on that one question.",
          ],
        },
        {
          title: "How to practise so it sticks",
          paragraphs: [
            "Write it on paper first. Before you check any entry, write 'Dr ... / Cr ...' yourself. Then compare it with the answer. The gap between the two is exactly what you need to learn.",
            "Little and often wins. Ten minutes of flashcards every day will do more for you than one long session the night before the exam.",
            "Make mistakes on purpose, then find them. Post a wrong entry, then use the trial balance to track it down. Finding your own errors is one of the quickest ways to learn the rules.",
            "Explain it out loud. If you can explain to a friend why rent is debited, you have really learned it.",
          ],
        },
        {
          title: "A route through the topics",
          paragraphs: [
            "Start with the accounting equation and double entry. Those are the rules everything else uses. Next come ledgers and the trial balance, which check your work. Then the day books and the cash book, which hold the routine transactions.",
            "After that come the year-end adjustments: accruals and prepayments, bad debts, depreciation and inventory. Bring it all together with final accounts and the bank reconciliation. Then sharpen your skills with correcting errors and control accounts.",
            "When you are comfortable, ratio analysis shows what the numbers mean for the business. That is the point where accounting becomes genuinely interesting.",
          ],
        },
        {
          title: "Small wins to aim for",
          paragraphs: [
            "Balance one ledger account correctly. Make a trial balance agree. Prepare a trading account from start to finish. Each of these is a real milestone, so celebrate it when you reach it.",
            "Remember that every accountant once wrote a debit in the credit column. Mistakes are part of the journey, not a sign that you cannot do this.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: your accounting journey",
      description: "Quick checks on how to practise, and what a trial balance is for.",
      questions: [
        {
          id: "sj-1",
          prompt: "Which question helps you work out a double entry?",
          options: [
            "What is the balance on the bank statement?",
            "What changed, and where did it go?",
            "What time of day did it happen?",
            "Which account has the longest name?",
          ],
          correctIndex: 1,
          explanation:
            "Every transaction moves value from one place to another, so asking what changed and where it went leads you to both sides.",
        },
        {
          id: "sj-2",
          prompt: "What should you do before you check an answer?",
          options: [
            "Look at the answer straight away",
            "Write the entry yourself as Dr and Cr",
            "Ask someone else to do it for you",
            "Skip it and move on",
          ],
          correctIndex: 1,
          explanation:
            "Writing it first shows you exactly where your understanding is, so you can learn from the gap.",
        },
        {
          id: "sj-3",
          prompt: "Which habit helps knowledge stick best?",
          options: [
            "One very long session the night before",
            "Short, regular practice, such as a few flashcards each day",
            "Reading the notes once and never returning",
            "Avoiding every possible mistake",
          ],
          correctIndex: 1,
          explanation: "Regular, spaced practice builds memory far better than cramming.",
        },
        {
          id: "sj-4",
          prompt: "What does a trial balance help you do?",
          options: [
            "Find every mistake in the books",
            "Check that the debits and credits agree, as a first check",
            "Calculate depreciation",
            "Replace the ledger",
          ],
          correctIndex: 1,
          explanation:
            "It is a very useful first check, but it cannot find every error. Some errors leave the totals equal.",
        },
        {
          id: "sj-5",
          prompt: "Which is a good early milestone?",
          options: [
            "Balance one ledger account correctly",
            "Pass the whole exam in one day",
            "Memorise every formula without understanding it",
            "Never make a mistake",
          ],
          correctIndex: 0,
          explanation:
            "Small, real milestones build confidence. Balancing one ledger account is a great first win.",
        },
      ],
    },
    flashcards: [
      { id: "sj-f1", front: "What is the best first question for a double entry?", back: "What changed, and where did it go?" },
      { id: "sj-f2", front: "What should you write before checking any answer?", back: "Dr ... / Cr ... for each transaction, in your own words and numbers." },
      { id: "sj-f3", front: "Why practise in short, regular sessions?", back: "Regular practice builds memory far better than one long cram session." },
      { id: "sj-f4", front: "Why is it useful to make a mistake and then find it?", back: "Tracking down your own error, with the trial balance as a guide, teaches the rules deeply." },
      { id: "sj-f5", front: "Which topics come first, and why?", back: "The accounting equation and double entry, because every other topic uses those rules." },
      { id: "sj-f6", front: "What is a small win?", back: "A real milestone, such as balancing one ledger account correctly. Celebrate it." },
      { id: "sj-f7", front: "What does a trial balance catch?", back: "Errors that leave the total debits and credits unequal." },
      { id: "sj-f8", front: "What is the most useful habit for exam success?", back: "Short, regular practice with honest checking of your answers." },
    ],
  },
  {
    slug: "accounting-equation",
    title: "The accounting equation: the business in one line",
    description:
      "Assets equal capital plus liabilities. Learn this one line, and you can check almost any transaction in your head.",
    emoji: "⚖️",
    difficulty: "intro",
    note: {
      title: "The accounting equation",
      intro:
        "Every business can be summed up in one line: what it owns equals what it owes to the owner and to other people. Learn this equation and each transaction becomes a balancing puzzle you can check in your head.",
      sections: [
        {
          title: "The equation",
          paragraphs: [
            "Assets = Capital + Liabilities. Assets are what the business owns, such as the bank, inventory, debtors and equipment. Liabilities are what it owes to other people, such as creditors and loans. Capital is what the owner has put in, plus profit kept in the business, less drawings.",
            "Capital = opening capital + net profit − drawings. So a profit increases capital, and drawings reduce it.",
          ],
        },
        {
          title: "Every transaction keeps it balanced",
          paragraphs: [
            "Example: the owner puts £5,000 into the bank. Assets (the bank) rise by £5,000, and capital rises by £5,000. Both sides move by the same amount, so the equation still balances.",
            "Example: the business buys equipment for £2,000 in cash. Equipment rises by £2,000 and the bank falls by £2,000. Total assets stay the same, so the equation still balances.",
            "Example: the business buys £1,500 of inventory on credit. Inventory rises by £1,500, and creditors (a liability) rise by £1,500. Both sides go up by the same amount.",
          ],
        },
        {
          title: "Why it matters",
          paragraphs: [
            "The equation is a quick test. If a transaction moves one side of it and not the other, you have missed something. This is the debit and credit rules, seen from the top.",
            "Example: the owner takes £800 out of the bank for personal use. The bank falls by £800 and capital falls by £800 through drawings. The equation still balances.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: the accounting equation",
      description: "Balance transactions with the accounting equation.",
      questions: [
        {
          id: "ae-1",
          prompt: "Which equation is the accounting equation?",
          options: [
            "Assets = Capital + Liabilities",
            "Assets = Capital − Liabilities",
            "Profit = Sales + Expenses",
            "Capital = Assets + Liabilities",
          ],
          correctIndex: 0,
          explanation: "What the business owns equals what it owes to the owner and to others.",
        },
        {
          id: "ae-2",
          prompt: "The owner puts £5,000 into the bank. What happens?",
          options: [
            "The bank and capital both rise by £5,000",
            "The bank rises and liabilities rise by £5,000",
            "The bank rises and capital falls by £5,000",
            "Only drawings change",
          ],
          correctIndex: 0,
          explanation: "The asset (bank) and the capital both increase by the same amount.",
        },
        {
          id: "ae-3",
          prompt: "The business buys equipment for £2,000 in cash. What happens to total assets?",
          options: ["They rise by £2,000", "They fall by £2,000", "They stay the same", "They double"],
          correctIndex: 2,
          explanation:
            "Equipment rises by £2,000 and the bank falls by £2,000. The total stays the same, so the equation still balances.",
        },
        {
          id: "ae-4",
          prompt: "Inventory of £1,500 is bought on credit. What happens?",
          options: [
            "Only assets rise",
            "Only capital rises",
            "Assets and liabilities both rise by £1,500",
            "Assets fall by £1,500",
          ],
          correctIndex: 2,
          explanation: "Inventory (an asset) and creditors (a liability) both rise by £1,500.",
        },
        {
          id: "ae-5",
          prompt: "The owner takes £800 in drawings. How is capital affected?",
          options: ["It rises by £800", "It falls by £800", "It does not change", "It becomes a liability"],
          correctIndex: 1,
          explanation: "Drawings reduce capital, so capital falls by £800.",
        },
        {
          id: "ae-6",
          prompt: "Which of these is a liability?",
          options: ["Bank", "Motor vehicles", "Creditors", "Debtors"],
          correctIndex: 2,
          explanation: "Creditors are amounts the business owes to its suppliers, so they are liabilities.",
        },
      ],
    },
    flashcards: [
      { id: "ae-f1", front: "What is the accounting equation?", back: "Assets = Capital + Liabilities." },
      { id: "ae-f2", front: "What are assets?", back: "Things the business owns, such as the bank, inventory, debtors and equipment." },
      { id: "ae-f3", front: "What are liabilities?", back: "Amounts the business owes to other people, such as creditors and loans." },
      { id: "ae-f4", front: "Formula for capital", back: "Opening capital + net profit − drawings." },
      { id: "ae-f5", front: "What does profit do to capital?", back: "It increases capital." },
      { id: "ae-f6", front: "What do drawings do to capital?", back: "They reduce capital." },
      { id: "ae-f7", front: "Equipment bought for cash: what happens to total assets?", back: "Nothing changes in total. Equipment rises and the bank falls by the same amount." },
      { id: "ae-f8", front: "Inventory bought on credit: which sides rise?", back: "Assets (inventory) and liabilities (creditors), by the same amount." },
    ],
  },
];
