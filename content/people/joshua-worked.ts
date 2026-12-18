import type { Topic } from "@/lib/types";

/** Joshua's worked practice for Cambridge accounting. Each answer shows the method, so the working can be copied in the exam. */
export const joshuaWorked: Topic[] = [
  {
    slug: "worked-final-accounts-and-ratios",
    title: "Worked practice: final accounts and ratios",
    description: "Step-by-step profit, margin, liquidity and depreciation questions, with the working shown.",
    emoji: "📝",
    difficulty: "intermediate",
    note: {
      title: "Worked practice: final accounts and ratios",
      intro:
        "Exam questions often give you a set of numbers and ask for one profit figure or ratio. This page works through the method step by step, so you can copy it in the exam. Examiners give marks for working, so write each line down.",
      sections: [
        {
          title: "Profit in two steps",
          paragraphs: [
            "Gross profit is sales minus cost of sales. Net profit is gross profit minus expenses. Work down the list one line at a time, and do not skip the middle figure.",
            "If the question gives you the figures out of order, rewrite them in the order of the income statement before you calculate anything.",
          ],
        },
        {
          title: "Margins and liquidity ratios",
          paragraphs: [
            "Gross profit margin = gross profit ÷ sales × 100. Current ratio = current assets ÷ current liabilities. Acid test = (current assets − inventory) ÷ current liabilities.",
            "The acid test removes inventory because stock can be hard to turn into cash quickly. That makes it a stricter test of short-term safety than the current ratio.",
          ],
        },
        {
          title: "Depreciation worked through",
          paragraphs: [
            "With straight-line depreciation, the cost minus the residual value is divided by the useful life, and the same amount is charged each year.",
            "Example: equipment costs 100,000 with no residual value and a 4-year life. Depreciation is (100,000 − 0) ÷ 4 = 25,000 each year.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: final accounts and ratios",
      description: "Gross profit margin, current ratio, acid test, net profit and depreciation.",
      questions: [
        {
          id: "jw-fa-1",
          prompt: "Sales are 500,000 and cost of sales is 300,000. What is the gross profit margin?",
          options: ["40%", "60%", "20%", "150%"],
          correctIndex: 0,
          explanation: "Gross profit = 500,000 − 300,000 = 200,000. Margin = 200,000 ÷ 500,000 × 100 = 40%.",
        },
        {
          id: "jw-fa-2",
          prompt: "Current assets are 80,000 and current liabilities are 40,000. What is the current ratio?",
          options: ["1:2", "2:1", "0.5:1", "4:1"],
          correctIndex: 1,
          explanation: "80,000 ÷ 40,000 = 2, so the current ratio is 2:1.",
        },
        {
          id: "jw-fa-3",
          prompt: "Current assets are 80,000, including inventory of 30,000. Current liabilities are 40,000. What is the acid test ratio?",
          options: ["2.00", "1.25", "0.63", "1.75"],
          correctIndex: 1,
          explanation: "(80,000 − 30,000) ÷ 40,000 = 50,000 ÷ 40,000 = 1.25.",
        },
        {
          id: "jw-fa-4",
          prompt: "Gross profit is 200,000 and expenses are 120,000. What is the net profit?",
          options: ["320,000", "200,000", "80,000", "120,000"],
          correctIndex: 2,
          explanation: "Net profit = 200,000 − 120,000 = 80,000.",
        },
        {
          id: "jw-fa-5",
          prompt: "Equipment costs 100,000, has no residual value and a useful life of 4 years. What is the yearly straight-line depreciation?",
          options: ["10,000", "25,000", "50,000", "100,000"],
          correctIndex: 1,
          explanation: "(100,000 − 0) ÷ 4 = 25,000 each year.",
        },
      ],
    },
    flashcards: [
      { id: "jw-fa-f1", front: "What is gross profit?", back: "Sales minus cost of sales." },
      { id: "jw-fa-f2", front: "What is net profit?", back: "Gross profit minus expenses." },
      { id: "jw-fa-f3", front: "What is the gross profit margin?", back: "Gross profit ÷ sales × 100, as a percentage." },
      { id: "jw-fa-f4", front: "What is the current ratio?", back: "Current assets ÷ current liabilities." },
      { id: "jw-fa-f5", front: "What is the acid test ratio?", back: "(Current assets − inventory) ÷ current liabilities. It is a stricter liquidity test." },
      { id: "jw-fa-f6", front: "What is straight-line depreciation?", back: "(Cost − residual value) ÷ useful life, charged in the same amount each year." },
    ],
  },
  {
    slug: "worked-double-entry-and-trial-balance",
    title: "Worked practice: double entry and the trial balance",
    description: "Debits and credits for common transactions, and checking a trial balance and a bank reconciliation.",
    emoji: "🧷",
    difficulty: "intermediate",
    note: {
      title: "Worked practice: double entry and the trial balance",
      intro:
        "Double entry is the rule behind every accounts question. Each transaction affects two accounts, one debited and one credited, and the totals must agree. Practise the method until it is automatic.",
      sections: [
        {
          title: "Debit and credit for common transactions",
          paragraphs: [
            "Buying equipment for cash debits equipment and credits cash. The owner putting cash into the business debits cash and credits capital.",
            "Debits increase assets and expenses. Credits increase liabilities, capital and income. Learn this pattern, then apply it to each transaction.",
          ],
        },
        {
          title: "Credit sales",
          paragraphs: [
            "Goods sold on credit debit receivables, because the customer now owes the business, and credit sales. A cash sale debits cash instead of receivables.",
            "Check your entry by asking: which account gains, and which account loses or gives value?",
          ],
        },
        {
          title: "The trial balance and bank reconciliation",
          paragraphs: [
            "A trial balance lists every account balance and checks that total debits equal total credits. A difference means there is an error somewhere. Agreement does not prove there are no errors, though.",
            "In a bank reconciliation, a cheque issued but not yet presented reduces the bank statement balance. Example: 40,000 − 6,000 = 34,000.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: double entry and the trial balance",
      description: "Debits, credits, a trial balance check and a bank reconciliation.",
      questions: [
        {
          id: "jw-de-1",
          prompt: "A trial balance has total debits of 150,000 and total credits of 145,000. What does this tell you?",
          options: [
            "There is an error somewhere in the ledger",
            "The business made a profit",
            "Depreciation was charged",
            "Nothing is wrong",
          ],
          correctIndex: 0,
          explanation: "Debits must equal credits. The 5,000 difference means there is an error to find.",
        },
        {
          id: "jw-de-2",
          prompt: "Equipment is bought for cash, 20,000. Which entry is correct?",
          options: ["Debit cash, credit equipment", "Debit equipment, credit cash", "Debit equipment, debit cash", "Credit both accounts"],
          correctIndex: 1,
          explanation: "Equipment increases, so it is debited. Cash decreases, so it is credited.",
        },
        {
          id: "jw-de-3",
          prompt: "The owner puts 50,000 cash into the business. Which entry is correct?",
          options: ["Debit capital, credit cash", "Debit cash, credit capital", "Debit cash, debit capital", "Credit cash, credit capital"],
          correctIndex: 1,
          explanation: "Cash increases, so it is debited. Capital increases, so it is credited.",
        },
        {
          id: "jw-de-4",
          prompt: "Goods worth 30,000 are sold on credit. Which entry is correct?",
          options: ["Debit sales, credit receivables", "Debit receivables, credit sales", "Debit cash, credit sales", "Debit sales, credit cash"],
          correctIndex: 1,
          explanation: "The customer owes the business, so receivables are debited. The sale is recorded as a credit to sales.",
        },
        {
          id: "jw-de-5",
          prompt: "The bank statement shows 40,000, and a cheque for 6,000 has not yet been presented. What is the adjusted bank balance?",
          options: ["46,000", "34,000", "40,000", "6,000"],
          correctIndex: 1,
          explanation: "The unpresented cheque reduces the bank statement balance: 40,000 − 6,000 = 34,000.",
        },
      ],
    },
    flashcards: [
      { id: "jw-de-f1", front: "What is double entry?", back: "Every transaction is recorded as a debit and an equal credit." },
      { id: "jw-de-f2", front: "What does a debit increase?", back: "Assets and expenses." },
      { id: "jw-de-f3", front: "What does a credit increase?", back: "Liabilities, capital and income." },
      { id: "jw-de-f4", front: "What are receivables?", back: "Money customers owe the business for goods or services sold on credit." },
      { id: "jw-de-f5", front: "What is a trial balance?", back: "A list of account balances that checks total debits equal total credits." },
      { id: "jw-de-f6", front: "What is an unpresented cheque?", back: "A cheque written and recorded in the cash book but not yet cashed, so the bank statement still shows the money." },
    ],
  },
];
